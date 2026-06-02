# Ingestion Layer LLD (Option 2: Signature-Based Webhook Validation)

This document describes the low-level design for the ingestion (injection) layer with direct reference to the current architecture draft and the backend webhook flow using Jira `X-Hub-Signature` validation.

## 1. Scope and intent

- Trigger model: scheduled + event-driven
- Tenant model: single tenant (current)
- Security model for webhook ingress: signature verification (`X-Hub-Signature` with HMAC SHA256)
- Orchestration model: Temporal start/signal with stable workflow IDs

---

## 2. Injection Layer LLD (Webhook-Centric)

```mermaid
flowchart TD
  A[Jira / GitHub / ServiceNow Event] --> B[Ingress Endpoint: /webhook/<source>]
  B --> C[Read Raw Body + Headers]
  C --> D[Signature Validator]
  D -->|Invalid signature| E[401 Unauthorized + Audit Log]
  D -->|Valid signature| F[Parse JSON Payload]
  F --> G[Event Normalizer]
  G --> H[Build Canonical Event Envelope]
  H --> I[Dedup / Debounce Check]
  I -->|Duplicate| J[200 Ignored Duplicate]
  I -->|New Event| K[Temporal Start or Signal Decision]

  K -->|Workflow exists for scope| L[Signal Existing Workflow]
  K -->|No workflow exists| M[Start Workflow with Stable ID]

  L --> N[Ingestion Child Workflow]
  M --> N
  N --> O[Fetch/Enrich via MCP connectors if needed]
  O --> P[Normalize Entities: Ticket/PR/Incident/Person/Team/Deployment]
  P --> Q[Upsert Context Graph]
  P --> R[Append Event/Audit Store]
  Q --> S[Trigger Correlation (debounced)]
  R --> S
  S --> T[Optional RLM Analysis Trigger]
  T --> U[Governance Gate if write action]
  U --> V[Approved Tool Actions / Dashboard Update]
```

---

## 3. Backend Webhook LLD (FastAPI)

```mermaid
sequenceDiagram
  participant Jira as Jira System Webhook
  participant API as FastAPI /webhook/jira
  participant Sig as HMAC SHA256 Validator
  participant Temp as Temporal
  participant Store as Graph + Audit Store

  Jira->>API: POST /webhook/jira (JSON + X-Hub-Signature)
  API->>API: read raw body bytes
  API->>Sig: validate(raw_body, X-Hub-Signature, WEBHOOK_SECRET)
  alt Signature invalid
    Sig-->>API: fail
    API-->>Jira: 401 Unauthorized
  else Signature valid
    Sig-->>API: pass
    API->>API: parse payload + extract event fields
    API->>Temp: start_or_signal_workflow(stable_workflow_id)
    Temp->>Store: persist ingest marker + raw event log
    Temp->>Store: forward raw event to context layer
    API-->>Jira: 200 OK
  end
```

---

## 4. Event envelope (raw internal contract)

After source-specific parsing, preserve the raw event in one consistent envelope:

- `event_id`: source delivery id or deterministic payload hash
- `source`: `jira | github | servicenow`
- `event_type`: e.g. `issue_created`, `issue_updated`, `comment_created`
- `occurred_at`: source event timestamp
- `resource_key`: e.g. `SCRUM-16`, `owner/repo#123`
- `raw_payload_ref`: pointer/id to stored raw payload for audit
- `signature_verified`: boolean
- `trace_id`: correlation id from headers if available

---

## 5. Workflow routing and id strategy (single tenant)

Use stable IDs so webhook bursts signal an existing workflow instead of spawning duplicates.

- Jira issue scoped codeact thread: `engops-codeact-jira-{issue_key}`
- Jira resource ingest thread: `engops-ingest-res-jira-{issue_key}`
- Correlation bucket: `engops-correlate-{anchors_hash}-{YYYYMMDDTHH}`

Routing algorithm:

1. Resolve `resource_key` from the raw event.
2. Compute workflow id from pattern.
3. If workflow running, signal it.
4. If not running, start it with same stable id.

---

## 6. Dedup and debounce behavior

- Dedup key suggestion: `(source, event_id)`
- Fallback dedup key if source id missing: hash of `(source, event_type, resource_key, occurred_at)`
- Debounce window for high-frequency update noise: short TTL cache bucket by `resource_key`

Outcomes:

- duplicate -> record minimal audit + return `200 ignored`
- new event -> continue full ingestion path

---

## 7. Security model for webhook ingress

For Jira System Webhook (Option 2):

1. Read raw request body bytes.
2. Read `X-Hub-Signature` header (`sha256=<hex>`).
3. Compute `hmac_sha256(raw_body, WEBHOOK_SECRET)`.
4. Compare using constant-time compare.
5. Reject with `401` on any mismatch or malformed signature.

Notes:

- This is not a CORS concern; this is server-to-server authentication.
- Secret rotation should be supported operationally (update Jira + backend env together).

---

## 8. Mapping to architecture lanes

- **Ingress**: webhook endpoint + signature validator + parser
- **Temporal orchestration**: start/signal decision + child workflow execution
- **Context graph**: raw event ingestion and later entity linking
- **Event/audit store**: append immutable event trail + decisions
- **Correlation**: debounced downstream pass
- **Governance**: approval gate only for write-capable tool actions

---

## 9. Minimal component split (implementation-friendly)

- `ingress_controller`
  - receive request
  - call signature validator
  - parse + hand off raw event to Temporal

- `signature_validator`
  - source-specific verification (`X-Hub-Signature` for Jira)

- `event_capture`
  - package the raw payload and metadata for Temporal
  - keep the event shape consistent for the context layer

- `ingestion_dispatcher`
  - dedup/debounce
  - start-or-signal Temporal workflow

- `ingestion_workflow`
  - optional enrichment
  - graph upsert
  - event/audit append
  - downstream correlation trigger

---

## 10. Success criteria

A webhook event is considered successfully ingested when:

1. signature verification passed,
2. raw event envelope created,
3. dedup/debounce decision recorded,
4. workflow started/signaled,
5. ingest audit event persisted.

---

## 11. Current backend webhook alignment

Current FastAPI webhook behavior already aligns with Option 2 ingress security:

- validates Jira `X-Hub-Signature` using `WEBHOOK_SECRET`
- parses payload and extracts issue fields
- returns `200` on valid signed requests
- returns `401` on invalid/missing signatures

Next integration step is wiring the webhook path from raw-event handling to the context layer using Temporal start/signal dispatch and the stable id patterns above.

---

## 12. Capstone backend summary (current state)

### What has been implemented

- FastAPI backend scaffold with health and Jira integration routes:
  - `GET /` (health)
  - `GET /test-jira` (credentials and Jira connectivity check)
  - `GET /scrum-data` (board, sprint, sprint issues, backlog ingestion response)
- Environment-driven configuration using `.env` and `load_dotenv()`:
  - `JIRA_EMAIL`
  - `JIRA_API_TOKEN`
  - `JIRA_BASE_URL`
  - `WEBHOOK_SECRET`
- Shared Jira API helper with timeout and structured error handling.
- Webhook endpoint added:
  - `POST /webhook/jira`
- Webhook security migrated to Option 2 (Jira System Webhook compatible):
  - validates `X-Hub-Signature` with HMAC SHA256 against raw body and `WEBHOOK_SECRET`
  - returns `401` for missing/invalid signature
  - returns `200` for valid signed requests
- Supported webhook event handling (current filter):
  - `jira:issue_created`
  - `jira:issue_updated`
  - `comment_created`
- Issue detail extraction and structured console logging for key fields:
  - event type, issue key, summary, status, assignee, priority, reporter, updated timestamp
- Pydantic response models created for webhook response contracts.

### What has been achieved

- Verified end-to-end reachability from Jira to local backend through ngrok.
- Verified backend authentication behavior:
  - unauthorized requests correctly blocked (`401`)
  - correctly signed requests accepted (`200`)
- Resolved the earlier header mismatch issue by aligning with Jira native signature flow.
- Established a secure ingestion entry point ready for Temporal dispatch into the context layer.
- Backend is now prepared for next phase:
  - convert webhook success path from log-only handling to workflow `start/signal`
  - connect raw events to graph/audit ingestion pipeline and later context enrichment.
