# Testplan & security checklist

## Unit tests
- KML parser: parse valid KML -> JSON config.
- Validatie: ontbrekende Document/Folder -> error.
- Contribution payload validation.

## Integratietests
- Backend <-> PostGIS insert/select.
- GeoServer WFS/WMS responses.

## E2E tests (Playwright/Cypress)
- Project laden.
- Wizard flow doorlopen.
- Teken geometry + submit bijdrage.
- Resultaten op kaart + lijst.

## Security checklist
- [ ] CORS beperken tot bekende origins.
- [ ] WFS-T achter Basic Auth service account.
- [ ] Rate limiting en request size limits.
- [ ] Input sanitization + schema validation.
- [ ] HTTPS overal + secure headers.
- [ ] Logging & retentie instelbaar.
- [ ] GDPR/PII minimalisatie.
