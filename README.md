# Investment Portfolio Tracker

The [.NET 10 API](apps/backend/README.md) and [React webapp](apps/webapp/README.md)
run as separate processes. Use the .NET 10 SDK and Node.js 24 with npm.

## Local development

From the repository root, start the API in one terminal:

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

Open http://localhost:3000. The webapp calls http://localhost:5185/api.

## Build and test

| Working directory | Commands |
| --- | --- |
| `apps/backend` | `dotnet build && dotnet test` |
| `apps/webapp` | `npm ci && npm run check && npm run build && npm run test` |

## License

Both apps are source-available for viewing only. See [LICENSE](LICENSE) for details.
