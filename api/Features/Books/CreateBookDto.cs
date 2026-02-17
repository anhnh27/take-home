namespace Api.Features.Books;

public class CreateBookDto
{
    public string Title { get; set; } = string.Empty;
    public Guid OwnerId { get; set; }
    public bool IsAvailable { get; set; } = true;
}
