# Koi MCP

Koi serves an MCP endpoint at `https://<your-host>/mcp`, from the same binary as the app. Connect your coding agent to it and the agent can do what the UI does: set up a brand, edit prompts and competitors, start tracking, and read the results.

## Connect

- **Codex:** `codex mcp add koi --url https://<your-host>/mcp`. Complete OAuth when prompted. For local use, use `codex mcp add koi-local --url http://localhost:8080/mcp` and complete OAuth; if needed, run `codex mcp login koi-local`. Codex's shared app-server daemon may not inherit bearer-token environment variables from a new shell. [Codex MCP setup](https://developers.openai.com/resources/docs-mcp)
- **Claude Code:** `claude mcp add --transport http koi https://<your-host>/mcp`, then run `/mcp` to authorize. [Claude Code MCP setup](https://docs.claude.com/en/docs/claude-code/mcp)
- **Cursor (now Grok Build):** add `"koi": { "url": "https://<your-host>/mcp" }` under `mcpServers` in `~/.cursor/mcp.json`, then sign in from Customize. [Cursor MCP documentation](https://docs.grok.com/build/agents-window/mcp)
- **Gemini CLI:** `gemini mcp add --transport http koi https://<your-host>/mcp`, then run `/mcp auth koi` to authorize. [Gemini CLI MCP setup](https://geminicli.com/docs/tools/mcp-server/)
- **ChatGPT web:** add a custom MCP server under Plugins using the public HTTPS URL and OAuth. A local server needs a tunnel. [OpenAI documentation](https://developers.openai.com/api/docs/guides/custom-mcp-server)
- **Claude web:** add a custom remote connector with the same URL and choose OAuth sign-in. Claude connects from Anthropic's infrastructure. [Anthropic documentation](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)

## Install as a plugin

On Koi Cloud, a plugin connects the MCP server and installs the three skills below in one step. It updates with each Koi release.

- **Claude Code:** `/plugin install koi-geo --marketplace koihq/koi`, or find Koi GEO under Discover in `/plugin`, then run `/mcp` and choose `plugin:koi-geo:koi` to authorize.
- **Claude app and Cowork:** in Customize > Plugins, search for Koi GEO in Claude's plugin directory, choose Add, then connect Koi from the plugin's page.
- **Rakazo:** in Integrations, search for Koi, choose Connect and sign in, then Use in this bot. On a self-hosted Rakazo server without the catalog, choose + > From GitHub and paste `https://github.com/koihq/koi`.
- **Codex:** `codex plugin marketplace add koihq/koi`, then `codex plugin add koi-geo@koi`. Complete OAuth when prompted.
- **Gemini CLI:** `gemini extensions install https://github.com/koihq/koi`, then run `/mcp auth koi`.

Plugins connect to `app.getkoi.co`. For a self-hosted instance, connect the MCP server yourself and install the skills as described below. Use either the plugin or a manual connection, not both. Claude Code prefers the server you added at the same address, so `plugin:koi-geo:koi` stays out of `/mcp` until you disable the other one. Other agents may list every Koi tool twice.

## Agent skills

The MCP server advertises its tools and provides short server instructions during connection. Koi also publishes three optional [Agent Skills](https://agentskills.io/specification): `koi-setup` guides brand, prompt, and competitor setup through the first visibility check, `koi-brief` explains the results and writes a prioritized brief backed by evidence, and `koi-fix` carries out an action from it. Skills are instructions installed in the agent; they do not grant access to Koi or replace OAuth. Connecting the MCP server alone does not install them.

From the agent's working directory, install the skills from the [Koi repository](https://github.com/koihq/koi):

```bash
npx skills add koihq/koi --skill koi-setup --skill koi-brief --skill koi-fix
```

The skills CLI prompts for the target agent and project or user-wide scope. Then connect that agent to **your instance's** `/mcp` URL using the instructions above and complete OAuth. For self-hosted Koi, use your own host; the skills contain no Koi Cloud endpoint or credentials. In clients without installable Agent Skills, use the MCP tools directly. Server instructions and tool descriptions remain available, subject to client support.

## UI action → MCP tool

| UI action | MCP tool |
| --- | --- |
| Account identity | `account_me` |
| Search countries; list/get/create/update brands | `brands_countries`, `brands_list`, `brands_get`, `brands_create`, `brands_update` |
| List/get/create/update/confirm prompts, stop or resume them (`prompts_update` with `inactive`), delete those with no saved answers | `prompts_list`, `prompts_get`, `prompts_create`, `prompts_update`, `prompts_delete`, `prompts_confirm` |
| Search/list/get/create/update/delete/confirm competitors | `competitors_search`, `competitors_list`, `competitors_get`, `competitors_create`, `competitors_update`, `competitors_delete`, `competitors_confirm` |
| Start/list/get the brand's one draft | `generations_create`, `generations_list`, `generations_get` |
| Start or read tracking; list/get runs and answers | `tracking_start`, `tracking_get`, `runs_list`, `runs_get`, `runs_results` |
| Visibility summary and prompt history | `analysis_summary`, `prompt_visibility`, `prompt_history_runs` |
| Cloud plan status and prompt allowance | `billing_subscription` |

`brandId` must be supplied on collection and brand-scoped commands. Resource details use the resource UUID, as in the product API. Browser `active_brand_id` is never read by MCP. `generations_create` requires a stable `idempotencyKey` on retries. Drafting returns a job ID; poll `generations_get`. `billing_subscription` is absent in self-hosted mode. Brand activation is a browser-only preference, and login and credential management use the dedicated Koi flows.

An agent cannot change what the user pays. There is no tool to buy a plan, change the prompt allowance or open the billing portal, because answers collected from the web reach the agent and could steer it. Purchases and changes happen in Settings > Billing.

## Authentication

All MCP calls require an OAuth bearer access token. Koi hosts signup, login and consent for local and remote clients using the authorization-code flow with PKCE. Access tokens expire after one hour; refresh tokens rotate and expire after 30 days. The MCP page lists OAuth connections and lets the user revoke them.

Koi publishes OAuth protected-resource metadata at `/.well-known/oauth-protected-resource/mcp` and authorization-server metadata at `/.well-known/oauth-authorization-server`. It accepts Client ID Metadata Documents (CIMD) and dynamic client registration (DCR). Tool metadata identifies read/write access and the required `koi:read` or `koi:write` scope. The MCP resource server uses the [official Go SDK](https://github.com/modelcontextprotocol/go-sdk) for Streamable HTTP, bearer verification and protected-resource metadata.

## Hosting the endpoint

Koi serves one Streamable HTTP endpoint from the Go binary: `http://localhost:8080/mcp` for local clients and `https://<your-host>/mcp` for remote clients. Set `KOI_PUBLIC_URL=http://localhost:5173` and `KOI_MCP_PUBLIC_URL=http://localhost:8080` in Vite development. The consent page opens on `:5173`; cookies share the `localhost` hostname across ports. In production, `KOI_MCP_PUBLIC_URL` defaults to `KOI_PUBLIC_URL` when the UI and MCP share an origin. When they use different hostnames, consent stays on the MCP hostname so its session cookie remains available. Route `/oauth/consent`, `/assets/*`, `/api/v1/auth/*`, and `/api/v1/oauth/consent` to the Go binary on that hostname. Browser-based clients need a reachable public HTTPS URL; without a configured public origin Koi only advertises its local endpoint to local requests. Keep the MCP origin stable during OAuth authorization.
