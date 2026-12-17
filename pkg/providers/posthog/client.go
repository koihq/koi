// Package posthogprovider sends Koi's server events to PostHog.
package posthogprovider

import (
	"context"
	"fmt"
	"log/slog"
	"strings"
	"sync"
	"time"

	"github.com/google/uuid"
	"github.com/posthog/posthog-go"
)

const DefaultHost = "https://eu.i.posthog.com"

// EmailLookup returns a user's email. The client sets it on the person and skips excluded accounts.
type EmailLookup func(ctx context.Context, userID uuid.UUID) (string, error)

type Client struct {
	client   posthog.Client
	excluded map[string]struct{}
	lookup   EmailLookup

	mu     sync.Mutex
	emails map[uuid.UUID]string
}

// New starts a client that queues events and sends them in batches. Each event sets the user's
// email on their person, because the browser identifies only visitors who allow analytics cookies.
// Accounts whose email is in excludedEmails, such as the team's own, send nothing.
func New(key, host string, excludedEmails []string, lookup EmailLookup) (*Client, error) {
	client, err := posthog.NewWithConfig(key, posthog.Config{
		Endpoint:        host,
		Interval:        5 * time.Second,
		ShutdownTimeout: 5 * time.Second,
		Logger:          slogLogger{},
	})
	if err != nil {
		return nil, fmt.Errorf("posthog client: %w", err)
	}

	excluded := make(map[string]struct{}, len(excludedEmails))
	for _, email := range excludedEmails {
		if email = strings.ToLower(strings.TrimSpace(email)); email != "" {
			excluded[email] = struct{}{}
		}
	}

	return &Client{
		client:   client,
		excluded: excluded,
		lookup:   lookup,
		emails:   map[uuid.UUID]string{},
	}, nil
}

func (c *Client) Track(userID, organizationID uuid.UUID, event string, props map[string]any) {
	if userID == uuid.Nil {
		return
	}

	email, found := c.email(userID)
	if _, excluded := c.excluded[strings.ToLower(email)]; found && excluded {
		return
	}

	properties := posthog.NewProperties()
	for key, value := range props {
		properties.Set(key, value)
	}

	if organizationID != uuid.Nil {
		properties.Set("organization_id", organizationID.String())
	}

	if found {
		properties.Set("$set", map[string]any{"email": email})
	}

	err := c.client.Enqueue(posthog.Capture{
		DistinctId: userID.String(),
		Event:      event,
		Properties: properties,
	})
	if err != nil {
		slog.Warn("analytics event dropped", "event", event, "err", err)
	}
}

// email looks each user up once per process. A failed lookup sends the event without an email and
// tries again on the next one: the PostHog test-account filter still hides an excluded account.
func (c *Client) email(userID uuid.UUID) (string, bool) {
	if c.lookup == nil {
		return "", false
	}

	c.mu.Lock()
	defer c.mu.Unlock()

	if email, ok := c.emails[userID]; ok {
		return email, true
	}

	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()

	email, err := c.lookup(ctx, userID)
	if err != nil {
		return "", false
	}

	c.emails[userID] = email

	return email, true
}

// Close sends what is still queued.
func (c *Client) Close() error {
	return c.client.Close()
}

type slogLogger struct{}

func (slogLogger) Debugf(format string, args ...any) {
	slog.Debug("posthog: " + fmt.Sprintf(format, args...))
}

func (slogLogger) Logf(format string, args ...any) {
	slog.Debug("posthog: " + fmt.Sprintf(format, args...))
}

func (slogLogger) Warnf(format string, args ...any) {
	slog.Warn("posthog: " + fmt.Sprintf(format, args...))
}

func (slogLogger) Errorf(format string, args ...any) {
	slog.Warn("posthog: " + fmt.Sprintf(format, args...))
}
