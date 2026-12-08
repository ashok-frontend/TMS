using Microsoft.EntityFrameworkCore;
using TMS.Api.Data;
using TMS.Api.Endpoints;

var builder = WebApplication.CreateBuilder(args);

var connectionString = builder.Configuration.GetConnectionString("Dashboard")
    ?? throw new InvalidOperationException(
        "The 'Dashboard' connection string is not configured.");

builder.Services.AddDbContext<DashboardDbContext>(options =>
    options.UseSqlServer(connectionString));
builder.Services.AddOpenApi();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.MapGet("/api/health", () => Results.Ok(new { status = "healthy" }));
app.MapDashboardEndpoints();

if (app.Environment.IsDevelopment())
{
    await using var scope = app.Services.CreateAsyncScope();
    var dbContext = scope.ServiceProvider.GetRequiredService<DashboardDbContext>();

    await dbContext.Database.MigrateAsync();
    await DashboardDataSeeder.SeedAsync(dbContext);
}

app.Run();
