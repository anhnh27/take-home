using Microsoft.EntityFrameworkCore;
using Api.Features.Books;
using Api.Features.Owners;
using Api.Shared.Models;

namespace Api.InfraStructure;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        foreach (var entityType in modelBuilder.Model.GetEntityTypes())
        {
            if (typeof(BaseEntity).IsAssignableFrom(entityType.ClrType))
            {
                var method = typeof(ModelBuilder)
                    .GetMethods()
                    .First(m => m.Name == "ApplyConfiguration" && m.GetParameters().Length == 1)
                    .MakeGenericMethod(entityType.ClrType);

                var configurationInstance = Activator.CreateInstance(
                    typeof(BaseEntityConfiguration<>).MakeGenericType(entityType.ClrType)
                );

                method.Invoke(modelBuilder, new[] { configurationInstance });
            }
        }

        modelBuilder.ApplyConfiguration(new BookEntityConfiguration());
        modelBuilder.ApplyConfiguration(new OwnerEntityConfiguration());

        modelBuilder.Entity<BookEntity>().HasQueryFilter(p => !p.IsDeleted);
        modelBuilder.Entity<OwnerEntity>().HasQueryFilter(p => !p.IsDeleted);

        base.OnModelCreating(modelBuilder);
    }

    public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        var entries = ChangeTracker.Entries<BaseEntity>();

        foreach (var entry in entries)
        {
            if (entry.State == EntityState.Added)
            {
                entry.Entity.CreatedAt = DateTime.UtcNow;
                entry.Entity.UpdatedAt = DateTime.UtcNow;
            }
            else if (entry.State == EntityState.Modified)
            {
                entry.Entity.UpdatedAt = DateTime.UtcNow;
            }
        }

        return base.SaveChangesAsync(cancellationToken);
    }

    public DbSet<BookEntity> Books { get; set; }
    public DbSet<OwnerEntity> Owners { get; set; }
}
