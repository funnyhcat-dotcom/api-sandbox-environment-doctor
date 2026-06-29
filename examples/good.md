# Sandbox environment

The sandbox test environment uses base URL `https://sandbox-api.example.com`. Production uses `https://api.example.com`.

Sandbox credentials are separate from production credentials. Test API keys start with `test_`; live keys start with `live_`. Never use a production key in sandbox.

## Quickstart

```bash
curl https://sandbox-api.example.com/v1/customers \
  -H 'Authorization: Bearer test_123'
```

## Test data and cleanup

The sandbox contains fake seeded fixtures such as sample customer `cus_test_123`, dummy invoices, and test payment methods. You can reset, cleanup, purge, and reseed a workspace from the dashboard for a fresh sandbox.

Rate limits are lower than production: 100 requests per minute; exceeding quota returns HTTP 429.

## Webhooks and scenarios

Use the dashboard to simulate test events, replay webhooks, and inspect callback payloads/signatures. Payment testing supports test card scenarios for success, decline, 3DS, and test tokens.

Email, SMS, and external notifications are suppressed and not sent to real users.

## Isolation and limitations

Sandbox data is isolated from production data, live data, other tenants, and workspaces. It may be mocked and simulated; some production features are not supported and behavior differs from production.

Do not use real customer PII, personal data, secrets, tokens, or sensitive values. Use fake test data only.

## Go live, debugging, and support

Before go live, complete the production launch checklist, rotate to live credentials, verify webhook endpoints, and run smoke tests. Sandbox logs, request ID search, trace inspector, and debug dashboard are available for 14 days.

Sandbox support and uptime are best effort; no production SLA applies, and maintenance may occur without notice.
