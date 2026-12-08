using Microsoft.EntityFrameworkCore;
using TMS.Api.Data;
using TMS.Api.Models;

namespace TMS.Api.Endpoints;

public static class DashboardEndpoints
{
    private static readonly string[] SupportedPeriods =
    [
        "This year",
        "This month",
        "Last 30 days",
    ];

    public static IEndpointRouteBuilder MapDashboardEndpoints(
        this IEndpointRouteBuilder endpoints)
    {
        endpoints.MapGet("/api/dashboard", GetDashboard)
            .WithName("GetDashboard")
            .WithTags("Dashboard");

        return endpoints;
    }

    private static async Task<IResult> GetDashboard(
        string? period,
        DashboardDbContext dbContext,
        CancellationToken cancellationToken)
    {
        var requestedPeriod = string.IsNullOrWhiteSpace(period)
            ? SupportedPeriods[0]
            : SupportedPeriods.FirstOrDefault(
                item => item.Equals(period.Trim(), StringComparison.OrdinalIgnoreCase));

        if (requestedPeriod is null)
        {
            return Results.ValidationProblem(new Dictionary<string, string[]>
            {
                ["period"] =
                [
                    $"Choose one of: {string.Join(", ", SupportedPeriods)}.",
                ],
            });
        }

        var settings = await dbContext.Settings
            .AsNoTracking()
            .SingleOrDefaultAsync(cancellationToken);

        var revenuePeriod = await dbContext.RevenuePeriods
            .AsNoTracking()
            .Include(item => item.Points)
            .SingleOrDefaultAsync(
                item => item.Period == requestedPeriod,
                cancellationToken);

        var salesSummary = await dbContext.SalesSummaries
            .AsNoTracking()
            .SingleOrDefaultAsync(cancellationToken);

        if (settings is null || revenuePeriod is null || salesSummary is null)
        {
            return Results.Problem(
                "Dashboard data has not been initialized.",
                statusCode: StatusCodes.Status503ServiceUnavailable);
        }

        var metrics = await dbContext.Metrics
            .AsNoTracking()
            .OrderBy(item => item.SortOrder)
            .Select(item => new MetricResponse(
                item.Label,
                item.Value,
                item.Format,
                item.ChangePercent,
                item.Detail,
                item.Icon,
                item.Accent))
            .ToListAsync(cancellationToken);

        var points = revenuePeriod.Points
            .OrderBy(item => item.SortOrder)
            .ToArray();

        var salesChannels = await dbContext.SalesChannels
            .AsNoTracking()
            .OrderBy(item => item.SortOrder)
            .Select(item => new SalesChannelResponse(
                item.Name,
                item.Percentage,
                item.Color))
            .ToListAsync(cancellationToken);

        var transactions = await dbContext.Transactions
            .AsNoTracking()
            .OrderBy(item => item.SortOrder)
            .Select(item => new TransactionResponse(
                item.OrderId,
                item.Customer,
                item.Date,
                item.Amount,
                item.Status,
                item.Method))
            .ToListAsync(cancellationToken);

        var activities = await dbContext.Activities
            .AsNoTracking()
            .OrderBy(item => item.SortOrder)
            .Select(item => new ActivityResponse(
                item.Icon,
                item.Accent,
                item.Title,
                item.Detail,
                item.Time))
            .ToListAsync(cancellationToken);

        var response = new DashboardResponse(
            new WelcomeResponse(
                settings.Name,
                settings.Message,
                settings.StoreHealth,
                settings.MonthlyRevenue,
                settings.MonthlyGrowthPercent),
            metrics,
            new RevenueResponse(
                revenuePeriod.Period,
                revenuePeriod.Total,
                revenuePeriod.ChangePercent,
                revenuePeriod.Comparison,
                points.Select(item => item.Label).ToArray(),
                points.Select(item => item.Revenue).ToArray(),
                points.Select(item => item.Expenses).ToArray()),
            new SalesResponse(
                salesSummary.Total,
                salesSummary.Period,
                salesChannels),
            transactions,
            activities);

        return Results.Ok(response);
    }
}
