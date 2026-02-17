using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Api.InfraStructure;

namespace Api.Features.Owners;

[ApiController]
[Route("api/[controller]")]
public class OwnersController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public OwnersController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<OwnerDto>>> GetOwners()
    {
        return await _context.Owners
            .Select(o => new OwnerDto
            {
                Id = o.Id,
                FullName = o.FullName
            })
            .ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<OwnerDto>> GetOwner(Guid id)
    {
        var owner = await _context.Owners
            .Include(o => o.Books)
            .FirstOrDefaultAsync(o => o.Id == id);

        if (owner == null)
        {
            return NotFound();
        }

        return new OwnerDto
        {
            Id = owner.Id,
            FullName = owner.FullName
        };
    }

    [HttpPost]
    public async Task<ActionResult<OwnerDto>> PostOwner(OwnerDto owner)
    {
        var ownerEntity = new OwnerEntity
        {
            FullName = owner.FullName
        };

        _context.Owners.Add(ownerEntity);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetOwner), new { id = ownerEntity.Id }, new OwnerDto
        {
            Id = ownerEntity.Id,
            FullName = ownerEntity.FullName
        });
    }
}
