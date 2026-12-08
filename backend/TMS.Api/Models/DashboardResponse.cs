namespace TMS.Api.Models;

public sealed record DashboardResponse(
    WelcomeResponse Welcome,
    IReadOnlyList<MetricResponse> Metrics,
    RevenueResponse Revenue,
    SalesResponse Sales,
    IReadOnlyList<TransactionResponse> Transactions,
    IReadOnlyList<ActivityResponse> Activities);

public sealed record WelcomeResponse(
    string Name,
    string Message,
    string StoreHealth,
    decimal MonthlyRevenue,
    decimal MonthlyGrowthPercent);

public sealed record MetricResponse(
    string Label,
    decimal Value,
    string Format,
    decimal ChangePercent,
    string Detail,
    string Icon,
    string Accent);

public sealed record RevenueResponse(
    string Period,
    decimal Total,
    decimal ChangePercent,
    string Comparison,
    IReadOnlyList<string> Labels,
    IReadOnlyList<decimal> Revenue,
    IReadOnlyList<decimal> Expenses);

public sealed record SalesResponse(
    decimal Total,
    string Period,
    IReadOnlyList<SalesChannelResponse> Channels);

public sealed record SalesChannelResponse(
    string Name,
    int Percentage,
    string Color);

public sealed record TransactionResponse(
    string Id,
    string Customer,
    DateTime Date,
    decimal Amount,
    string Status,
    string Method);

public sealed record ActivityResponse(
    string Icon,
    string Accent,
    string Title,
    string Detail,
    string Time);
