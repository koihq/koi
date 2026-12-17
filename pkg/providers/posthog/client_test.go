package posthogprovider

import (
	"compress/gzip"
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"sync"
	"testing"

	"github.com/google/uuid"
	"github.com/stretchr/testify/require"
)

func TestTrackSetsEmailAndSkipsExcludedAccounts(t *testing.T) {
	url, captured := captureServer(t)

	team := uuid.New()
	customer := uuid.New()
	organization := uuid.New()
	lookups := 0
	lookup := func(_ context.Context, userID uuid.UUID) (string, error) {
		lookups++
		if userID == team {
			return "Team@Example.com", nil
		}

		return "customer@example.com", nil
	}

	client, err := New("phc_test", url, []string{" team@example.com "}, lookup)
	require.NoError(t, err)

	client.Track(team, organization, "user_signed_up", nil)
	client.Track(team, organization, "mcp_tool_called", nil)
	client.Track(customer, organization, "user_signed_up", map[string]any{"step": "website"})
	client.Track(customer, organization, "onboarding_step", nil)
	require.NoError(t, client.Close())

	events := captured()
	require.Len(t, events, 2)
	require.Equal(t, customer.String(), events[0]["distinct_id"])
	require.Equal(t, "user_signed_up", events[0]["event"])

	properties := events[0]["properties"].(map[string]any)
	require.Equal(t, organization.String(), properties["organization_id"])
	require.Equal(t, "website", properties["step"])
	require.Equal(t, map[string]any{"email": "customer@example.com"}, properties["$set"])
	require.Equal(t, 2, lookups, "each user is looked up once")
}

func TestTrackSendsWithoutEmailWhenLookupFails(t *testing.T) {
	url, captured := captureServer(t)

	lookups := 0
	lookup := func(context.Context, uuid.UUID) (string, error) {
		lookups++

		return "", errors.New("database unavailable")
	}

	client, err := New("phc_test", url, []string{"team@example.com"}, lookup)
	require.NoError(t, err)

	user := uuid.New()
	client.Track(user, uuid.Nil, "user_signed_up", nil)
	client.Track(user, uuid.Nil, "onboarding_step", nil)
	require.NoError(t, client.Close())

	events := captured()
	require.Len(t, events, 2)
	require.NotContains(t, events[0]["properties"], "$set")
	require.Equal(t, 2, lookups, "a failed lookup is tried again")
}

// captureServer stands in for PostHog and returns the events it received.
func captureServer(t *testing.T) (string, func() []map[string]any) {
	t.Helper()

	var mu sync.Mutex
	var events []map[string]any
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		var body io.Reader = r.Body
		if r.Header.Get("Content-Encoding") == "gzip" {
			reader, err := gzip.NewReader(r.Body)
			require.NoError(t, err)
			body = reader
		}

		var batch struct {
			Batch []map[string]any `json:"batch"`
		}
		_ = json.NewDecoder(body).Decode(&batch)

		mu.Lock()
		events = append(events, batch.Batch...)
		mu.Unlock()

		w.WriteHeader(http.StatusOK)
	}))
	t.Cleanup(server.Close)

	return server.URL, func() []map[string]any {
		mu.Lock()
		defer mu.Unlock()

		return events
	}
}
