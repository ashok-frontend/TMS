namespace TMS.Api.Models;

public sealed class DashboardSettings
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public string StoreHealth { get; set; } = string.Empty;
    public decimal MonthlyRevenue { get; set; }
    public decimal MonthlyGrowthPercent { get; set; }
}

public sealed class DashboardMetric
{
    public int Id { get; set; }
    public string Label { get; set; } = string.Empty;
    public decimal Value { get; set; }
    public string Format { get; set; } = string.Empty;
    public decimal ChangePercent { get; set; }
    public string Detail { get; set; } = string.Empty;
    public string Icon { get; set; } = string.Empty;
    public string Accent { get; set; } = string.Empty;
    public int SortOrder { get; set; }
}

public sealed class RevenuePeriod
{
    public string Period { get; set; } = string.Empty;
    public decimal Total { get; set; }
    public decimal ChangePercent { get; set; }
    public string Comparison { get; set; } = string.Empty;
    public ICollection<RevenuePoint> Points { get; set; } = new List<RevenuePoint>();
}

public sealed class RevenuePoint
{
    public int Id { get; set; }
    public string Period { get; set; } = string.Empty;
    public string Label { get; set; } = string.Empty;
    public decimal Revenue { get; set; }
    public decimal Expenses { get; set; }
    public int SortOrder { get; set; }
}

public sealed class SalesSummary
{
    public int Id { get; set; }
    public decimal Total { get; set; }
    public string Period { get; set; } = string.Empty;
}

public sealed class SalesChannel
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int Percentage { get; set; }
    public string Color { get; set; } = string.Empty;
    public int SortOrder { get; set; }
}

public sealed class DashboardTransaction
{
    public string OrderId { get; set; } = string.Empty;
    public string Customer { get; set; } = string.Empty;
    public DateTime Date { get; set; }
    public decimal Amount { get; set; }
    public string Status { get; set; } = string.Empty;
    public string Method { get; set; } = string.Empty;
    public int SortOrder { get; set; }
}

public sealed class DashboardActivity
{
    public int Id { get; set; }
    public string Icon { get; set; } = string.Empty;
    public string Accent { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Detail { get; set; } = string.Empty;
    public string Time { get; set; } = string.Empty;
    public int SortOrder { get; set; }
}
