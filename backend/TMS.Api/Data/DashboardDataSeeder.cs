using Microsoft.EntityFrameworkCore;
using TMS.Api.Models;

namespace TMS.Api.Data;

public static class DashboardDataSeeder
{
    public static async Task SeedAsync(
        DashboardDbContext dbContext,
        CancellationToken cancellationToken = default)
    {
        if (await dbContext.Settings.AnyAsync(cancellationToken))
        {
            return;
        }

        var today = DateTime.Today;

        dbContext.Settings.Add(new DashboardSettings
        {
            Name = "Jordan",
            Message = "Here's what's happening with your store today. Keep up the great work!",
            StoreHealth = "Your store is looking healthy",
            MonthlyRevenue = 93_400m,
            MonthlyGrowthPercent = 12.8m,
        });

        dbContext.Metrics.AddRange(
            new DashboardMetric
            {
                Label = "Total earnings",
                Value = 93_438.78m,
                Format = "currency",
                ChangePercent = 12.8m,
                Detail = "vs. last month",
                Icon = "wallet",
                Accent = "primary",
                SortOrder = 0,
            },
            new DashboardMetric
            {
                Label = "Orders",
                Value = 42_339,
                Format = "number",
                ChangePercent = 8.2m,
                Detail = "vs. last month",
                Icon = "shopping-bag",
                Accent = "success",
                SortOrder = 1,
            },
            new DashboardMetric
            {
                Label = "Customers",
                Value = 39_354,
                Format = "number",
                ChangePercent = 5.4m,
                Detail = "vs. last month",
                Icon = "users",
                Accent = "warning",
                SortOrder = 2,
            });

        dbContext.RevenuePeriods.AddRange(
            CreateRevenuePeriod(
                "This year",
                35_723m,
                12.8m,
                "vs. previous period",
                ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
                [28, 38, 34, 41, 39, 47, 42],
                [22, 24, 28, 21, 24, 26, 29]),
            CreateRevenuePeriod(
                "This month",
                9_600m,
                8.4m,
                "vs. previous month",
                ["1", "5", "10", "15", "20", "25", "30"],
                [3, 5, 4, 8, 7, 10, 9],
                [2, 3, 3, 4, 5, 6, 6]),
            CreateRevenuePeriod(
                "Last 30 days",
                31_250m,
                10.2m,
                "vs. previous 30 days",
                ["Nov 9", "Nov 14", "Nov 19", "Nov 24", "Nov 29", "Dec 4", "Dec 8"],
                [24, 31, 28, 36, 34, 43, 40],
                [18, 21, 23, 20, 25, 27, 26]));

        dbContext.SalesSummaries.Add(new SalesSummary
        {
            Total = 9_600m,
            Period = "This month",
        });

        dbContext.SalesChannels.AddRange(
            new SalesChannel
            {
                Name = "Online store",
                Percentage = 45,
                Color = "#556ee6",
                SortOrder = 0,
            },
            new SalesChannel
            {
                Name = "Marketplace",
                Percentage = 30,
                Color = "#50a5f1",
                SortOrder = 1,
            },
            new SalesChannel
            {
                Name = "In-store",
                Percentage = 25,
                Color = "#34c38f",
                SortOrder = 2,
            });

        dbContext.Transactions.AddRange(
            new DashboardTransaction
            {
                OrderId = "#FC2540",
                Customer = "Neal Matthews",
                Date = today,
                Amount = 400m,
                Status = "Paid",
                Method = "Mastercard",
                SortOrder = 0,
            },
            new DashboardTransaction
            {
                OrderId = "#FC2541",
                Customer = "Jamal Burnett",
                Date = today,
                Amount = 380m,
                Status = "Pending",
                Method = "Visa",
                SortOrder = 1,
            },
            new DashboardTransaction
            {
                OrderId = "#FC2542",
                Customer = "Juan Mitchell",
                Date = today.AddDays(-1),
                Amount = 384m,
                Status = "Paid",
                Method = "PayPal",
                SortOrder = 2,
            },
            new DashboardTransaction
            {
                OrderId = "#FC2543",
                Customer = "Barry Dick",
                Date = today.AddDays(-2),
                Amount = 412m,
                Status = "Refunded",
                Method = "Mastercard",
                SortOrder = 3,
            });

        dbContext.Activities.AddRange(
            new DashboardActivity
            {
                Icon = "shopping-bag",
                Accent = "primary",
                Title = "New order received",
                Detail = "Order #FC2544 from Alex Morgan",
                Time = "12 min ago",
                SortOrder = 0,
            },
            new DashboardActivity
            {
                Icon = "users",
                Accent = "success",
                Title = "New customer joined",
                Detail = "Taylor Reed created an account",
                Time = "48 min ago",
                SortOrder = 1,
            },
            new DashboardActivity
            {
                Icon = "star",
                Accent = "warning",
                Title = "New product review",
                Detail = "“Great quality and fast delivery”",
                Time = "2 hours ago",
                SortOrder = 2,
            });

        await dbContext.SaveChangesAsync(cancellationToken);
    }

    private static RevenuePeriod CreateRevenuePeriod(
        string period,
        decimal total,
        decimal changePercent,
        string comparison,
        string[] labels,
        int[] revenue,
        int[] expenses)
    {
        var item = new RevenuePeriod
        {
            Period = period,
            Total = total,
            ChangePercent = changePercent,
            Comparison = comparison,
        };

        for (var index = 0; index < labels.Length; index++)
        {
            item.Points.Add(new RevenuePoint
            {
                Period = period,
                Label = labels[index],
                Revenue = revenue[index],
                Expenses = expenses[index],
                SortOrder = index,
            });
        }

        return item;
    }
}
