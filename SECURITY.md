# Security Policy

LeaveFlow HR handles employee leave records, credentials and sessions, so
security reports are taken seriously.

## Reporting a vulnerability

Please report vulnerabilities privately through GitHub Security Advisories
for this repository ("Security" tab -> "Report a vulnerability") instead of
opening a public issue. Include the affected endpoint or page, steps to
reproduce, and the impact you observed. Do not include real employee data,
passwords or session tokens in a report; use the demo accounts or a local
setup to demonstrate the issue.

## Scope notes

- Demo credentials in the README are for the public demo deployment only and
  must never be reused in a real deployment.
- `DATABASE_URL` and `RATE_LIMIT_SECRET` belong only on the backend host;
  they must never be set on the static frontend deployment (see
  `DEPLOYMENT.md`).
- Reports about the demo data itself (seeded names, balances or requests)
  are not security issues.
