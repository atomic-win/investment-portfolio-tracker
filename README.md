# Investment Portfolio Tracker

Run the [.NET 11 API](apps/backend/README.md) and [React webapp](apps/webapp/README.md)
with Docker Compose or as separate local processes.

## Docker Compose

From the repository root, export these variables in your shell or copy
`.env.example` to `.env` and fill in the values:

| Variable | Purpose |
| --- | --- |
| `GOOGLE_CLIENT_ID` | Public Google OAuth web client ID. Authorize `http://localhost:3000` as a JavaScript origin. |
| `API_BASE_URL` | Optional browser-facing API base URL. Defaults to `/api` through Nginx. |
| `JWT_SECRET_KEY` | Private signing key. Use a stable, randomly generated value such as 64 random hex characters. |
| `ALPHA_VANTAGE_API_KEY` | Private Alpha Vantage API key. |
| `DB_PATH` | Absolute host path to an existing writable SQLite file. Quote paths containing spaces. |

For example, set `DB_PATH="/path/to/Side Project Databases/investment-portfolio-tracker.sqlite"`
in `.env` or export it in your shell. For a new database, create an empty file
first and grant the container's `app` user write access. Compose mounts the file
at `/data/portfolio.db`. The API uses `Data Source=/data/portfolio.db;Pooling=true;Cache=Shared`.

```sh
docker compose up --build -d
```

Open http://localhost:3000. Nginx serves the webapp and forwards `/api/` to
the backend on the Compose network. Only the webapp publishes a host port.
Only the database file is mounted. SQLite journal and WAL files are not shared
with the host, so do not open the database from another process while the API
is running or use a database with uncheckpointed WAL data.

To change configuration, update the environment variables and run
`docker compose up -d --no-build`. Compose recreates services whose settings
changed. Reload the browser to pick up a new Google client ID. Only this
public ID and the API path are served in `/config.js`.

Use `docker compose ps` to check health and `docker compose logs -f` to view
logs. `docker compose down` stops the containers and preserves the database.

## Local development

Use the .NET 11 SDK and Node.js 24 with npm. From the repository root, start
the API in one terminal:

```sh
cd apps/backend
dotnet run --project src/InvestmentPortfolioTracker.Api --launch-profile http
```

Set `VITE_GOOGLE_CLIENT_ID` in `apps/webapp/.env.local` for Google sign-in.
Start the webapp in another terminal:

```sh
cd apps/webapp
npm ci
npm run dev
```

Open http://localhost:3000. The webapp defaults to http://localhost:5185/api.
Override `VITE_API_BASE_URL` in `apps/webapp/.env.local` to change it.

## Build and test

| Working directory | Commands |
| --- | --- |
| `apps/backend` | `dotnet build && dotnet test` |
| `apps/webapp` | `npm ci && npm run check && npm run build && npm run test` |

## License

Both apps are source-available for viewing only. See [LICENSE](LICENSE) for details.
