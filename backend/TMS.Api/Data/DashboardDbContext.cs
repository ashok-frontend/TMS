using Microsoft.EntityFrameworkCore;
using TMS.Api.Models;

namespace TMS.Api.Data;

public sealed class DashboardDbContext(DbContextOptions<DashboardDbContext> options)
    : DbContext(options)
{
    public DbSet<DashboardSettings> Settings => Set<DashboardSettings>();
    public DbSet<DashboardMetric> Metrics => Set<DashboardMetric>();
    public DbSet<RevenuePeriod> RevenuePeriods => Set<RevenuePeriod>();
    public DbSet<RevenuePoint> RevenuePoints => Set<RevenuePoint>();
    public DbSet<SalesSummary> SalesSummaries => Set<SalesSummary>();
    public DbSet<SalesChannel> SalesChannels => Set<SalesChannel>();
    public DbSet<DashboardTransaction> Transactions => Set<DashboardTransaction>();
    public DbSet<DashboardActivity> Activities => Set<DashboardActivity>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<DashboardSettings>(entity =>
        {
            entity.Property(item => item.Name).HasMaxLength(100);
            entity.Property(item => item.Message).HasMaxLength(300);
            entity.Property(item => item.StoreHealth).HasMaxLength(150);
            entity.Property(item => item.MonthlyRevenue).HasPrecision(18, 2);
            entity.Property(item => item.MonthlyGrowthPercent).HasPrecision(5, 2);
        });

        modelBuilder.Entity<DashboardMetric>(entity =>
        {
            entity.Property(item => item.Label).HasMaxLength(100);
            entity.Property(item => item.Value).HasPrecision(18, 2);
            entity.Property(item => item.Format).HasMaxLength(20);
            entity.Property(item => item.ChangePercent).HasPrecision(5, 2);
            entity.Property(item => item.Detail).HasMaxLength(100);
            entity.Property(item => item.Icon).HasMaxLength(40);
            entity.Property(item => item.Accent).HasMaxLength(20);
        });

        modelBuilder.Entity<RevenuePeriod>(entity =>
        {
            entity.HasKey(item => item.Period);
            entity.Property(item => item.Period).HasMaxLength(40);
            entity.Property(item => item.Total).HasPrecision(18, 2);
            entity.Property(item => item.ChangePercent).HasPrecision(5, 2);
            entity.Property(item => item.Comparison).HasMaxLength(100);
            entity.HasMany(item => item.Points)
                .WithOne()
                .HasForeignKey(item => item.Period)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<RevenuePoint>(entity =>
        {
            entity.Property(item => item.Period).HasMaxLength(40);
            entity.Property(item => item.Label).HasMaxLength(30);
            entity.Property(item => item.Revenue).HasPrecision(12, 2);
            entity.Property(item => item.Expenses).HasPrecision(12, 2);
        });

        modelBuilder.Entity<SalesSummary>(entity =>
        {
            entity.Property(item => item.Period).HasMaxLength(40);
            entity.Property(item => item.Total).HasPrecision(18, 2);
        });

        modelBuilder.Entity<SalesChannel>(entity =>
        {
            entity.Property(item => item.Name).HasMaxLength(80);
            entity.Property(item => item.Color).HasMaxLength(7);
        });

        modelBuilder.Entity<DashboardTransaction>(entity =>
        {
            entity.HasKey(item => item.OrderId);
            entity.Property(item => item.OrderId).HasMaxLength(20);
            entity.Property(item => item.Customer).HasMaxLength(120);
            entity.Property(item => item.Amount).HasPrecision(12, 2);
            entity.Property(item => item.Status).HasMaxLength(20);
            entity.Property(item => item.Method).HasMaxLength(40);
        });

        modelBuilder.Entity<DashboardActivity>(entity =>
        {
            entity.Property(item => item.Icon).HasMaxLength(40);
            entity.Property(item => item.Accent).HasMaxLength(20);
            entity.Property(item => item.Title).HasMaxLength(120);
            entity.Property(item => item.Detail).HasMaxLength(240);
            entity.Property(item => item.Time).HasMaxLength(60);
        });
    }
}
