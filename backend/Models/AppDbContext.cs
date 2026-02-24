using Microsoft.EntityFrameworkCore;

namespace ObjectStorageApi.Models;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    // This DbSet represents the 'objects' table in the database
    public DbSet<ObjectItem> Objects { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Optional: Configure the table name and index
        modelBuilder.Entity<ObjectItem>()
            .ToTable("objects")
            .HasIndex(o => o.Category)
            .HasDatabaseName("idx_objects_category");
    }
}