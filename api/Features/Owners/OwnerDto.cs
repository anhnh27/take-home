namespace Api.Features.Owners;

public class OwnerDto
{
    public Guid? Id { get; set; }
    public string FullName { get; set; } = string.Empty;
}
