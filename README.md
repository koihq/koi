<div align="center">
  <p><img src="ui/src/assets/koi-mark.png" alt="Koi logo" width="72" /></p>
  <h1>Koi</h1>
  <p>See whether AI answer engines recommend your product, and who they recommend instead.</p>

  <p>
    <a href="https://github.com/koihq/koi/releases"><img src="https://img.shields.io/github/v/release/koihq/koi?style=flat-square" alt="Latest release" /></a>
    <a href="https://github.com/koihq/koi/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/koihq/koi/ci.yml?branch=main&amp;style=flat-square" alt="CI status" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/github/license/koihq/koi?style=flat-square" alt="MIT license" /></a>
  </p>
</div>

Koi is an open source AEO tool and AI visibility tracker, and an alternative to Profound and Peec
AI. Every day it asks ChatGPT, Gemini, Google AI Mode and Google AI Overviews the questions your
buyers ask. For each answer it records whether your product is cited, mentioned or missing, which
competitors appear, and which sources the engine used. Then it writes a Markdown brief that Claude
Code, Codex or Cursor can act on in your repo. MIT licensed: run it yourself or use Koi Cloud.

[Self-host](#self-host) · [Connect your agent](#connect-your-agent) ·
[Configuration](docs/configuration.md) · [Koi Cloud](https://getkoi.co)

<div align="center">
  <img src="docs/assets/koi-overview.png" alt="Koi overview: visibility per engine over 30 days, prompts, and competitors named instead" width="860" />
  <p><sub>Demo data: the answers, competitors and numbers are simulated.</sub></p>
</div>

## Features

- Four engines: ChatGPT, Gemini, Google AI Mode and Google AI Overviews.
- Per-prompt results: cited, mentioned or missed, with the full answer and its sources.
- Competitors: who each engine names instead of you, and the URLs it cites for them.
- Daily tracking: one check a day, with 7, 30 and 90-day trends.
- Agent first: an MCP server and three agent skills, so Claude Code, Codex or Cursor can set up
  Koi and turn the results into changes.
- AI drafting: suggests prompts and competitors from your website. You confirm them before Koi
  spends anything.
- Self-hosted: one command, your own Cloro key, MIT license.

## Compared with other tools

| | Open source | Starts at | Engines | Brands | |
| --- | --- | --- | --- | --- | --- |
| Koi | MIT | €29/mo for 15 prompts | 4 | Unlimited | |
| Profound | No | Custom, after a demo | Up to 10 | Not published | [Koi vs Profound](https://getkoi.co/alternatives/profound) |
| Peec AI | No | $95/mo for 50 prompts | 3 of 8 | 1 to 5 | [Koi vs Peec AI](https://getkoi.co/alternatives/peec-ai) |
| Otterly.AI | No | €29/mo for 16 prompts, before tax | 4 of 7 | Unlimited | [Koi vs Otterly.AI](https://getkoi.co/alternatives/otterly) |
| Elmo | MIT | $29/mo for 50 prompts | 1, or 4 from $99/mo | 1 to 5 | [Koi vs Elmo](https://getkoi.co/alternatives/elmo) |

Checked on each company's pricing page on November 26, 2026. Each comparison also says where the
other tool is ahead. [Open source AEO tools](https://getkoi.co/open-source-aeo-tools) compares
the projects you can run yourself.

## Quick start

### Koi Cloud

Sign up at [getkoi.co](https://getkoi.co). Nothing to install, and engine costs are included.

### Self-host

You need Docker with Docker Compose v2.

```sh
curl -fsSL https://raw.githubusercontent.com/koihq/koi/main/install.sh | sh
```

The installer creates `./koi` with `docker-compose.yml` and `.env`, generates a database
password, and starts Koi on `http://localhost:8080`. The first account you create owns the
instance. [Read the installer](install.sh) or [install manually](docs/self-hosting.md#install-manually).

Live answers come from [Cloro](https://cloro.dev). Add your key to `koi/.env`, then apply it:

```sh
cd koi
echo 'KOI_CLORO_API_KEY=your-key' >> .env
docker compose up -d
```

The [self-hosting guide](docs/self-hosting.md) covers HTTPS, upgrades and backups.

## Connect your agent

Koi serves an MCP endpoint at `/mcp`. Your agent signs in with OAuth and can do everything the UI
does. For Claude Code:

```sh
claude mcp add --transport http koi https://<your-host>/mcp
npx skills add koihq/koi --skill koi-setup --skill koi-brief --skill koi-fix
```

Run `/mcp` to authorize, then ask your agent to set up Koi for the current project.

On Koi Cloud, one command connects the server and installs the skills. In Claude Code, run
`/plugin install koi-geo --marketplace koihq/koi`. [docs/mcp.md](docs/mcp.md) covers the Codex and
Gemini CLI plugins, Cursor, ChatGPT and Claude on the web.

## Configuration

Only `KOI_CLORO_API_KEY` is needed for live data. Every other service is optional:

| Service | Adds | Without it |
| --- | --- | --- |
| [OpenRouter](https://openrouter.ai) | Drafts prompts and competitors; checks that a mention is about your product | You write them yourself |
| [Logo.dev](https://logo.dev) | Company search and logos | Initial-letter icons |
| [Resend](https://resend.com) | Welcome and password reset emails | Reset passwords from the server |

See [configuration](docs/configuration.md) for every variable and
[troubleshooting](docs/troubleshooting.md) if something does not work.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for local development, demo data and checks. Open an issue
before starting a larger change. The [architecture guide](docs/architecture.md) describes the Go
API, workers and React UI.

## Security

[Report a vulnerability privately](https://github.com/koihq/koi/security/advisories/new). Read
[SECURITY.md](SECURITY.md) for the process.

## License

[MIT](LICENSE)
