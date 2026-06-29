# api-sandbox-environment-doctor

A zero-dependency CLI that audits API sandbox/test environment documentation.

It checks whether docs make it easy and safe for developers to try your API: base URLs, separate credentials, quickstart calls, fake test data, cleanup, limits, webhooks, payment scenarios, suppressed side effects, isolation, limitations, privacy warnings, go-live checklist, debugging, and SLA expectations.

## Quick start

```bash
npx api-sandbox-environment-doctor docs/sandbox.md
```

## Checks

- sandbox/test base URL
- separate test vs live credentials
- quickstart curl/API call
- test data and fixtures
- reset/cleanup/reseed behavior
- rate limits/quotas
- sandbox webhooks/events
- payment test scenarios
- email/SMS/external side effects
- production and tenant isolation
- limitations and production differences
- PII/secrets warning
- go-live/promotion path
- logs/debugging/request IDs
- SLA/support disclaimer

## CI

```bash
api-sandbox-environment-doctor docs/sandbox.md --min-score 85
```

## License

MIT
