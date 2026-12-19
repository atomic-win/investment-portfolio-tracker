# Investment Portfolio Tracker

Each app has its own dependencies and build configuration. Read the relevant
`AGENTS.md` and run commands from that app's directory:

- [Backend](apps/backend/AGENTS.md): `dotnet build` and `dotnet test`.
- [Webapp](apps/webapp/AGENTS.md): `npm ci`, `npm run check`, `npm run build`, and `npm run test`.

For API contract changes, check both apps. Keep the working directories in
`.github/workflows/backend-ci.yml` and `.github/workflows/webapp-ci.yml` aligned with this layout.
