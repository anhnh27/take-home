using Api.Shared.Models;
using Api.Features.Books;

namespace Api.Features.Owners;

public class OwnerEntity : BaseEntity
{
    public string FullName { get; set; } = string.Empty;
    public ICollection<BookEntity> Books { get; set; } = new List<BookEntity>();
}
