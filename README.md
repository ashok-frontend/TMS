# React + TypeScript + Webpack

## Local development

Install the dependencies and start the Webpack development server:

```sh
npm install
npm run dev
```

`npm start` is an alias for `npm run dev`. The development server starts with hot module replacement. Webpack bundles React, TypeScript, Sass, and imported assets.

## Production build

```sh
npm run build
```

The optimized static site is written to `dist/`. The build runs the TypeScript project check before bundling.

To serve the production build locally after building:

```sh
npm run preview
```

## Lint

```sh
npm run lint
```

## .NET API backend

The dashboard API uses ASP.NET Core 10, Entity Framework Core, and SQL Server
LocalDB for local development. Ensure the .NET 10 SDK and SQL Server LocalDB
are installed. On a new machine, create the default LocalDB instance once:

```powershell
sqllocaldb create MSSQLLocalDB
```

Run both services from the repository root. The API applies EF Core migrations
and seeds demo dashboard data on startup; the frontend starts once the API is
ready, and Webpack proxies `/api` requests to it. If the API is already running,
the launcher reuses it instead of attempting to bind the API port a second time.

```sh
npm run dev
```

For separate terminals, use `npm run dev:api` and `npm run dev:frontend`.

The combined dashboard endpoint is `GET /api/dashboard?period=This%20year`.
Supported periods are `This year`, `This month`, and `Last 30 days`. The API
OpenAPI document is available at `/openapi/v1.json` in development.

When changing the EF Core models, run these commands from `backend/TMS.Api` in
PowerShell to create and apply a migration:

```powershell
$env:ASPNETCORE_ENVIRONMENT = 'Development'
dotnet tool restore
dotnet tool run dotnet-ef migrations add AddDashboardChange
dotnet tool run dotnet-ef database update
```

For a non-development environment, configure the
`ConnectionStrings__Dashboard` environment variable with the SQL Server
connection string and deploy migrations before starting the API.




Keep commoncss style code in main.scss and make standard body tag style with box-sizing border-box
Implement dropdown menu smooth transition like skote sidement