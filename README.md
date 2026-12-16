# InvoicePro

InvoicePro prototypes a small-business invoicing workflow with a React dashboard, an ASP.NET Core invoice calculator, and a standalone browser demo.

It brings client records, invoice drafting, and tax and discount calculations into one workflow for businesses that track them manually.

## Features

- The React dashboard shows example revenue, invoice statuses, and customer totals using sample data.
- The API exposes a health check, sample dashboard and invoice-list endpoints, a registration request stub, and an endpoint that calculates draft invoice totals.
- The C# calculator handles line and invoice discounts and tax-inclusive and tax-exclusive pricing. xUnit tests cover the calculation rules.
- The standalone Ledgerline demo creates and edits clients and invoices, tracks invoice statuses, prints invoices through the browser, and imports and exports JSON backups. It stores data in the browser.

## Tech stack and layout

| Path | Stack and role |
| --- | --- |
| `frontend/` | React, TypeScript, and Vite dashboard with sample data |
| `backend/src/InvoicePro.Api/` | ASP.NET Core on .NET 8, with Swagger in Development |
| `backend/src/InvoicePro.Application/` and `backend/src/InvoicePro.Domain/` | C# invoice calculator and invoice models |
| `backend/src/InvoicePro.Infrastructure/` | Entity Framework Core and SQL Server context |
| `backend/tests/InvoicePro.UnitTests/` | xUnit tests for invoice calculation |
| `index.html` | Standalone Ledgerline prototype with embedded CSS and JavaScript |
| `docker-compose.yml` | SQL Server 2022, API, and frontend services |

The dashboard uses local sample data. Invoice persistence, authentication, and tenant isolation are future work. The SQL Server context provides a starting point for future migrations.

## Local setup

Run the following from the repository root. The complete stack requires Docker with Compose v2. Copy the environment file, then replace the placeholder `MSSQL_SA_PASSWORD` in `.env` with a strong local password.

```sh
cp .env.example .env
docker compose up --build
```

The frontend is at `http://localhost:5173`. The API is at `http://localhost:8080`, with `/healthz` and Development Swagger at `/swagger`. To stop the services, run `docker compose down`.

For native development, use Node.js 24 with npm and a .NET 8 SDK matching [backend/global.json](backend/global.json). Start SQL Server with `docker compose up -d db`. Open a terminal at the repository root for each process.

```bash
read -rsp 'Local SQL Server password: ' invoicepro_sql_password
printf '\n'
export ConnectionStrings__Default="Server=localhost,1433;Database=InvoicePro;User Id=sa;Password=${invoicepro_sql_password};TrustServerCertificate=True"
export ASPNETCORE_ENVIRONMENT=Development
cd backend
dotnet run --project src/InvoicePro.Api/InvoicePro.Api.csproj -- --urls http://localhost:8080
```

```sh
cd frontend
npm ci
npm run dev
```

Open `index.html` from the repository root in a browser to try the standalone prototype without starting the API or database.

## Checks

Run these commands from the repository root.

```sh
(cd backend && dotnet test tests/InvoicePro.UnitTests/InvoicePro.UnitTests.csproj)
(cd frontend && npm ci && npm run lint && npm run build)
```

## Interactive showcase

The [3D project showcase](https://inoforge.github.io/INVOICEPRO-SMART-INVOICE-SAAS/) is published when GitHub Pages is enabled. To preview it locally with Python 3, run `python3 -m http.server 8000 --directory docs` from the repository root and open `http://localhost:8000/`.

## Screenshots / Demo

- Screenshot — TODO
- Hosted demo — TODO

See [LICENSE](LICENSE).
