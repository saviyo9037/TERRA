# Security and privacy

## Current boundaries
- No authentication, database, API, credentials or payment processing.
- The shortlist stores only known fixture IDs in browser storage.
- Viewing form inputs are used locally to demonstrate form validation; they are not transmitted or persisted.
- Property content is fictional and must not be represented as verified listings.
- Package lockfile is included for reproducible installation; dependency auditing and updates remain ongoing maintenance tasks.

## Production requirements
Validate and authorize all server operations; apply request limits, secure session handling, least-privilege storage, server-side input validation, privacy notice and suitable consent/data retention practices. Store secrets only in deployment secret configuration and never in public Git history.

Report potential vulnerabilities privately to the repository owner rather than attaching sensitive data to public issues.
