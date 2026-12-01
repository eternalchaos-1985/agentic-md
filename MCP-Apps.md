MCP-Apps
John Paul Ang (US)<john.paul.d.ang@pwc.com>

John Paul Ang
MCP Apps
This document is the MCP Apps onboarding packet in one file. It is
the guide for moving a prompt-based agent onto an MCP app, followed by
the system map, the rollover reference implementation, job execution,
the delivery pattern, the Platform API host, and the shared modules.
The working service is `poc/rollover-mcp-app-v5`.
Contents
MCP Apps onboarding
SIT, TDA, and PwC One
Rollover MCP App communication
Rollover agent execution
AgentBase delivery pattern
Platform API host
Shared modules
MCP Apps onboarding
Use this when a prompt-based TDA skill becomes an MCP app. The working
reference is the SIT rollforward agent in
`poc/rollover-mcp-app-v5`. Rollover-specific
call order stays in
Rollover MCP App communication.
The system map is
SIT, TDA, and PwC One.
A prompt skill lets the model walk the user through choices in chat and call
tools one turn at a time. An MCP app opens a panel, renders Adaptive Cards
from Platform API, and keeps the model out of the decision path. Chat remains
for a short status line, suggested chips, and later questions that need a
written answer.
What moves, and what stays in the prompt


Prompt skill
MCP app
System prompt lists the steps and the questions to ask
Agent card tells the host to call the agent immediately and open the panel
Model picks the next tool from free text
Panel `Action.Execute` verb selects the next Platform API call
Model repeats ids, names, and confirmation back to the user
Card inputs and action `data` carry the ids. The panel locks the submitted card
Model decides when a write is allowed
Platform API validates, then a named card action submits
Long work is "I'll check back" in the transcript
Platform API returns a progress card. The panel polls REST until the job is terminal
Skill text is the product
Skill text names the use case. Cards, verbs, and Platform routes are the product
Keep a prompt for three things only:
The agent card and skill description, so the host invokes this agent for this use case.
Suggested chips (`short_name` plus `prompt`) published to the chat composer.
A deterministic classifier for later chat questions, such as "summarize the result". That classifier returns text. It does not open a second panel.
Empty text, "start", and the use-case name open the panel. A question outside
the use case gets a one-line decline. A follow-up about a finished job loads
a server-built narrative and returns it as chat text.
Ownership
```mermaid
flowchart LR
User[User] --> Host[PwC One]
Host -->|A2A or MCP| App[MCP app]
Host -->|Mount iframe| Panel[Adaptive Card panel]
Panel -->|Same-origin API| App
App -->|Delegated bearer| Platform[Platform API]
Platform -->|Same command the SPA uses| Core[Existing domain service]
Core --> Job[Durable job]
App -->|Poll card| Platform
```


Layer
Owns
Leaves alone
PwC One
Conversation, discovery, iframe placement, step rail
Domain rules, bearer tokens inside the panel
MCP app
Protocol adaptation, job correlation, card rendering, polling
Tax rules, database writes, card copy
Platform API
Agent contract, authorization, Adaptive Card JSON, validation
Job execution, SignalR
Existing domain service
The write, the worker, and `SIT.Job`
A second workflow for agents
The Angular SPA and the MCP app meet in the same Core command. Platform API
forwards the caller's bearer and does not grow a private execution path.
One process, four doors
src/main.ts (`poc/rollover-mcp-app-v5/src/main.ts`) is one Express
service:


Door
Who calls it
What it does
`POST /`
PwC One A2A client
`SendMessage` or legacy `message/send`. Returns `TASK_STATE_SUBMITTED` immediately, then callbacks
`ALL /mcp`
MCP Streamable HTTP client
New stateless server and transport per request. Workflow tools plus the HTML resource
`GET /jobs/{jobId}/iframe/{appId}` and `/api/`
The iframe PwC One mounted
Serves the panel and proxies card actions
`GET /health`, `GET /ready`
Cluster probes
Liveness is process health. Readiness checks Platform API `/health`
Discovery documents are `GET /.well-known/agent-card.json` and
`GET /.well-known/agent.json`. Both return the same card.
The public TDA paths, once the service is deployed, are:
A2A: `/a2a/sit-mcp-apps/<app-name>`
Panel: `/sit-mcp-apps/<app-name>/jobs/`
`/a2a` and `/a2a/workers` stay the existing TDA supervisor and workers. Do
not publish the new app on the retired `/sit-mcp` route.
Shared code and agent code
src/shared (`poc/rollover-mcp-app-v5/src/shared`) is agent-neutral. It
does not import cards, routes, or user-facing copy. Copy it into the next
app, or extract it when a second app lands in the TDA repo. A new agent
supplies its own namespace, job model, prompt chips, card kinds, labels, and
token strategy.


Shared module
Reuse for
`a2a-jsonrpc.ts`
Submitted-task and method-not-found JSON-RPC bodies
`mcp-app-attachment.ts`
`mcp_app` and `mcp_app_context` on the callback that mounts the iframe
`callback-policy.ts`, `http-callback.ts`
Allowlisted callback URL, bounded retry, callback bearer only on that POST
`compact-jws.ts`
Optional Eclipse JWS check when `ECLIPSE_JWS_SECRET` is set
`redis-json-store.ts`
Namespaced job records and aliases, 24-hour TTL, no credentials
`readiness.ts`
Bounded Platform API health probe
`view/card-thread.ts`
Collapsible card history
`view/choice-menu.ts`
In-frame replacement for a native select
`view/panel-session.ts`
`sessionStorage` key and parent-origin check
`view/pwc-one-bridge.ts`
Handshake and same-origin tool calls. Replace the tool-to-path map
These files are the rollforward product. Replace them; do not generalize them
in place:


File
Replace with
`a2a-agent.ts`
Agent card text, prompt classifier, open-panel versus text-answer branch
`pwc-one-jobs.ts`
Step order, step copy, chips, callback payloads, in-memory job map
`pwc-one-routes.ts`
Iframe routes and the tool each `/api/` path calls
`server.ts`
MCP server name, app-only tools, `runWorkflow`, UI resource URI
`card-flow.ts`
`Action.Execute` verb to tool arguments
`platform-paths.ts`, `platform-client.ts`
Domain routes and bearer resolution. Keep the bearer on the server
`view/mcp-app.ts`, `view/index.html`
Card thread, verb handling, progress loop, labels
`-state-store.ts`
Redis namespace and the fields safe to persist
Host contract
Agent card
The card is what replaces the long system prompt. PwC One reads it and
decides when to call. The rollforward card says to call immediately when the
project opens, and to call again for a diagnostics question without opening
another panel.
Required shape:
`name`, `description`, `version`, `url`
`supportedInterfaces`: JSON-RPC `1.0` at that same URL
`capabilities.pushNotifications: true`, `streaming: false`
Execution extension `https://eclipse.pwc.com/a2a-extensions/execution/v1` with `default_mode: "async"`
One skill whose `id` is the use-case id
`defaultInputModes` and `defaultOutputModes` of `text/plain`
`A2A_PUBLIC_URL` is the URL written into the card.
A2A turn
PwC One posts `SendMessage`. Older binders post `message/send`. Anything else
returns JSON-RPC `-32601`.
The handler reads Eclipse context from `params.metadata` and from the
`eclipse-context` or `eclipse-context-jws` header, classifies the prompt, and
returns before any Platform call:
```json
{
"jsonrpc": "2.0",
"id": "<request id>",
"result": {
"task": {
"id": "<pwc one job id>",
"contextId": "<conversation or project id>",
"status": { "state": "TASK_STATE_SUBMITTED" },
"metadata": { "job_id": "<pwc one job id>" }
}
}
}
```
Work continues on the callback URL from the push-notification config. The
callback bearer is `authentication.credentials` on that config. It is not the
Platform API bearer.
Eclipse context
Accepted fields: `job_id`, `message_id`, `project_id`, `use_case_id`,
`use_case_name`, `session_id`, `user_id`, `correlation_id`, plus connector
`callback_url` and `callback_auth_token`.
Headers `eclipse-session-id` and `eclipse-correlation-id` override the body
when both are present. A compact JWS is verified only when
`ECLIPSE_JWS_SECRET` is set. Deployed PwC One authenticates the caller before
the app sees the request, so local development leaves the secret unset.
Do not log bearer tokens or callback credentials.
Callbacks
`runWorkflow` and the A2A open path return `QUEUED` / `TASK_STATE_SUBMITTED`.
PwC One mounts the iframe only after a later `FEEDBACK` callback carries
`mcp_app`.


Status
When
Panel
`QUEUED`
Synchronous `runWorkflow` body
None
`RUNNING`
First callback, while the panel is opening
None
`FEEDBACK`
Panel open, step change, or a follow-up that must leave the panel up
Attached again on every send
`COMPLETED`
A later chat turn that should close
Omitted
PwC One replaces the job message on every `FEEDBACK`. A step update that
omits `mcp_app` removes the panel. Reattach it every time.
Follow-up callbacks wait about 750 ms after the turn is accepted. PwC One
writes its own "request submitted" line in that window and shows the newest
entry per message. A callback that lands first is hidden behind that line.
Callback JSON the host uses:
`job_id`, `status`, `user_message`, `timestamp`
`correlation_id` when Eclipse sent one
`tag_type: "TODO"` while the user still has work in the panel
`prompt_suggestions`: `{ short_name, prompt }`. `short_name` stays within 30 characters
`job_status`: `job_id`, optional `project_id` and `use_case_id`, `status`
`meta.sequence` monotonic per job, plus `session_id`, `message_id`, `project_id`, `use_case_id`, `use_case_name`, `user_id`, `correlation_id`
`meta.steps`: ordered rail `{ order, id, name, description, status }` where status is `PENDING`, `RUNNING`, `COMPLETED`, or `FAILED`
`CALLBACK_ALLOWED_HOSTS` is the outbound allowlist. Delivery retries
`CALLBACK_RETRY_COUNT` times (default 3) with linear backoff from
`CALLBACK_RETRY_MS` (default 200). A non-2xx below 500 is not retried.
Panel attachment
```json
{
"mcp_app": {
"uri": "ui://mcp-apps/app?app_id=<appId>",
"app_id": "<appId>",
"title": "<panel title>",
"height": "640px"
},
"mcp_app_context": {
"job_id": "<jobId>",
"project_id": "<optional>",
"use_case_id": "<optional>"
}
}
```
That `uri` is the host mount key. It is different from the MCP resource URI
(`ui://<agent>/mcp-app.html`), which is how an MCP Apps host loads the HTML.
The iframe URL the app serves is `/jobs/{jobId}/iframe/{appId}`.
Iframe handshake
The panel posts `app:loaded` as soon as it parses the path. The host replies
`host:init`. The panel checks the parent origin, then posts `app:ready` and
loads the first card. `app:resize` follows content height.
`host:init` is accepted from `https:` parents, from local `http:` hosts
(`localhost`, `127.0.0.1`, `host.docker.internal`), or when the document
referrer matches the parent origin. If `host:init` does not arrive within 8
seconds and no card is showing, the panel tells the user to refresh.
`downloads: true` on `host:init` means the host can save a file. PwC One's
sandbox cannot, so the bridge leaves downloads disabled there and the panel
uses a same-origin file response when the host allows it.
Step and completion posts also emit `prompt:suggestions` to the parent so the
composer chips match the phase.
Two ways the panel calls tools
The same browser bundle supports both hosts.
PwC One path. `startPwcOneBridge` matches `/jobs/{jobId}/iframe/{appId}`
and `fetch`es `api/<step>` on that same path. The server looks up the job,
attaches the stored bearer, and calls Platform API.
MCP Apps host path. There is no job in the URL. `@modelcontextprotocol/ext-apps`
`App.connect()` runs, and `app.callServerTool` hits the app-visible MCP
The bearer is the `Authorization` header on `POST /mcp`.
Tool visibility:


Tool
Who may call it
`runWorkflow`, `continueWorkflow`, `checkStatus`
The host model. `runWorkflow` opens the panel and returns `QUEUED`
Card tools (`get--card`, submit, progress, download)
The panel only (`visibility: ["app"]`)
`widget-log`
The panel only
If the MCP call already carries a callback URL, `show-<workflow>` redirects
into the same open-panel job instead of embedding a second UI. A standard MCP
host with no callback gets an embedded panel payload.
Adaptive Card contract
Platform API returns the card. The MCP app does not build tax copy.
Envelope the panel reads:
```json
{
"requestId": "<guid, once a job exists>",
"status": "<domain status>",
"isTerminal": false,
"ready": true,
"adaptiveCard": {
"type": "AdaptiveCard",
"$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
"version": "1.5",
"cardKind": "plan",
"body": [],
"actions": [
{
"type": "Action.Execute",
"title": "Continue",
"verb": "<agent>.<action>",
"data": { }
}
]
}
}
```
`cardKind` is how the panel chooses history labels and which cards stay in
focus. Rollforward uses `scope`, `source`, `plan`, `jobProgress`,
`validationFailure`, `completion`, and `jobFailure`. A new agent picks its
own kinds and teaches `view/mcp-app.ts` those names.
Progress cards add `cardPoll` (alias `sitPoll`):
```json
{
"intervalMs": 1000,
"requestId": "<guid>",
"projectId": 123,
"progressUrl": "/api/v1/...",
"completionUrl": "/api/v1/..."
}
```
The panel polls while `isTerminal` is false and `intervalMs` is positive.
On terminal success it loads the completion card once. On terminal failure
the progress route already returned the failure card and `intervalMs` is 0,
so the loop stops. Polling is REST. Agents do not use the SPA SignalR hub.
Submit is three steps inside one tool: build the command body from card
values, call validate, and call execute only when `ready` is true and the
validate response has no corrective card. Execute returns `202` and a
`requestId`. The tool then loads the first progress card.
Card actions are verbs, not free text. The panel merges input values over
action `data` and routes the verb. Unknown verbs are rejected in the panel.
Submitted cards are locked so the user cannot change a choice that already
advanced the step rail.
Identity
The Platform bearer comes from the inbound `Authorization` header.
`PLATFORM_API_BEARER` is the local fallback. The app stores it on the
in-memory job so later iframe calls can authenticate. It is never written
into a card, a browser response, Redis, or a log line.
Platform API forwards that same bearer to Core. Both sides authorize the
user. A service principal must not widen the caller's access.
After a process restart, Redis can restore job ids and correlation. It
cannot restore the bearer. The next call needs a new inbound token or the
configured local fallback.
Identifiers
Keep these distinct:


Id
Meaning
`jobId`
PwC One conversation job. Callbacks and the iframe path use it
`appId`
One mounted panel instance
`requestId`
Domain job id returned by execute. Progress and completion polls use it
`sessionId`, `messageId`, `correlationId`
Tie callbacks to the Eclipse conversation
A finished job is remembered by `sessionId` so a later "summarize" question
finds the domain `requestId` without asking the user. The answer callback
omits `mcp_app`. Attaching the panel there mounts a second iframe and
replays the finished cards under the new reply.
The browser stores the card thread in `sessionStorage` under
`<agent>:<jobId>:<appId>`. A remount restores the thread. A restored thread
that already shows a completion or failure card does not poll again.
Add an agent
Name the use case, the consequential write, and the human action that
authorizes it. One explicit card action is the confirmation.
Add Platform API routes that return the card envelope above. Define them
in TypeSpec first (`web/PwC.StateIncomeTax.PlatformAPI/Contracts`), then
a vertical slice under `Features/`. Authorize with the caller's bearer.
Submit through the existing Core command. Return `PlatformAPIProblemDetails`
on failure (`errorCode`, `retryable`, `actorRequired`).
Copy `poc/rollover-mcp-app-v5` as the service skeleton. Keep `src/shared`,
the Express doors in `main.ts`, and the iframe bridge. Replace the
rollforward modules listed above.
Choose a resource URI `ui://<agent>/mcp-app.html` and a service name.
Register `runWorkflow`, `continueWorkflow`, and `checkStatus` for the
Register card tools with `visibility: ["app"]`.
Define the step rail and the verb table. Each verb maps to one Platform
Each successful verb publishes the next step id so the chat rail
matches the panel.
Write the agent card so the host calls immediately. Write the classifier
so only an in-scope follow-up produces chat text, and so that text never
includes `mcp_app`.
Point `PLATFORM_API_BASE_URL` at Platform API. Set
`CALLBACK_ALLOWED_HOSTS`, `MCP_ALLOWED_HOSTS`, `A2A_PUBLIC_URL`, and
Leave secrets out of source.
Register the TDA routes `/a2a/sit-mcp-apps/<app-name>` and
Record those two URLs in Eclipse.
Image build and Helm promotion stay on the TDA pipeline. Platform API
stays on the StateIncomeTax pipeline.
Configuration
The template is
`poc/rollover-mcp-app-v5/.env.example`.


Variable
Role
`PLATFORM_API_BASE_URL`
Platform API origin
`PLATFORM_API_BEARER`
Local fallback only. Deployed callers send a bearer
`A2A_PUBLIC_URL`
URL advertised in the agent card
`MCP_ALLOWED_HOSTS`
Accepted `Host` values
`CORS_ALLOWED_ORIGINS`
Extra browser origins for `/mcp`
`CALLBACK_ALLOWED_HOSTS`
Hosts that may receive callbacks. A suffix such as `eclipse-controller-api` matches that prefix
`CALLBACK_RETRY_COUNT`, `CALLBACK_RETRY_MS`
Callback retry
`REDIS_URL`
Optional correlation store
`ECLIPSE_JWS_SECRET`
Optional signed-context verification
`PORT`, `BIND_HOST`
Listener. Local app default is `3010`
`HOST_PORT`
Optional local MCP Apps host
Build and checks
From `poc/rollover-mcp-app-v5`, Node.js 22 or later:
```powershell
npm run typecheck
npm test
npm run build
npm start
```
`npm start` bundles `src/main.ts`, the browser panel, and the local host,
inlines Adaptive Cards CSS plus the panel script into `dist/mcp-app.html`,
and listens on `/mcp`.
Tests to copy for a new agent:
A2A returns submitted, then the open path callbacks `RUNNING` and `FEEDBACK` with `mcp_app`
A follow-up answer callback has text and no `mcp_app`
Callback host outside the allowlist is dropped
Verb routing rejects an unknown verb and a bad id before any HTTP call
Submit calls validate, and calls execute only when `ready` is true and no corrective card was returned
Progress polling stops on terminal failure and swaps to completion on terminal success
Panel HTML and tool responses do not contain the bearer
Redis export omits bearer and callback tokens
`/ready` returns `503` when Platform API health cannot be confirmed. Invalid
path ids fail before a downstream URL is built. A Core submission whose
outcome is uncertain is not blindly retried: Core does not deduplicate the
forwarded `Idempotency-Key`. The panel stays open on a failed step so the
user can read the failure card.
Local files
```text
poc/rollover-mcp-app-v5/
src/main.ts HTTP doors
src/server.ts MCP tools and Platform orchestration
src/a2a-agent.ts Agent card and A2A classification
src/pwc-one-jobs.ts Job lifecycle and callback bodies
src/pwc-one-routes.ts Iframe and /api proxy
src/pwc-one-context.ts Eclipse header and metadata parsing
src/card-flow.ts Verb routing and submit body
src/platform-client.ts Server-side bearer client
src/platform-paths.ts Path builders and id checks
src/shared/ Agent-neutral protocol helpers
src/view/mcp-app.ts Panel runtime
src/view/pwc-one-bridge.ts PwC One postMessage bridge
test/ Protocol, card, and hardening tests
```
Read next


Topic
Document
Rollover call sequence and deployment path
Rollover MCP App communication
Where SIT, TDA, and PwC One sit
SIT, TDA, and PwC One
Platform API host and a new endpoint
Platform API host
Why agents share the Core job pipeline
Rollover agent execution
How a client workflow becomes an agent
AgentBase delivery pattern
Shared module list
Shared modules
SIT, TDA, and PwC One
State Income Tax (SIT), Tax Dynamic Agents (TDA), and PwC One are three
systems. SIT is the state-tax product in this repository. TDA is the agent
runtime in `tax-dynamic-agents`. PwC One is the conversation host that
discovers those agents and shows their panels to a user.
This page is the map. Deeper contracts stay in the linked documents.
What each system owns


System
Repository
Owns
Does not own
SIT
This repo (`StateIncomeTax`)
State tax projects, calculations, workpapers, rollforward execution, and the agent-facing Platform API
Chat UX, agent discovery, iframe hosting
TDA
`pwc-us-tax-psportfolio/tax-dynamic-agents`
Agent skills, chat micro-frontend, Adaptive Card hosting, and MCP app servers such as `sit-rollforward-mcp`
Tax rules, job execution, SIT database writes
PwC One
Eclipse host, outside this repo
User conversation, agent discovery (A2A), and mounting an MCP App iframe from a callback
SIT bearer tokens inside panel content, tax domain rules
Sightline, Tax Adjustments, and OIT sit beside SIT. They are not layers of
this application. See
Sightline, Tax Adjustments, and SIT (`docs/Rollforward/Sightline-TA-SIT-Platform-Refresher.md`).
Two ways into the same tax work
A person can open SIT in the browser, or ask an agent in PwC One. Both paths
meet in SIT services and the SIT database.
```mermaid
flowchart LR
User[User]
User --> Browser[Browser]
User --> One[PwC One]
Browser --> Shell[SDK shell]
Shell --> Spa[SIT Angular SPA]
Spa -->|Cookie session| Web[SIT Web host]
One -->|A2A or MCP| Tda[TDA MCP app]
Tda -->|Entra bearer| Platform[SIT Platform API]
Platform -->|Forwarded bearer| Web
Web --> Sql[(SQL Server)]
Web --> Bus[Azure Service Bus]
Bus --> Web
Web --> Func[Calculator Functions]
Func --> Engine[Calc engine]
```
The browser path is the product. The PwC One path is an additional client of
the same domain services. Platform API does not fork calculator or rollforward
logic.
SIT tech stack


Layer
Choice
Backend runtime
.NET 8
Web host
ASP.NET Core (`PwC.StateIncomeTax.Web`) with the embedded PwC SDK
Agent host
ASP.NET Core minimal API (`PwC.StateIncomeTax.PlatformAPI`), deployed as its own App Service
Calc workers
Azure Functions v4, isolated worker, hosted by `functions/SITFunctions`
Calc engine
`calcengine/` library called by the Functions host
Data
SQL Server. Schemas include `SDK`, `SIT`, `WP`, and `AI`. Schema ships as dacpacs
ORM
EF Core `DbContext` / `DbSet<T>` for new access. Older repositories remain where they already exist
Mapping
Mapperly
Browser UI
Angular 21, RxJS 7, single-spa 6 micro-frontends
SPA build
Vite 8 and Rolldown, SystemJS output for the SDK shell. Node 24
Shell UI
React micro-frontends in `sdk-spa/`, webpack bundles embedded under `web/SDK/`
Grids and widgets
ag-Grid 33 and DevExtreme 24.1, plus Bootstrap 5
Realtime
SignalR from the SPA to the Web host for job status
Messaging
MassTransit on Azure Service Bus. Topics `stateincometax-calculation` and `stateincometax-operations`. In-memory transport locally
Cache
One distributed cache (Redis, or in-memory when Redis is off) plus the SDK process-local `IMemoryCache`
Flags
LaunchDarkly. Local file data is allowed only when the environment name is `local`
Identity
Microsoft Entra ID. Browser users get an SDK cookie session. Agents present a delegated bearer token
Config and secrets
Azure App Configuration and Key Vault. No secrets in source
Telemetry
Application Insights on the web hosts. OpenTelemetry on Functions. Datadog synthetics probe Web `/health`
CI
Azure DevOps. Legacy pipeline and Golden Stack pipeline run in parallel
Infra
Authored in the Azure.Infrastructure repository. `infrastructure/` in this repo is only a pointer
Tests: xUnit, Moq, and FluentAssertions on the backend. Vitest on the SPA.
Repository layout
```text
StateIncomeTax/
spa/ Angular 21 product UI and its micro-frontends
sdk-spa/ PwC SDK shell micro-frontends (React, Lerna)
auth-client/ Entra login overlay for the SDK shell
web/ .NET 8 solution: Web host, domain, data, Platform API
web/SDK/ Embedded PwC SDK (auth, clients, engagements, shell)
calcengine/ Calculation library used by Functions
functions/ Azure Functions host, calculator triggers, provisioning
database/ SQL projects and dacpac deployers
pipeline/ Legacy and Golden Stack Azure Pipelines
docs/ Product, onboarding, and architecture notes
poc/ Local stand-ins, including the rollover MCP app
```
`web/PwC.StateIncomeTax.sln` is the solution CI builds. `web/PwC.StateIncomeTax.slnx`
is the same graph for Visual Studio 2026. Platform API has its own solution,
`web/PwC.StateIncomeTax.PlatformAPI.sln`.
SIT runtime hosts
Web host
`PwC.StateIncomeTax.Web` is the product server. It serves the SDK shell, the
SIT SPA bundles, and the cookie-authenticated HTTP APIs the SPA calls
(core, calculator, workpapers, custom expressions, reports). It also hosts
the JSON routes in `PwC.StateIncomeTax.MCP.Api` (`api/v1/mcp/...`) that return
rules and current calculation results for authenticated callers.
The SDK shell is the browser frame: header, navigation, client and engagement
selection, profile, and admin parcels. SIT parcels mount inside that frame.
Build and composition details are in
SPA build system (`docs/SPA-Vite-Build-System.md`) and
`sdk-spa/README.md`.
Startup registers SDK modules in a fixed order (`ConfigureNativeSdkServices`)
and builds the HTTP pipeline in `Startup.ExplicitExtensibilityPipeline.cs`.
See Web API backend (`docs/ai/architecture/web-backend.md`).
SPA
The product UI is an Angular 21 single-spa application:


Parcel
Role
Main app (`spa/src`)
Tax workflows: projects, calculators, workpapers, exports
`project-wps-selector`
Project and engagement selection
`admin-control`
Setup and configuration
`mfe-iframe-hook`
Iframe integration
`sit-library`
Shared UI library
`sit-api-client`
Generated client. Gitignored. Regenerated from the Web Swagger document
`AppStateService` holds engagement, project, and calculator status.
`SignalRService` streams long-running job events. New Angular code uses
signals, `inject()`, and standalone components. Shared engagement and project
state still flows through RxJS on `AppStateService`. See
SPA frontend (`docs/ai/architecture/spa-frontend.md`).
Platform API
Platform API is a second host for agents. It is a vertical-slice minimal API.
Handlers call the same Core, Calculator, and Workpapers services the Web host
uses. It adds agent-shaped behavior the SPA does not need:
TypeSpec contracts compiled to OpenAPI
`PlatformAPIProblemDetails` (`errorCode`, `retryable`, `actorRequired`)
Idempotency keys on writes
Tax Memory, an append-only decision log
Entra bearer auth and project-access filters
REST polling instead of SignalR
It does not run MassTransit consumers. Rollforward and State Tax Addback
submissions are HTTP calls to the Web host with the caller's bearer token.
The Web host creates the job and publishes the message.
Local ports: HTTPS `55234`, HTTP `55235`. Deployed App Services are
`USTP--SITAX-APP-002` (the Web app is the `000` series). Host notes live
in `web/PwC.StateIncomeTax.PlatformAPI/CLAUDE.md`.
Calculator Functions
`functions/SITFunctions` is the Functions app CI deploys. It hosts:


Function
Role
`IncomeTaxCalculationFunction`
Income tax calc engine
`ApportionmentFunction`
Apportionment calc engine
`DRDCalculationFunction`
Dividends-received deduction
`TaxAddbackCalculationFunction`
State tax addback
`DatabaseCleanup`
Host maintenance
`ProvisioningFunction`
Provisioning converter
The Web host calls the calc functions through `ICalculatorFunctionsApi`.
Income tax inside the web process also has a dual path (legacy database
reloads and an in-memory shared graph) behind
`FeatureFlag.IncomeTaxCalcPerformance`. See
income tax dual path (`docs/ai/architecture/income-tax-calc-dual-path.md`).
Database
Three SQL projects deploy in order:
`Database.PreDeploy` changes data that would block the next schema update.
`Database` applies tables, then post-deploy scripts.
StorageUpdater runs those dacpacs.
`SDK` holds clients, users, roles, engagements, and shell configuration.
SIT business tables hold projects, calculators, workpapers, and jobs.
`Client.Name` and `Role.Name` are display labels, not unique keys.
Authentication


Caller
How they authenticate
CSRF
Browser SPA
SDK cookie session after Entra sign-in. The SPA also sends a bearer token
Antiforgery required on cookie-authenticated posts
Platform API and TDA
Entra delegated bearer token for the SIT API audience
No cookies, so no antiforgery token
Web-to-Web delegation
Platform API forwards that same bearer to Core or Calculator routes
Core checks antiforgery only when the cookie scheme authenticated the request
Project and engagement access is enforced on the request, not only in the UI.
SDK and SIT each have their own user and engagement services. See
user and engagement services (`docs/ai/architecture/user-engagement-services.md`).
Messaging and jobs
MassTransit is composed on the Web host. Two Service Bus topics split the
work:
Calculation: income tax, apportionment, addback, DRD, federal data sync, and default-rule changes.
Operations: rollforward, rules deploy and compare, OIT export and transfer, data extract, and whitepaper export.
Consumers live in `MassTransitConsumerRegistry`. Each consumed message carries
user identity (`IUserContextMessage`) so audit fields can be stamped without
the consumer loading the user. Local development uses the in-memory transport
when no Service Bus namespace is configured.
The SPA watches jobs over SignalR. Agents poll Platform API REST status
routes. Both observe the same `SIT.Job` rows.
Domain areas inside SIT


Area
Projects
What it does
Core
`PwC.StateIncomeTax.Core`
Engagements, projects, reporting units, jobs, rollforward
Calculator
`PwC.StateIncomeTax.Calculator`
Apportionment, addback, DRD, calculator settings
Workpapers
`PwC.StateIncomeTax.Workpapers`
State tax worksheets, federal lines, summaries
Custom expressions
`PwC.StateIncomeTax.CustomExpression`
Basis and custom calculation expressions
Reports
`PwC.StateIncomeTax.Reports`
Whitepaper and related exports
Provisioning
`PwC.StateIncomeTax.Provisioning`
Client and engagement provisioning
Platform API
`PwC.StateIncomeTax.PlatformAPI`
Agent contract over those services
MCP JSON API
`PwC.StateIncomeTax.MCP.Api`
Authenticated read models of rules and current results on the Web host
External systems SIT calls:


System
Role
Tax Adjustments
Federal trial balance, entities, and TA consolidations
Sightline / SDE
Legacy federal feed and engagement comments
OIT
Binder locators and chart or data transfer
TDA
TDA source is not in this repository. From SIT's side, TDA is the process
that speaks agent protocols and calls Platform API.
The rollover agent is the reference integration:


Piece
Name
Service
`sit-rollforward-mcp`
Image
`tda-sit-rollforward-mcp`
Protocols
A2A JSON-RPC on `POST /`, MCP Streamable HTTP on `/mcp`
Panel
HTML Adaptive Card app, iframed by PwC One
Downstream
Platform API rollover routes, with the user bearer kept on the server
`poc/rollover-mcp-app-v5` is a local stand-in for that service and for a
PwC One host. The deployed service is the TDA repository copy.
TDA skills name the domain nouns and chips. Platform API builds the card
JSON and enforces tax rules. The MCP app renders cards, polls, and proxies
tool calls. A prompt skill that moves to this shape follows
MCP Apps onboarding: a new service under
`sit-mcp-apps`, new Platform routes, and the shared adapter in the rollover
app. The chat host stays shared. Rollover call order is in
MCP app communication.
PwC One
PwC One is the Eclipse host a user chats with. This repository does not
contain that host. The integration SIT and TDA rely on is:
PwC One discovers the agent at `/.well-known/agent-card.json` or `/.well-known/agent.json`.
It starts work with A2A JSON-RPC or MCP tools.
The agent calls back with job status. A `FEEDBACK` callback can carry an `mcp_app` attachment.
PwC One mounts that attachment as an iframe. The iframe talks to the MCP app on the same origin.
The Platform API bearer stays on the MCP server. The host page does not receive it.
The iframe handshake is `app:loaded`, then `host:init`, then `app:ready`.
Panel actions (`Action.Execute`) go to the MCP app, which calls Platform API.
Delivery
Two Azure DevOps pipelines deploy this repo while Golden Stack migration is
in progress.


Legacy
Golden Stack
Definition
SIT Released Environment
SIT Released Environment - Golden Stack
Entry
`pipeline/main.yml`
`pipeline/main-golden-stack.yml`
Environments
DEV, QA, UAT, STG, PROD
DEV, QA, UAT
Data
Legacy SQL, Redis, and storage
Separate SQL, Redis, and storage
Each pipeline builds and deploys the database, Web host, SPA, Functions, and
Platform API. SDK shell bundles are produced with the Web build. Azure
resource definitions stay in Azure.Infrastructure.
Environments and host names for the current subscriptions are listed in the
repository README (`README.md`).
Read next


Topic
Document
Web host, cache, Service Bus
`docs/ai/architecture/web-backend.md`
Angular SPA and single-spa
`docs/ai/architecture/spa-frontend.md`
SDK shell build
`sdk-spa/README.md`
Vite and SystemJS output
`docs/SPA-Vite-Build-System.md`
SDK vs SIT user and engagement services
`docs/ai/architecture/user-engagement-services.md`
Income tax calc dual path
`docs/ai/architecture/income-tax-calc-dual-path.md`
Platform API host
Platform API host
Rollover execution
Rollover-Agent-Execution-Architecture.md
PwC One, TDA, and Platform API calls
Rollover-MCP-App-Communication-Architecture.md
Prompt skill to MCP app
mcp-apps-onboarding.md
Sightline, Tax Adjustments, OIT
`docs/Rollforward/Sightline-TA-SIT-Platform-Refresher.md`
Pipelines
`pipeline/AGENTS.md`
Local setup
developer onboarding (`docs/developer-onboarding/README.md`)
Pages left out of this map
missing/ (`docs/architecture/missing/README.md`)
Rollover MCP App Communication Architecture
Purpose
This document explains how the rollover MCP app works and how PwC One, the MCP
app, the SIT Platform API, the SIT Core API, and the asynchronous rollforward
job pipeline communicate. Agents moving off a prompt skill start with
MCP Apps onboarding.
The product experience is called rollover in the agent and Platform API.
The existing SIT execution pipeline and most source types use rollforward.
This document uses each term where it appears in the implementation.
Scope and current status
The official service is `sit-rollforward-mcp` in the TDA repository. Its image
is `tda-sit-rollforward-mcp` and its cluster Service name is
`sit-rollforward-mcp`. It supports:
PwC One agent discovery and asynchronous A2A requests.
MCP Streamable HTTP tools and an MCP App HTML resource.
An Adaptive Card human-in-the-loop workflow.
Server-side calls to authenticated Platform API rollover endpoints.
Asynchronous Core API job submission and REST polling.
Diagnostics download and chat-based diagnostics summaries.
Optional Redis persistence for PwC One job and session correlation.
The existing Angular rollforward wizard does not call this MCP app or the
Platform API. It is a separate client that submits directly to the Core API.
Both entry paths converge on the same Core rollforward job pipeline.
System context
```mermaid
flowchart LR
User[User in PwC One] --> Host[PwC One / Eclipse host]
Host -->|A2A JSON-RPC| Agent[Rollover MCP app]
Host -->|MCP Streamable HTTP| Agent
Agent -->|RUNNING and FEEDBACK callbacks| Host
Host -->|Mount iframe| Panel[Adaptive Card panel]
Panel -->|Same-origin iframe API| Agent
Agent -->|HTTPS + bearer token| Platform[SIT Platform API]
Platform -->|HTTPS + forwarded bearer| Core[SIT Core API]
Core -->|Create SIT.Job| Database[(SIT database)]
Core -->|Publish message| Bus[MassTransit]
Bus --> Worker[Rollforward consumer]
Worker -->|Update job and target project| Database
Agent -->|Poll progress and completion cards| Platform
Agent -.->|Optional state| Redis[(Redis)]
Spa[Angular SPA wizard] -->|Direct cookie-authenticated request| Core
```
The major boundary is:
PwC One owns conversation and panel hosting. The MCP app owns agent protocol
adaptation and panel orchestration. Platform API owns the agent-facing SIT
contract. Core API and MassTransit own rollforward execution.
Runtime components
PwC One / Eclipse host
PwC One discovers the app through either
`/.well-known/agent-card.json` or `/.well-known/agent.json`. It can start the
workflow through A2A JSON-RPC or through the MCP workflow tools.
The host does not receive the Platform API bearer in panel content. It receives
job updates and an `mcp_app` attachment through asynchronous callbacks, then
mounts the returned app as an iframe.
Rollover MCP app server
src/main.ts (`poc/rollover-mcp-app-v5/src/main.ts`) creates one Express
service with four responsibilities:
`POST /` accepts A2A JSON-RPC.
`/mcp` accepts stateless MCP Streamable HTTP requests.
`/jobs/{jobId}/iframe/{appId}` and its `/api/` children host the PwC One
panel and proxy panel actions.
`/health` reports process health, while `/ready` checks Platform API health.
The MCP server is identified as `sit-rollforward-mcp` version `1.0.0`.
Each `/mcp` request receives a new stateless MCP server and transport.
Adaptive Card panel
The browser bundle in
src/view/mcp-app.ts (`poc/rollover-mcp-app-v5/src/view/mcp-app.ts`)
renders the card thread and routes `Action.Execute` events.
It supports two transports:
In PwC One, it uses the same-origin iframe API implemented by

In a standard MCP App host, it uses the MCP Apps `App` bridge and calls
app-visible MCP tools.
The PwC One bridge performs an `app:loaded` / `host:init` / `app:ready`
handshake with the parent and publishes `app:resize` messages as card content
changes.
SIT Platform API
The Platform API exposes the agent-facing rollover contract. It returns
Adaptive Cards for scope, source selection, planning, validation, progress,
completion, and diagnostics.
The relevant endpoint registrations are in
PlatformAPI/Program.cs (`web/PwC.StateIncomeTax.PlatformAPI/Program.cs`),
and their handlers are under
Features/Rollover (`web/PwC.StateIncomeTax.PlatformAPI/Features/Rollover`).
Platform API does not execute the rollforward pipeline and does not provide a
SignalR channel for agents. It authorizes and validates the request, submits it
to Core API, and exposes REST resources that the MCP app polls.
SIT Core API and rollforward worker
Platform API submits to the existing Core endpoint:
`POST api/v1/Projects/{sourceProjectId}/rollforward`
Core creates an `SIT.Job`, publishes a `RollforwardProjectMessage`, and returns
`202 Accepted` with a `requestId`. A MassTransit consumer executes the existing
rollforward steps and updates the job record.
This is the same execution pipeline used by the Angular SPA. The architectural
decision and security details are documented in
Rollover-Agent-Execution-Architecture.md.
Communication protocols
A2A JSON-RPC
PwC One posts `SendMessage` or the legacy `message/send` method to `POST /`.
`poc/rollover-mcp-app-v5/src/a2a-agent.ts` reads Eclipse
context from request metadata and headers, classifies the prompt, and returns a
submitted task immediately.
For an open-panel request:
The MCP app creates or reuses a correlated PwC One job.
It returns `TASK_STATE_SUBMITTED`.
It asynchronously calls the supplied callback URL with `RUNNING`.
It follows with `FEEDBACK` containing the `mcp_app` attachment.
PwC One mounts the iframe only after receiving that attachment.
For later diagnostics questions, the same endpoint loads the diagnostics
summary for the completed job and returns a text-only callback. It does not
mount a second panel.
MCP Streamable HTTP
MCP clients communicate through `/mcp`. The server exposes:
Workflow tools: `runWorkflow`, `continueWorkflow`, and `checkStatus`.
App-only tools: `show-rollforward`, `get-source-card`, `get-plan-card`,
`submit-rollforward`, `get-progress-card`, `get-completion-card`,
`download-diagnostics`, and `widget-log`.
The UI resource `ui://sit-rollforward/mcp-app.html`.
`runWorkflow` is the PwC One workflow entry point. `show-rollforward` is the
panel entry point for an MCP App host or a redirected PwC One call.
PwC One callbacks
Callbacks carry the external job status, correlation metadata, current workflow
steps, and optionally the panel attachment. The principal states are:
`QUEUED`: synchronous acknowledgement from `runWorkflow`.
`RUNNING`: callback indicating that the panel is being opened.
`FEEDBACK`: callback that attaches or updates the interactive panel.
`COMPLETED`: closes a later chat turn when appropriate.
PwC One replaces the displayed job message when it receives `FEEDBACK`.
Therefore every step update reattaches the panel so it remains visible.
Callback delivery is restricted by `CALLBACK_ALLOWED_HOSTS`. The callback
bearer supplied by PwC One is sent only to the callback URL. Delivery retries
use bounded retry and backoff configuration.
Panel-to-server HTTP
When PwC One hosts the iframe, browser calls stay on the iframe's origin:
`GET .../api/scope`
`POST .../api/source`
`POST .../api/plan`
`POST .../api/submit`
`POST .../api/progress`
`POST .../api/completion`
`POST .../api/diagnostics`
`POST .../api/step`
`POST .../api/complete`
`GET .../api/diagnostics-file`
`poc/rollover-mcp-app-v5/src/pwc-one-routes.ts`
maps these calls to the same orchestration used by MCP tools. The browser never
calls Platform API directly and never receives the Platform bearer.
MCP app-to-Platform API HTTP
`poc/rollover-mcp-app-v5/src/platform-client.ts`
creates an authenticated server-side client. The inbound bearer takes
precedence; `PLATFORM_API_BEARER` is the local fallback.
The MCP app calls these Platform API resources:
`GET /api/v1/rollover/scope-card`
`GET /api/v1/engagements/{engagementGuid}/rollover/source-card`
`GET /api/v1/projects/{sourceProjectId}/rollover/plan-card`
`POST /api/v1/projects/{sourceProjectId}/rollover/validate`
`POST /api/v1/projects/{sourceProjectId}/rollover/execute`
`GET /api/v1/projects/{projectId}/rollover/jobs/{requestId}/progress-card`
`GET /api/v1/projects/{projectId}/rollover/jobs/{requestId}/completion-card`
`GET /api/v1/projects/{projectId}/rollover/jobs/{requestId}/diagnostics`
`GET /api/v1/projects/{projectId}/rollover/jobs/{requestId}/diagnostics-summary`
Path identifiers are validated as positive integers or GUIDs before URL
construction in
`poc/rollover-mcp-app-v5/src/platform-paths.ts`.
Platform API-to-Core API HTTP
The Platform API typed client is registered in
`web/PwC.StateIncomeTax.PlatformAPI/Infrastructure/Rollforward/RollforwardSubmissionRegistration.cs`.
It uses the configured Core API base URL and disables cookies.
`web/PwC.StateIncomeTax.PlatformAPI/Infrastructure/Rollforward/CoreApiRollforwardJobSubmitter.cs`
forwards:
The caller's `Authorization` header.
The rollforward command body.
`Idempotency-Key`, when supplied.
Core therefore re-authorizes the same user. The bearer-only request does not use
browser cookies, while the separate SPA path remains protected by antiforgery
validation.
End-to-end user flow
```mermaid
sequenceDiagram
autonumber
actor User
participant Host as PwC One
participant Agent as Rollover MCP app
participant Panel as Adaptive Card iframe
participant Platform as Platform API
participant Core as Core API
participant Worker as MassTransit worker
participant Job as SIT.Job
User->>Host: Open rollover experience
Host->>Agent: A2A SendMessage or MCP runWorkflow
Agent-->>Host: Submitted / QUEUED with job id
Agent->>Host: Callback RUNNING
Agent->>Host: Callback FEEDBACK with mcp_app
Host->>Panel: Mount /jobs/{jobId}/iframe/{appId}
Panel->>Host: app:loaded
Host->>Panel: host:init
Panel->>Host: app:ready
Panel->>Agent: GET api/scope
Agent->>Platform: GET scope-card with bearer
Platform-->>Agent: Adaptive Card
Agent-->>Panel: Adaptive Card
loop Client, engagement, source, and plan choices
User->>Panel: Execute card action
Panel->>Agent: Same-origin api/source or api/plan
Agent->>Platform: Request next card
Platform-->>Agent: Adaptive Card
Agent-->>Panel: Adaptive Card
Panel->>Agent: POST api/step
Agent->>Host: FEEDBACK callback with updated step rail
end
User->>Panel: Submit rollforward
Panel->>Agent: POST api/submit
Agent->>Platform: POST validate
Platform-->>Agent: Ready or validation card
alt Validation needs user action
Agent-->>Panel: Validation card
else Validation succeeds
Agent->>Platform: POST execute
Platform->>Core: POST Projects/{id}/rollforward
Core->>Job: Create job
Core->>Worker: Publish RollforwardProjectMessage
Core-->>Platform: 202 { requestId }
Platform-->>Agent: 202 { requestId }
Agent->>Platform: GET progress-card
Platform-->>Agent: Progress card
Agent-->>Panel: Progress card
Worker->>Job: Update status and execute rollforward
loop Until terminal
Panel->>Agent: POST api/progress
Agent->>Platform: GET progress-card
Platform->>Job: Read status
Job-->>Platform: Current job snapshot
Platform-->>Agent: Progress card
Agent-->>Panel: Progress card
end
Panel->>Agent: POST api/completion
Agent->>Platform: GET completion-card
Platform-->>Agent: Completion card
Agent-->>Panel: Completion card
Panel->>Agent: POST api/complete
Agent->>Platform: GET diagnostics-summary
Agent->>Host: FEEDBACK callback with outcome
end
```
Card orchestration
The `submit-rollforward` tool performs a three-part operation:
Build the request body from card values.
Call Platform API validation.
If validation reports `ready: true` and supplies no corrective card, call
execute and then load the first progress card.
The Platform response embeds polling metadata in the progress card. The panel
uses a timer to call `get-progress-card` until a terminal response is reached,
then loads `get-completion-card`. This is HTTP polling, not SignalR or
server-sent events.
Identity, authorization, and trust boundaries
Platform bearer
The MCP app resolves the Platform bearer from the inbound `Authorization`
header, with `PLATFORM_API_BEARER` as a local-development fallback. It keeps the
token in server-side job state for iframe proxy calls and never serializes it
into the card or browser response.
The token is forwarded by Platform API to Core API when execution is submitted.
Both APIs enforce authorization, so Platform API does not broaden the caller's
access.
Eclipse context
Correlation values can arrive through A2A metadata or Eclipse headers:
Job, message, session, project, and use-case identifiers.
User and correlation identifiers.
Callback URL and callback authentication token.
When configured, `ECLIPSE_JWS_SECRET` verifies signed Eclipse context. The
iframe accepts `host:init` only from an allowed parent origin.
Outbound callback safety
The callback URL is checked against the configured host allowlist before use.
The callback token is scoped to callback delivery and is separate from the
Platform bearer.
Route input safety
Project IDs, request IDs, engagement GUIDs, dates, diagnostics paths, and file
names are validated before they are used in downstream requests or response
headers.
State and correlation
The MCP app maintains two related state domains:
PwC One workflow state: external job id, app id, callback context, current
step, outcome, and diagnostics association.
SIT rollforward state: the Core-generated `requestId` returned by execute,
plus source or target project id used to poll Platform API.
These IDs are intentionally different:
`jobId` correlates the PwC One conversation and callbacks.
`appId` identifies the mounted MCP app instance.
`requestId` identifies the SIT asynchronous job.
`sessionId`, `messageId`, and `correlationId` connect callbacks to the PwC One

State is in memory by default. If `REDIS_URL` is configured, job records and
session aliases are stored for 24 hours. Platform and callback bearer tokens are
not persisted to Redis. After a restart, a configured Platform bearer or a new
inbound bearer is required for further Platform calls.
The browser also stores panel rendering state in `sessionStorage`, keyed by job
and app id, so a remounted iframe can restore its card thread.
Diagnostics flow
After a terminal rollforward:
The panel records the source project and SIT request id when it publishes the

Diagnostics download requests are proxied through the MCP app to Platform
API and returned as a browser download.
A later A2A prompt such as a request to summarize issues is associated with
the completed job by session.
The MCP app calls `diagnostics-summary`, formats the result for the requested
focus, and sends a text-only callback.
This separation prevents a diagnostics question from creating a second iframe
or restoring the completed cards into a new chat message.
Failure behavior
`/ready` returns `503` when Platform API health cannot be confirmed.
Invalid card path values fail before a downstream request is constructed.
Platform API non-success responses become tool errors without exposing a
bearer token.
The panel remains open when a workflow step fails so the user can see the
failure card.
Callback delivery uses an allowlist and bounded retries.
A Core submission whose outcome is uncertain is not treated as safely
retryable because Core does not currently deduplicate the forwarded

Platform job progress is read-only. Polling does not mutate the job.
Configuration
The checked-in template is
`poc/rollover-mcp-app-v5/.env.example`.
The main settings are:
`PLATFORM_API_BASE_URL`: Platform API origin.
`PLATFORM_API_BEARER`: optional local bearer fallback.
`A2A_PUBLIC_URL`: public URL advertised in the agent card.
`MCP_ALLOWED_HOSTS`: accepted HTTP Host values.
`CORS_ALLOWED_ORIGINS`: additional browser origins.
`CALLBACK_ALLOWED_HOSTS`: approved outbound callback hosts.
`REDIS_URL`: optional persistent workflow state.
`ECLIPSE_JWS_SECRET`: optional signed-context verification secret.
`PORT` and `BIND_HOST`: service listener.
`HOST_PORT`: optional local MCP App host port.
Secrets belong in local or deployment configuration and must not be committed.
Local build and verification
From `poc/rollover-mcp-app-v5`:
```powershell
npm run typecheck
npm test
npm run build
```
`npm start` builds the app and starts `dist/main.js`. The service requires
Node.js 22 or later.
The Docker Compose file can run the MCP app with Platform API and optional TDA,
Redis, and static host dependencies. Host Core API connectivity is still
required for a complete execution because Platform API delegates job submission
to Core.
Prospective deployment strategy
This deployment is proposed, not implemented. The tracking issue is
tax-dynamic-agents #1764.
The rollforward service moves into the Tax Dynamic Agents (TDA) repository and
rides TDA's existing image build, registry import, Helm deployment, and
promotion process. The StateIncomeTax legacy and Golden Stack pipelines stay
unchanged. PwC One source and the Platform API deployment also stay unchanged.
Reuse the TDA pipeline
TDA already builds an image only when its source changes, pushes it to the
legacy registry, and imports that immutable tag into the PSShared registry that
the clusters pull. DEV, STG, and PRD then deploy the same promoted tag through
the existing Helm chart and environment workflows.
The rollforward service joins those lists. It does not get a new workflow,
registry, cluster, or promotion path. The additions are:
The Node service, its lockfile, tests, and production image in the TDA

One affected-path image entry and one PSShared import entry.
One Helm Deployment and one in-cluster Service.
Image tag, preflight, rollout wait, and running-image verification entries in
the existing DEV, STG, and PRD workflows.
The Service uses the application's existing `/health` liveness probe and
`/ready` readiness probe. Platform API URL, Redis connection, callback
allowlist, token-exchange scope, and public URLs are environment-specific
settings. Secrets stay in the existing deployment secret inputs and are not
committed.
Keep the public surface narrow
PwC One continues to speak A2A and to host the panel. TDA becomes the only
network front door:
```mermaid
flowchart LR
PwC[PwC One] -->|A2A JSON-RPC| Front["TDA /a2a/sit-mcp-apps/sit-rollforward"]
Front -->|Validated request| App[In-cluster rollforward service]
PwC -->|Panel iframe| Route["TDA /sit-mcp-apps/sit-rollforward/jobs/"]
Route --> App
App -->|Existing bearer call| Platform[SIT Platform API]
```
Each MCP app is registered on its own segment under `sit-mcp-apps`. PwC One
does not list that prefix. Eclipse records one A2A URL and one panel URL per
use case.
PwC One calls `/a2a/sit-mcp-apps/sit-rollforward` on the TDA server. That
pass-through validates the caller token and forwards the JSON-RPC body
unchanged, including Eclipse context and the push-notification configuration.
The next app is `/a2a/sit-mcp-apps/<app-name>` and is registered separately.
`/a2a` and `/a2a/workers` stay the existing TDA supervisor and worker agents.
The rollforward service, its agent card, and `/mcp` remain reachable only
inside the cluster. The image name stays the app's own registry tag. The
`sit-mcp-apps` prefix is the HTTP path, not an image path.
Traefik exposes only `/sit-mcp-apps/sit-rollforward/jobs/` on the TDA host.
That route serves the panel iframe and its same-origin API calls. The iframe
cannot send the caller token, so the panel is not mounted under `/a2a`.
The public panel route must not overlap TDA's root A2A or discovery routes.
The TDA pass-through rejects unauthenticated requests. When a token-exchange
scope is configured, it exchanges the caller token before forwarding it. It
does not log bearer tokens or callback credentials.
Leave the old SIT MCP route disabled
The TDA chart still contains a disabled `sit` service named `sit-mcp` and a
`/sit-mcp` Traefik target. That entry belongs to the decommissioned swagger MCP.
It is not this rollforward application, and it has no current rollforward
image, Deployment, Service, or promotion wiring.
Do not re-enable `sit-mcp` or publish the rollforward endpoints on its route.
Add the new workload and the two routes above instead.
Leave SIT deployment alone
Platform API remains on its current StateIncomeTax deployment. The in-cluster
rollforward service calls that existing API with the forwarded user bearer, and
Platform API continues to delegate execution to Core API. No Platform API
pipeline, host, or contract change is part of this deployment.
Eclipse registration records the TDA-hosted A2A URL and the panel base URL. That
registration is configuration, not a PwC One code change.
Important implementation boundaries
The MCP app orchestrates the experience; it does not implement tax
rollforward business logic.
Platform API owns the agent contract and authorization, but Core remains the
single owner of job creation and message publication.
MassTransit performs the work. Platform agents observe it through REST

SignalR is used by the Angular SPA path only.
Redis preserves workflow correlation, not credentials or Core job data.
The service deploys with the TDA pipeline as `sit-rollforward-mcp`. It does
not add a StateIncomeTax deployment workflow. Durable idempotency remains a
separate follow-up.
Source map
MCP/A2A HTTP host:
src/main.ts (`poc/rollover-mcp-app-v5/src/main.ts`)
MCP tools and Platform orchestration:
src/server.ts (`poc/rollover-mcp-app-v5/src/server.ts`)
A2A request handling:
src/a2a-agent.ts (`poc/rollover-mcp-app-v5/src/a2a-agent.ts`)
PwC One callback and job lifecycle:
src/pwc-one-jobs.ts (`poc/rollover-mcp-app-v5/src/pwc-one-jobs.ts`)
Iframe HTTP bridge:
src/pwc-one-routes.ts (`poc/rollover-mcp-app-v5/src/pwc-one-routes.ts`)
Browser bridge:
src/view/pwc-one-bridge.ts (`poc/rollover-mcp-app-v5/src/view/pwc-one-bridge.ts`)
Platform HTTP client:
src/platform-client.ts (`poc/rollover-mcp-app-v5/src/platform-client.ts`)
Platform route construction:
src/platform-paths.ts (`poc/rollover-mcp-app-v5/src/platform-paths.ts`)
Redis persistence:
src/rollforward-state-store.ts (`poc/rollover-mcp-app-v5/src/rollforward-state-store.ts`)
Platform-to-Core registration:
`web/PwC.StateIncomeTax.PlatformAPI/Infrastructure/Rollforward/RollforwardSubmissionRegistration.cs`
Platform-to-Core submission:
`web/PwC.StateIncomeTax.PlatformAPI/Infrastructure/Rollforward/CoreApiRollforwardJobSubmitter.cs`
Core execution workflow:
`docs/Rollforward/Rollforward-Workflow.md`
Rollover Agent Execution Architecture
Status: Accepted — Option B (HTTP delegate to Core API)
Context
The Platform API exposes an agent-facing API
surface that must be able to start a project roll forward. Roll forward already has a single owner in
the SPA path:
`ProjectController.RollforwardAsync` creates a `SIT.Job` row (`JobTypeEnum.RollforwardProject`,
status `New`), publishes `RollforwardProjectMessage`, and returns `202 Accepted` with
`{ requestId }`.
`RollforwardProjectConsumer` runs on the Reports/Web worker, hydrates `IApplicationContext` from
the message via `ApplicationContextConsumeFilter`, and drives the `IRollforwardStep` pipeline.
Progress is broadcast to the SPA over SignalR (`JobHub`).
The Platform API has no MassTransit transport today: `PlatformAPIEdgeDependencies` registers an
in-memory bus so that Core services resolve, and nothing consumes from it. Roll forward must not run
synchronously inside the Platform API, and the pipeline must not be duplicated there.
Decision
MassTransit executes the job. SignalR notifies the SPA only. Agents observe completion by polling
the REST job-status endpoints — never by subscribing to the bus and never through SignalR.**
The Platform API submits roll forward over HTTP to the existing Core API endpoint (Option B):
`POST /api/v1/projects/{projectId}/rollover/execute` on the Platform API accepts the selected target
engagement, authorizes contributor access to it, validates that it belongs to the source project's
client, then calls `POST api/v1/Projects/{id}/rollforward` on the Core API with the caller's bearer

The Platform API returns `202 Accepted` with the `requestId` the Core API assigned — the same job
GUID the SPA receives, so a single polling contract covers both entry points.
The Platform API contains no `IRollforwardStep` invocation, no job creation, and no
`ProjectRollforwardCommand` validation.
Options considered
Option A — publish-only MassTransit in the Platform API
The Platform API creates the `SIT.Job` row and publishes `RollforwardProjectMessage` itself, without
hosting `RollforwardProjectConsumer`.
Removes a network hop.
Requires an Azure Service Bus transport, topic-entity-name mapping, and managed-identity credentials
in the Platform API container. That configuration lives in
`PwC.StateIncomeTax.Reports.ServiceBusMassTransitConfigurator`, whose registration path also registers
consumers — reusing it makes the Platform API a Reports worker, which this decision explicitly rejects.
Reimplementing publish-only topic routing forks the routing rules, so a topic change in Reports would
silently strand Platform API messages.
Duplicates job creation and message construction, so the two entry points can drift.
Option B — HTTP delegate to Core API (chosen)
Job creation, `ProjectRollforwardCommand` validation, `SIT.Job` semantics, publication, and the `202`
contract keep exactly one implementation. Agent-initiated and SPA-initiated roll forward are the same
code path, which is what functional parity testing requires.
`UserName` / `UserFullName` need no bespoke propagation: the Core API derives them from the forwarded
user token through `IApplicationContext`, and puts them on the message, so the consumer hydrates
identity identically for both entry points.
No bus, transport credentials, or topic configuration is added to the Platform API, so the
deployment story (2451330) stays a plain container with outbound access to the Core API.
Costs: one internal network hop and the Core API base URL as new configuration.
Option C — shared `IRollforwardJobSubmitter` in Core used by both hosts
Removes the duplication in Option A, but not its blocker: the Platform API still needs a working
publish transport and topic mapping, so the deployment and routing risks are unchanged.
Worth revisiting only if a future requirement forces direct publish; the Platform API abstraction
added here (`IRollforwardJobSubmitter`) is the seam a Core-side implementation would plug into, so
the endpoint would not change.
Security implications
Token propagation. The caller's bearer token is forwarded verbatim to the Core API, so Core
re-authorizes the request against the same user. The Platform API never uses a service principal or
an elevated identity for roll forward, and no privilege is broadened by the new entry point.
Authorization is enforced twice. The Platform API applies `ProjectAccessEndpointFilter` with
`RolePolicies.EngagementContributors` (403 `ACCESS_DENIED` for non-contributors, matching main SIT
Web's non-leaking behaviour for unknown projects); the Core API re-runs
`CanAccessProjectEntityInRoute` with the same role set. A defect in one layer cannot open the other.
Target engagement is caller-selected and authorized. `targetProject.engagementGuid` selects
where the new project is created. The Platform API requires contributor access to that engagement
and rejects a target whose client differs from the source project's engagement before any job is
Core receives that engagement on `ProjectRollforwardCommand`.
Antiforgery is scoped to cookie-authenticated callers. CSRF is only exploitable when the browser
attaches ambient credentials, so the token-authenticated Platform API submission cannot be targeted by
`ProjectController.RollforwardAsync` therefore carries
`[ValidateAntiforgeryForCookieAuthentication]`, which replaces the controller-level
`[AutoValidateAntiforgeryToken]` for that action only: the antiforgery token is validated when the
cookie scheme authenticated the request and skipped when it did not. The SPA is unchanged - it is
cookie-authenticated, so it must still send `X-XSRF-TOKEN`. The Platform API posts with `Authorization`
alone: no antiforgery bootstrap GET, no cookies, and no `X-XSRF-TOKEN` header. Automatic cookie handling
stays disabled on the pooled primary handler (`UseCookies = false`) so no pooled `CookieContainer` can
attach one caller's cookies to another caller's submission.
The gate is deliberately cookie authentication, not the presence of an `Authorization` header: the SPA
sends a bearer token and its session cookies, so keying off the header would silently drop CSRF
protection for the browser. When no cookie scheme is registered in the host the check fails closed and
validation still runs.
Because the two hosts deploy independently, the Core filter must be live before or with the Platform API
change that stops sending antiforgery tokens; otherwise Core rejects the submission with `400`.
No SSRF surface. The Core API base address comes from configuration; the caller only influences
the integer `projectId` path segment.
Deployment impact
The Platform API requires `CoreApi:BaseUrl` (absolute URL) and outbound network access to the Core
No Service Bus namespace, topic, or managed identity is added.
The Platform API must not be configured with the Reports consumer registration; it stays publish-free
and is not a bus worker.
Job execution capacity is unchanged: submissions land on the existing Reports/Web consumer.
Job feedback
MassTransit executes the job and writes status transitions to `SIT.Job`.
SignalR notifies the SPA only; external agents must not depend on it.
Agents poll the REST job-status operation with the `requestId` returned by `execute-rollforward`
until a terminal status (`finishedSuccessfully`, `partialSuccess`, `finishedWithError`).
Agent polling orchestration
`GET /api/v1/projects/{projectId}/rollover/jobs/{requestId}` every 2 to 5 seconds. `projectId` may
be either end of the roll forward — the source it was submitted from, or the target it created — so
an agent can keep polling with the `targetProjectId` a previous response returned. The endpoint
matches the route project against `sourceProjectId` in the job's persisted input and against
`Job.ProjectId`, which the consumer repoints at the target. Access is authorized against the route
project first: an unauthorized project returns `403 ACCESS_DENIED`, and a request id belonging to a
roll forward with neither end on that project returns `404 RESOURCE_NOT_FOUND`.
Stop polling on a terminal status:
`finishedSuccessfully` — `targetProjectId` names the new project.
`partialSuccess` — `isPartialSuccess` is true and `targetProjectId` is set. When the job
produced a diagnostics workbook, `diagnostics.fileStoreId` and `diagnostics.fileName` are set and
`GET .../jobs/{requestId}/diagnostics` returns the same bytes the SPA Export History row serves.
A partial success with no rule gaps to report reports `diagnostics` as null.
The export row is written against the target project, so the download reads the file from
`Job.ProjectId` and authorizes that project in addition to the route project. Reaching the
download through the source project is therefore not enough on its own: a caller without access
to the target the roll forward created gets `403 ACCESS_DENIED` instead of the workbook. That
second check is defence in depth rather than an outcome agents should plan for because execute
authorized the selected target engagement before enqueueing the job.
`finishedWithError` — `errorCode` is `ROLLFORWARD_FAILED` and `errorMessage` is a fixed
summary carrying no failure-specific detail; persisted exception messages and
`Job.ErrorDetail` are never returned. Roll forward does not classify failures as transient,
so `retryable` is always false. Report that the roll forward failed and direct the user to
investigate it in SIT rather than resubmitting — the response does not carry the cause.
When the status carries a non-null `incomeTaxRequestId`, the consumer chained a silent income tax
Poll that identifier separately only when the agent needs calculation completion;
roll forward is already terminal.
`currentStep` / `numberOfSteps` report progress only while the job is still running, and only when
the job type populates them. Roll forward does not today, so they are always null and agents must
not gate progress reporting on them.
An unknown `requestId`, one whose roll forward neither started from nor created the route project,
or one belonging to a job of another type such as a calculation returns `404 RESOURCE_NOT_FOUND` in
the standard agent error envelope.
Every optional field of the status response is emitted on every poll, carrying null when it does not
apply, so branch on the value rather than on whether the key is present.
Polling is read-only and idempotent: repeated polls return the same snapshot and never change job
state. Agents must not open a `JobHub` connection - the polling flow above is sufficient on its own.
Idempotency
`Idempotency-Key` is enforced at the Platform API. The submission takes a distributed execution lease on
`rollforward:{sourceProjectId}:{targetEngagementGuid}:{Idempotency-Key}` and re-checks the store after
acquiring it, so concurrent retries of the same source, target engagement, and caller key cannot both
reach the Core API. A replay against a different target engagement does not return the stored
acknowledgement. The `202` acknowledgement is stored under that key and a later replay returns the
original `requestId` without a second submission.
The key is also forwarded on the Core API call, but Core does not read it today —
`ProjectController.RollforwardAsync` always creates a new job GUID. Downstream dedupe is a follow-up;
until it lands, the Platform API lease and stored acknowledgement are the only guarantee, and losing the
idempotency store (restart with a non-durable cache) loses replay protection.
The acceptance criterion "idempotency key honored end-to-end" is therefore met at the Platform API only.
Core-side dedupe is tracked as follow-up on the work item, not delivered by this decision.
Manual verification
An automated end-to-end test (Platform API submit → Core API → MassTransit consumer → `SIT.Job` → REST
poll to terminal status) is deferred to a follow-up work item. Until it lands, the submission path is
signed off manually against a staged Core host, because the cross-host contract - a bearer-only POST
accepted by Core, and a cookie-authenticated POST still requiring a token - is the one step unit tests
cannot prove.
Configure `CoreApi:BaseUrl` to the staged Core API.
Acquire a delegated bearer token for a user who is an engagement contributor on the source project
and the selected target engagement.
`POST /api/v1/projects/{projectId}/rollover/execute` with an `Idempotency-Key` and a target project
Confirm `202 Accepted` with a `requestId`, which proves the bearer-only POST passed Core
authorization and was not rejected by antiforgery. A `400` mapped to a `targetProject` validation
problem is the signature of a Core host that is still validating antiforgery on this action.
Poll the job-status operation on the `requestId` until a terminal status, and confirm the target
project exists in the engagement supplied in `targetProject.engagementGuid`.
Replay step 3 with the same `Idempotency-Key` and confirm the original `requestId` is returned and no
second target project is created.
Repeat step 3 as a non-contributor and confirm `403 ACCESS_DENIED`.
Roll the same source project forward from the SPA and confirm the target project matches the
agent-initiated one (functional parity), and that the SPA request still carries `X-XSRF-TOKEN`.
Replay the SPA roll forward request without `X-XSRF-TOKEN` and confirm Core rejects it with `400`, so
the browser path kept its CSRF protection.
Record the run below so the sign-off is auditable.


Item
Value
Environment
Engagement GUID
Source project id
Target project id
Request id
Verified by / date
Consequences
`execute-rollforward` on the Platform API is a thin submission endpoint; status and diagnostics are
separate operations and cannot be read from the `202` response.
Any change to roll forward validation or job semantics is made once, in Core, and both entry points
inherit it.
If a future deployment forbids Platform API → Core API traffic, Option C becomes the fallback and
only `IRollforwardJobSubmitter`'s implementation changes.
A future migration of MassTransit to a Service Bus queue would make extracting the enqueue logic into a
service the Platform API can call directly (Option A/C) cheaper than it is today, because the topic
routing that blocks it now would no longer be in the way. That remains a follow-up, not part of this

`ValidateAntiforgeryForCookieAuthentication` lives in `PwC.StateIncomeTax.Common.Api`, so any other
action that must serve both the browser and a token-authenticated caller can reuse it instead of
minting antiforgery tokens client-side.
AgentBase Client Workflow-to-Agent Delivery Pattern
Purpose
This pattern turns a client or business-unit workflow into a production AI
agent on AgentBase. It is intended for hands-on delivery teams that own the
work from discovery through deployment and early-life support.
The pattern generalizes the rollover MCP app:
The host owns conversation, discovery, and panel placement.
The MCP app adapts AgentBase protocols and orchestrates the experience.
A domain API owns business rules, authorization, and UI contracts.
Existing systems remain the system of record and execute business work.
Human approval is explicit before consequential actions.
Long-running work is asynchronous and observable by correlation ID.
AgentBase-specific APIs, identity flows, deployment pipelines, and UI extension
contracts must be confirmed during inception. This document defines the
required capabilities without inventing platform interfaces.
Target outcomes
Each engagement should produce:
A measured current-state workflow and a prioritized automation opportunity.
A redesigned future-state workflow with explicit human and agent roles.
A thin vertical slice that proves identity, one real integration, one
approval, and one measurable outcome.
A production agent deployed through AgentBase's supported release path.
Operational ownership, telemetry, evaluation evidence, and a reusable
capability map for the next workflow.
Guiding principles
Redesign before automating
Do not reproduce every current manual step. Remove duplicate approvals,
unnecessary handoffs, and data re-entry before assigning work to an agent.
Keep business authority outside the model
The model may interpret intent, summarize evidence, and recommend next actions.
Deterministic services must authorize access, validate commands, calculate
business results, and commit writes.
Use one execution path
Agent-initiated and existing application-initiated work should converge on the
same domain service or job pipeline. Do not duplicate business workflows in an
agent or MCP server.
Make consequential actions deterministic
Use structured inputs, server validation, an explicit review state, and a
human action for creates, updates, submissions, or external communications.
Treat the approval action itself as confirmation; do not ask for a second
free-text confirmation.
Design for failure and replay
Every write has an idempotency strategy. Every long-running operation returns a
correlation ID. Unknown outcomes are reconciled through status lookup, not
blind resubmission.
Preserve user authority
Prefer delegated user identity. Enforce authorization again at the domain
boundary. A platform or service identity must not silently broaden the user's
access.
Reference architecture
```mermaid
flowchart LR
User[Client user] --> Host[AgentBase host]
Host -->|Agent protocol| Adapter[MCP app / agent adapter]
Host -->|Mount approved UI| Panel[HITL panel]
Panel -->|Same-origin actions| Adapter
Adapter -->|Delegated identity| Domain[Domain API]
Domain -->|Authorized command| Record[System of record]
Domain -->|Submit async work| Queue[Job or workflow runtime]
Queue --> Worker[Existing worker]
Worker --> Record
Adapter -->|Read status| Domain
Adapter -.->|Correlation only| State[(Session state)]
Adapter --> Telemetry[Logs, traces, metrics, evaluations]
Domain --> Telemetry
```
Responsibility boundaries
AgentBase host
Discovers and invokes the agent.
Owns conversation chrome, user entry points, and approved UI placement.
Supplies authenticated user and conversation context.
Does not receive downstream credentials in panel content.
MCP app or agent adapter
Adapts AgentBase protocols to domain operations.
Maintains workflow phase and correlation.
Hosts or serves the human-in-the-loop experience.
Calls only allowlisted domain operations.
Does not contain authoritative business rules or write directly to domain

Domain API
Exposes task-oriented, contract-first operations.
Validates identifiers, inputs, access, and business constraints.
Returns structured review, validation, status, completion, and error models.
Delegates execution to the existing system of record.
System of record and workers
Remain the authority for data and transactional execution.
Own durable job state, audit records, and business side effects.
Support status lookup by a stable request or job identifier.
Delivery lifecycle
Stage 0: Qualify the opportunity
Select a workflow only when it has:
A named business owner and accountable technical owner.
A frequent or high-value user problem.
Accessible source data and integration owners.
A bounded decision or task with observable outcomes.
A viable human fallback.
Reject or defer use cases that depend on unavailable data, have no owner, or
require the model to make an unreviewable regulated decision.
Gate: signed problem statement, baseline measures, sponsor, and initial
risk classification.
Stage 1: Discover the current workflow
Run interviews and observation sessions with operators, approvers, control
owners, and system owners. Capture:
Trigger, desired outcome, and definition of done.
Actors, systems, queues, handoffs, and approval points.
Inputs, outputs, evidence, and data classification.
Rules, exceptions, rework loops, and escalation paths.
Current cycle time, touch time, volume, error rate, and abandonment rate.
Authentication, authorization, retention, and audit obligations.
Produce a current-state service blueprint and an evidence-backed opportunity
statement. Separate confirmed facts from assumptions.
Gate: users and process owner validate the current-state map and baseline.
Stage 2: Redesign the workflow
Classify each step as:
Automate: deterministic retrieval, transformation, routing, or execution.
Assist: drafting, summarization, classification, or recommendation.
Approve: a human reviews evidence and authorizes a consequential action.
Escalate: uncertainty, policy exception, access failure, or unsafe state.
Remove: duplicate or non-value-adding work.
Define the future-state happy path and the top exception paths. Minimize model
turns and avoid using chat where a structured control is safer.
Gate: product, business, risk, and engineering approve the future-state
workflow and human-control points.
Stage 3: Define contracts and evaluation
Before implementation, define:
Agent intents and supported boundaries.
Tool schemas with typed inputs, outputs, and error envelopes.
Domain API operations and ownership.
Workflow states and legal transitions.
Human-in-the-loop forms, review evidence, and action semantics.
Idempotency scope and correlation identifiers.
Authentication and token propagation.
Data handling, retention, redaction, and logging policy.
Evaluation dataset, pass criteria, and prohibited outcomes.
Prefer a phase model such as:
```text
discover -> select -> review -> validate -> approve -> execute -> monitor -> complete
```
Each transition must be caused by one of three things: validated tool output,
an explicit user action, or a durable job-state change.
Gate: contract review and threat model complete; evaluation cases approved
before prompt tuning.
Stage 4: Build a thin vertical slice
Implement one end-to-end journey through real boundaries:
AgentBase invokes the agent.
The adapter resolves user and conversation context.
One read operation calls a real domain integration.
The user reviews structured evidence.
One approved write enters the existing execution path.
The agent obtains and displays the durable result.
Logs and traces connect the conversation, tool call, and domain request.
Use fixture responses only for isolated UI and failure testing. A demo that
bypasses identity or the system of record does not satisfy this gate.
Gate: vertical slice passes happy path, access denial, validation failure,
ambiguous submission, and downstream outage tests.
Stage 5: Harden for production
Add:
Schema validation at every trust boundary.
Delegated authorization and resource-level access checks.
Callback and outbound-host allowlists.
Bounded retries with exponential backoff for safe reads.
Idempotent writes and reconciliation for uncertain outcomes.
Durable workflow correlation without persisting credentials.
Timeouts, circuit breaking, rate limits, and concurrency limits.
Accessible and localizable user-facing content.
Prompt-injection resistance for retrieved or external content.
Secret management through approved platform configuration.
Audit events for approvals, tool calls, writes, and policy decisions.
Gate: security, accessibility, privacy, reliability, and operational
readiness reviews complete.
Stage 6: Deploy and release
Deploy through the existing AgentBase build, registry, environment, and
promotion mechanisms. Avoid a bespoke pipeline unless the platform cannot
support a documented requirement.
Promote one immutable artifact across environments. Keep environment-specific
URLs, audiences, scopes, allowlists, and secrets in deployment configuration.
Use readiness checks that verify critical downstream dependencies without
turning transient failures into cascading restarts.
Release progressively:
Delivery-team users with synthetic or non-production data.
Named client champions in a controlled environment.
Limited production cohort with rapid rollback.
Wider rollout after outcome and safety thresholds hold.
Gate: rollback tested, support rota active, runbook published, and business
owner approves production expansion.
Stage 7: Operate and improve
Measure the whole workflow, not just model quality:
Task completion and correct completion.
Human acceptance, edit, override, and escalation rates.
Cycle-time and touch-time reduction.
Tool success, retry, timeout, and authorization-denial rates.
Duplicate-write prevention and reconciliation outcomes.
Cost and latency by workflow phase.
Unsupported-intent and safe-refusal rates.
Review failed and overridden sessions with privacy controls. Feed verified
findings into contracts, tools, workflow design, and evaluation cases before
changing prompts.
Gate: service-level objectives and business outcomes meet the agreed
threshold for the next rollout cohort.
Reusable implementation patterns
Protocol adapter
Isolate AgentBase discovery, invocation, callbacks, and panel hosting from
domain orchestration. Platform protocol changes should not force domain API
changes.
Server-side credential boundary
Keep delegated tokens and downstream credentials on the server. UI resources
receive display data and opaque correlation identifiers, never bearer tokens.
Contract-first tools
Generate or validate tool definitions from owned API contracts. Use narrow
business operations instead of a generic URL, SQL, or unrestricted API tool.
Deterministic HITL state machine
The server owns valid phases and transitions. The model can explain the state,
but cannot skip validation, approval, or authorization.
Structured evidence before approval
The review surface shows the exact target, material inputs, expected effect,
warnings, and validation result. The command payload is built from validated
structured values rather than reconstructed from prose.
Async command plus status
Writes return an accepted acknowledgement and request ID. The agent reads
status through REST or the platform's supported job contract until terminal.
Do not couple the agent to an internal message bus or browser-only event
channel.
Correlation without credential persistence
Persist conversation ID, agent job ID, domain request ID, phase, timestamps,
and outcome. Do not persist access tokens in workflow state.
Error taxonomy
Return stable machine-readable categories:
User input required.
Access denied.
Business validation failed.
Dependency unavailable.
Execution failed.
Unknown submission outcome.
Include whether retry is safe and whether a human must act. Do not expose
internal exceptions or sensitive data.
Observability by workflow phase
Propagate correlation across AgentBase, adapter, domain API, and worker.
Record phase duration and outcome with redacted structured fields. Keep model
transcripts out of general logs unless explicitly approved.
Suggested delivery backlog
Foundation
Confirm AgentBase discovery, invocation, callback, UI, identity, and
deployment contracts.
Create the agent service skeleton, health checks, configuration validation,
and telemetry.
Establish environment registration and delegated access to the first domain

Experience and orchestration
Implement intent boundaries and workflow state machine.
Build structured discovery, selection, review, approval, progress, and
completion surfaces.
Add session correlation and restart/resume behavior.
Domain integration
Add task-oriented read models.
Add validate and execute operations using the existing business workflow.
Add idempotency, status, diagnostics, and audit contracts.
Assurance
Build golden-path, exception, adversarial, and access-control evaluations.
Add contract, integration, and end-to-end tests.
Complete threat model, privacy assessment, and accessibility review.
Release and operations
Add AgentBase deployment and promotion configuration.
Create dashboards, alerts, runbooks, rollback, and support ownership.
Run controlled adoption and compare results with the discovery baseline.
Definition of done
An AgentBase workflow is production-ready only when:
The business owner accepts the redesigned workflow.
Every consequential write requires explicit, recorded approval unless a
formally approved policy permits automation.
The domain service, not the model, enforces business rules and authorization.
Agent and existing application paths use the same execution authority.
Writes are idempotent or have a documented reconciliation control.
End-to-end correlation and audit evidence are available.
Evaluation covers happy paths, exceptions, unsafe requests, prompt
injection, access denial, and dependency failures.
Deployment, rollback, support, and incident ownership are tested.
Production outcome measures are compared with the original baseline.
AgentBase inception questions
Resolve these before selecting concrete libraries or deployment topology:
Which discovery and invocation protocols does AgentBase require?
Does it support MCP Streamable HTTP, A2A callbacks, MCP Apps, or another UI
extension contract?
How does it deliver delegated user identity and resource context?
Which callback destinations, iframe origins, and outbound hosts are
permitted?
What durable state, secrets, telemetry, and evaluation services does the
platform provide?
What are its image, release, promotion, rollback, and registration paths?
Which accessibility, localization, retention, and client-isolation controls
are inherited from the platform, and which remain the agent team's duty?
What production support boundary exists between the AgentBase platform team,
the builder team, and the client's system owners?
Source pattern
This pattern is derived from:
Rollover MCP App Communication Architecture
Rollover Agent Execution Architecture
Adaptive Cards HITL PoC (`docs/Rollforward/Adaptive-Card-HITL-POC.md`)
SIT, TDA, and PwC One
SIT Platform API Host
Paths in this guide are relative to
`web/PwC.StateIncomeTax.PlatformAPI/`. That directory still holds the
`CLAUDE.md` the project loads. This copy is here so the onboarding packet
can be read in one folder.
What This Is
A new API surface for SIT — built for agents, not for the UI. Same repo, same services, separate solution. Wraps existing SIT domain logic with agent-grade patterns: contract-first APIs, machine-parseable errors, Tax Memory, idempotency.
Architecture
Same repo, separate solution (`PwC.StateIncomeTax.PlatformAPI.sln`)
Vertical slices — one file per operation under `Features/`
Calls existing services via `<ProjectReference>` (Core, Calculator, SharedServices, DataAccess)
No code duplication — bug fixes in the service layer flow to both UI and agent endpoints
Deploys independently as its own container
Build & Run
```bash
dotnet restore web/PwC.StateIncomeTax.PlatformAPI.sln
dotnet build web/PwC.StateIncomeTax.PlatformAPI.sln
dotnet test web/PwC.StateIncomeTax.PlatformAPI.sln --no-build
dotnet run --project web/PwC.StateIncomeTax.PlatformAPI/PwC.StateIncomeTax.PlatformAPI.csproj
```
Local URLs (from `Properties/launchSettings.json`):
HTTPS: `https://localhost:55234`
HTTP: `http://localhost:55235`
Health check (anonymous):
```bash
curl.exe -k https://localhost:55234/health
{"status":"healthy","service":"SIT.PlatformAPI"}
```
Prerequisites
SQL Server at `localhost` with the `StateIncomeTax` database (connection strings in `appsettings.json`)
Azurite (optional) for blob storage if exercising calculator blob features locally
Configuration
`appsettings.json` provides local defaults aligned with the main Web app:


Key
Purpose
`ConnectionStrings:SdkEntities`
Core/calculator/workpapers EF contexts (required by `AddPlatformAPIServices`)
`ConnectionStrings:DefaultConnection`
Platform API `TaxMemory` table (`PlatformAPIDbContext`)
`ConnectionStrings:StorageAccount`
Azurite blob storage for calculator blobs
`Caching:Settings`
In-memory cache (Redis/SQL Server cache disabled for local dev)
`OitApiClient`
Stub OIT config for local startup
`CoreApi`
Base URL of the SIT Core API used by `execute-rollforward` submissions
Override connection strings via user secrets as needed.
Deployed configuration
Platform API is built and deployed by the main StateIncomeTax pipeline (`pipeline/main.yml`, Azure DevOps definition 3266). The application pipeline deploys the compiled artifact only.
Azure.Infrastructure owns the Platform API App Services, managed identities, application settings, connection strings, and Key Vault references for every environment. Update configuration there rather than copying settings from the legacy Web App or changing settings manually after deployment.
The `platformApiWebAppNames` map in `pipeline/deploy-migration.yml` identifies the infrastructure-owned deployment target for each environment, because these names do not follow the naming convention the other apps derive. An environment mapped to an empty name gets no Platform API deployment job at all.


Environment
App Service
DEV
`USTP-N-SITAX-APP-D002`
QA
`USTP-N-SITAX-APP-Q002`
UAT
`USTP-N-SITAX-APP-U002`
STG
`USTP-P-SITAX-APP-S002`
PROD
`USTP-P-SITAX-APP-P002`
Pipeline 3266 (`pipeline/main.yml`) zip-deploys all five. Golden Stack (`pipeline/main-golden-stack.yml`) zip-deploys DEV/QA/UAT only.


Key
Required
Purpose
`ConnectionStrings:SdkEntities`
Yes
Core/calculator/workpapers EF contexts
`ConnectionStrings:DefaultConnection`
Yes
Platform API `TaxMemory` (`PlatformAPIDbContext`)
`ConnectionStrings:StorageAccount`
Yes (if blob features used)
Calculator blob storage
`Entra:MsalAuthority`
Yes (for protected routes)
Entra token authority / issuer discovery
`Entra:MsalTokenValidIssuer`
Yes (for protected routes)
Expected token issuer
`Entra:MsalTokenValidAudiences:`
Yes (for protected routes)
Allowed API audience(s), e.g. SIT API app id
`CalculatorFunctionsApiClient:BaseUrl`
Yes
Calculator Functions base URL
`TaxAdjustmentsApiClient:BaseUrl`
Yes (for rollover discovery)
Tax Adjustments API base URL; required when `ISaltApi` is resolved for TA project listing on discovery
`CoreApi:BaseUrl`
Yes (for `execute-rollforward`)
Absolute SIT Core API URL the submission is delegated to; defaults to `http://localhost` when unset
`CalculatorApi:BaseUrl`
Yes (for `executeSta`)
Absolute SIT Calculator API URL the State Tax Addback submission is delegated to. The Calculator API is hosted by the main SIT Web app, so this is that app's origin. Must be an absolute `http` or `https` URL; anything else throws when the typed client is first constructed, on the first submission rather than at startup
`Spa:BaseUrl`
Yes (for `getStaResults`)
Origin of the SIT SPA, used to build the results deep link handed back to the user. When unset the link is omitted and the remaining status fields are still returned
`LauchDarklyClient:LdClient`
Yes (for feature flags)
LaunchDarkly server SDK key; same misspelled section as Web. `AppConfigurationSections.GetLaunchDarklyClientSection` also accepts `LaunchDarklyClient` when that section is present
`OitApiClient:`
As needed
OIT / TaxHub client settings
`Caching:Settings:`
As needed
Redis/SQL distributed cache (local defaults disable both)
`APPLICATIONINSIGHTS_CONNECTION_STRING` or `ApplicationInsights:ConnectionString`
Recommended
App Insights telemetry (if enabled for the host)
Idempotency uses `DistributedIdempotencyStore`, which keeps stored responses for 24 hours in the `IDistributedCache` selected by `Caching:Settings` and takes its execution lease from `IDistributedLockService`. Replay protection is only as durable as that cache: with Redis and SQL Server caching disabled the cache is in-process, so it does not survive restart or scale-out. Enable a distributed cache for any environment that runs more than one instance.
Post-deploy smoke check (anonymous): `GET /health` should return `{"status":"healthy","service":"SIT.PlatformAPI"}`.
Service Bootstrap
`Program.cs` holds configuration, the middleware pipeline, and endpoint mapping only. Every service registration lives in `AddPlatformAPIHostServices()` in `Infrastructure/PlatformAPIHostRegistration.cs`, which is the host's composition root.
That composition root calls `AddPlatformAPIServices()` in `Infrastructure/PlatformAPIServiceBootstrap.cs` — not `AddCoreServices()` alone.
Bootstrap (real types) wires the same SIT stack the main Web app uses, plus host-specific SQL config:
Distributed cache, core/calculator/workpapers/custom-expression DB contexts and repositories
`AddCoreServices`, `AddCacheServices`, `AddSharedServices`, `AddOitServices`
`PlatformAPIConfigurationService` + `ConfigSettingContext` (SDK config reads; writes are not supported)
Platform API–specific services (Tax Memory, idempotency, error handling, feature handlers, auth, rate limiting) are registered directly in `AddPlatformAPIHostServices()`.
EdgeDependencies (required stubs, not dead code) in `Infrastructure/EdgeDependencies/` stand in for Web-only systems so Development `ValidateOnBuild` can construct the shared graph. Do not delete them without also unregistering the Core/Workpapers services that consume them:


Stand-in
Replaces
Why it stays
`LocalJobNotifier`
SignalR `JobNotifier`
Core `JobNotificationService`; agents poll REST
`LocalSdeApi`
Sightline DE Refit client
Workpapers `FederalDataImportService` is constructed
`LocalSummariesApi`
Sightline comments Refit client
Core `SightlineCommentsService` is constructed
In-memory MassTransit
Azure Service Bus
`IPublishEndpoint` constructors; this host has no consumers
Empty MediatR assembly
Workpapers SignalR notification handlers
`IPublisher` without those handlers
`LocalConfigSettingService`
SDK `ConfigSettingService`
Auth cache TTL, `CalcLockService`, hosted jurisdiction config
`RemoveWorkpapersSignalRNotifier`
—
`RemoveAll<IReviewSignOffNotifier>()` after `AddWorkpapersApiServices`
`ReplaceSdkConfigSettingService`
—
`Replace` after `AddSharedServices` so last-wins cannot invert
`AddPlatformAPIEdgeDependencies()` runs before Core/Workpapers. `RemoveWorkpapersSignalRNotifier()` runs immediately after `AddWorkpapersApiServices`. `ReplaceSdkConfigSettingService()` runs after `AddSharedServices` so the local stub cannot be overwritten by a later last-wins `IConfigSettingService` registration.
Development uses the default service-provider validation so missing registrations and captive scoped dependencies fail during host startup. `PlatformAPIStartupValidationTests` builds the same composition root with `ValidateOnBuild` and `ValidateScopes` enabled, so CI catches those failures before a developer hits them on `dotnet run`. Entity endpoints still require SQL Server to be reachable at runtime.
TypeSpec Contracts
```bash
cd web/PwC.StateIncomeTax.PlatformAPI/Contracts
npm install
npm run compile # generates openapi.yaml from .tsp files
npm run verify # fails when the committed openapi.yaml is stale
```
Contracts live in `Contracts/typespec/`. SIT E2E team generates client SDKs from the OpenAPI output.
`tsp-output/@typespec/generated/openapi.yaml` is committed, so it must be regenerated in the same change as any `.tsp` edit. `npm run verify` recompiles into a temp directory and diffs against the committed artifact; the `Verify Platform API Contracts` pipeline job runs it on every pull request.
`endpoints/rollover.tsp` is the single source of truth for the agent rollover surface. Phase 1 publishes the current SIT roll forward — source-project discovery, target-engagement setup, preview, soft-validate, execute, job status, job diagnostics, and Adaptive Card HITL (`scope-card`, `source-card`, `plan-card`, `progress-card`, `completion-card`) — plus the optional Tax Adjustments project the user picks. Source discovery remains keyed to the source engagement; target setup lists unlinked Tax Adjustments projects and existing SIT names for the selected target engagement. Execute requires `targetProject.engagementGuid` and accepts the optional target-scoped `taxAdjustmentsProjectId`. Soft-validate and Adaptive Cards remain in Phase 1; eligibility and finalize are out of scope. Tax Adjustments-sourced setup is out of scope and must not be reintroduced into the compiled contract — no entity or consolidation proposals, no `tax-adjustments-link` or re-sync operations, and no jurisdiction or return-profile apply — so generated MCP clients cannot expose them as tools.
Key Patterns
Vertical Slices (`Features/`)
One file per operation. Each file contains: Request record, Response record, Handler class, endpoint mapping.
```csharp
public static class GetEntities
{
public record Request(int ProjectId);
public record Response(int ProjectId, int Count, List<EntityResponse> Entities);
public class Handler(IReportingUnitService reportingUnitService)
{
public async Task<Response> HandleAsync(Request req, CancellationToken ct) { ... }
}
public static void Map(IEndpointRouteBuilder app) { ... }
}
```
Machine-Parseable Errors
Every error returns `PlatformAPIProblemDetails` — not human-readable messages. Fields: `errorCode`, `retryable`, `actorRequired` ("agent" | "human" | "system"), `missingData`, `nextAction`.
Project-scoped auth (Entra bearer)
Entity routes use `{projectId:int}` plus `.RequireAuthorization()` and `ProjectAccessEndpointFilter`:


Concern
Layer
Result
Malformed `projectId`
Route constraint
404 (routing)
Missing/invalid bearer
Authorization middleware
401 `AUTH_REQUIRED`
Missing or unbindable required query parameter (for example `entityCode`)
Parameter binding
400 `VALIDATION_FAILED` with `field`, `retryable: false`
No project access
Endpoint filter
403 `ACCESS_DENIED`
Binding runs before endpoint filters, so a required query parameter never reaches
`ProjectAccessEndpointFilter` or the handler. `AddPlatformAPIErrorHandling` turns binding failures into
`PlatformAPIProblemDetails` in every environment, not only Development.
403 semantics (matches main SIT Web): For a valid integer `projectId`, 403 `ACCESS_DENIED` means the caller is authenticated but cannot access that project — including when the project does not exist or is not visible to the user. Do not expect 404 `RESOURCE_NOT_FOUND` for unknown projects on these routes; main Web uses the same non-leaking pattern via `CanAccessProjectEntityAuthorizationHandler`.
Use delegated tokens scoped to the SIT API audience (`api://395ac185-ec28-48c7-84fd-1ff318859873/access_as_user`).
Roll forward submission
`POST /api/v1/projects/{projectId}/rollover/execute` submits a roll forward and returns 202 with the
`requestId` (job GUID). The Platform API never runs the roll forward pipeline: the submission is delegated over
HTTP to `POST api/v1/Projects/{id}/rollforward` on the Core API with the caller's bearer token, MassTransit
executes the job, and agents poll the REST job-status operation on the `requestId`. SignalR is SPA-only.
See Rollover-Agent-Execution-Architecture.
Execute authorizes contributor access to the source project and `targetProject.engagementGuid`, rejects
cross-client targets, resolves the target engagement's Core integer id, and forwards both engagement identifiers
on `ProjectRollforwardCommand`. It never defaults a missing target engagement to the source.
The submission is bearer-only: no cookies and no antiforgery token are sent. Core validates antiforgery on
`POST api/v1/Projects/{id}/rollforward` only when the request is cookie-authenticated
(`ValidateAntiforgeryForCookieAuthentication`), so the browser keeps CSRF protection while a token-authenticated
agent does not need one.
502 `DOWNSTREAM_UNAVAILABLE` (`retryable: true`) is returned only when the submission never reached Core —
a DNS, connection, TLS, or proxy failure before any request bytes were sent. No job was enqueued, so the same
`Idempotency-Key` can be retried.
500 `INTERNAL_ERROR` covers Platform API defects and any submission whose outcome Core did not confirm:
an unexpected Core status on the submission POST, a missing `requestId`, an unreadable body, or a timeout or
dropped connection after the submission was sent. Core creates the job before the work that can fail and does
not dedupe on `Idempotency-Key`, so these carry `retryable: false` — the job may already be running, and the
caller polls job status instead of resubmitting.
Core's own `400` maps to 400 `VALIDATION_FAILED`; its `401`, `403`, and `404` map to 403 `ACCESS_DENIED`,
matching how the Platform API already hides unknown projects from unauthorized callers.
Tax Memory
Append-only decision store. Records what decision was made, why, by whom, for which project/year. Agents query prior decisions to avoid re-asking humans.
Idempotency
Pass an `Idempotency-Key` header on write operations. Same key = same result. Agents retry safely.
Adding a New Endpoint
Define the contract first — add models + endpoint interface to `typespec/main.tsp`, run `npm run compile` to generate OpenAPI. SIT E2E team can start building agents against this immediately.
Create a file in `Features/{Domain}/{OperationName}.cs`
Define Request/Response records (must match the TypeSpec contract)
Create a Handler that injects existing services (e.g., `IReportingUnitService`)
Add `Map()` method with route, auth, and produces metadata
Register handler in `PlatformAPIHostRegistration.cs`: `services.AddScoped<YourOperation.Handler>()`
Call `YourOperation.Map(app)` in `Program.cs`
If the new handler injects services beyond what `AddPlatformAPIServices()` already registers, extend `PlatformAPIServiceBootstrap.cs` for real implementations (or add targeted registrations in `PlatformAPIHostRegistration.cs`). Put Web-only stand-ins in `PlatformAPIEdgeDependencies`, not Bootstrap. Do not call `AddCoreServices()` directly.
Project References


Referenced Project
What It Provides
PwC.StateIncomeTax.Core
Domain services (IReportingUnitService, IProjectService, etc.)
PwC.StateIncomeTax.Core.DataAccess
EF repositories, database context
PwC.StateIncomeTax.Calculator.Api
Calc services (IApportionmentService, IAddbackService)
PwC.StateIncomeTax.SharedServices
Shared utilities, models
Rules
Never duplicate existing service logic — always call existing interfaces
Every endpoint must return `PlatformAPIProblemDetails` on error (handled globally by `PlatformAPIExceptionHandler`)
Write operations must support idempotency keys
Record significant decisions in Tax Memory
TypeSpec contract must be updated before or alongside implementation
Entity-scoped Platform and MCP endpoints share the Api.Application response and validation path. Follow the Platform API/MCP entity-scoped conventions in `docs/ai/rules/web.md`: common scopes, plural `jurisdictions`, row-grain `diffKey`, deterministic sorting, status semantics, and batched data access.
Shared A2A and MCP App utilities
The modules live in
`poc/rollover-mcp-app-v5/src/shared`.
They contain agent-neutral infrastructure. They do not import rollforward
cards, routes, models, or user-facing copy.
`a2a-jsonrpc.ts`: asynchronous task and method-error JSON-RPC responses
`callback-policy.ts`: callback URL allowlisting and retry configuration
`http-callback.ts`: reusable JSON callback delivery
`compact-jws.ts`: optional HS256 verification and base64url JSON decoding
`mcp-app-attachment.ts`: PwC One MCP App callback attachment fields
`readiness.ts`: bounded HTTP dependency readiness probes
`redis-json-store.ts`: namespaced Redis JSON records with aliases and TTL
`view/card-thread.ts`: collapsible card history and selected-card focus
`view/choice-menu.ts`: accessible in-frame replacement for native selects
Agent-specific code supplies its own namespace, job model, prompt suggestions,
card kinds, labels, and token strategy.

The information transmitted, including any attachments, is only for the intended recipient and may contain confidential and/or privileged material. Any review, retransmission, dissemination or other use of, or taking of any action in reliance upon, this information by persons or entities other than the intended recipient is prohibited, and all liability arising therefrom is disclaimed. If you received this in error, please contact the sender and delete the material from any computer and destroy any copies.


If the content of this email includes tax advice, the advice is limited to the matters specifically addressed herein and is not intended to address other potential tax consequences or the potential application of tax penalties.


PwC refers to one or more US member firms of the PwC network. Each member firm is a separate legal entity. Please see www.pwc.com/structure for further details.


