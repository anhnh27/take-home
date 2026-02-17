namespace Api.Features.Books;

public class BookDto
{
    public Guid? Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public Guid OwnerId { get; set; }
    public string OwnerName { get; set; } = string.Empty;
    public bool IsAvailable { get; set; }
}
