namespace Api.Features.Books;

public class UpdateBookDto
{
    public Guid Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public Guid OwnerId { get; set; }
    public bool IsAvailable { get; set; } = true;
}
