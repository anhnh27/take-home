using Api.Shared;
using Api.Shared.Models;
using Api.Features.Owners;

namespace Api.Features.Books;

public class BookEntity : BaseEntity
{
    public string Title { get; set; } = string.Empty;
    public Guid OwnerId { get; set; }
    public OwnerEntity Owner { get; set; } = null!;
    public bool IsAvailable { get; set; } = true;
}
