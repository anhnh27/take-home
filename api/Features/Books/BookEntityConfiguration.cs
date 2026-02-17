using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore;
using Api.Shared.Models;

namespace Api.Features.Books;

public class BookEntityConfiguration : IEntityTypeConfiguration<BookEntity>
{
    public void Configure(EntityTypeBuilder<BookEntity> builder)
    {
        builder.ToTable("Books");
        builder.HasKey(p => p.Id);

        builder.Property(p => p.Title).IsRequired().HasMaxLength(50);

        builder.HasOne(p => p.Owner)
               .WithMany(o => o.Books)
               .HasForeignKey(o => o.OwnerId)
               .OnDelete(DeleteBehavior.Cascade);
    }
}
