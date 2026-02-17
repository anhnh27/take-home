using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore;
using Api.Shared.Models;

namespace Api.Features.Owners;

public class OwnerEntityConfiguration : IEntityTypeConfiguration<OwnerEntity>
{
    public void Configure(EntityTypeBuilder<OwnerEntity> builder)
    {
        builder.ToTable("Owners");
        builder.HasKey(p => p.Id);

        builder.Property(p => p.FullName).IsRequired().HasMaxLength(50);

        builder.HasMany(p => p.Books)
               .WithOne(o => o.Owner)
               .HasForeignKey(o => o.OwnerId)
               .OnDelete(DeleteBehavior.Cascade);
    }
}
