using Microsoft.EntityFrameworkCore;
using Api.InfraStructure;
using Api.Shared.Extensions;
using Api.Shared.Models;
using Microsoft.Extensions.Logging;

namespace Api.Features.Books;

public class BookService : IBookService
{
    private readonly ApplicationDbContext _context;
    private readonly ILogger<BookService> _logger;

    public BookService(ApplicationDbContext context, ILogger<BookService> logger)
    {
        _context = context;
        _logger = logger;
    }

    public async Task<PagedResult<BookDto>> GetBooks(BookSearchQuery query)
    {
        try
        {
            _logger.LogInformation("Getting books with query: {@Query}", query);
            return await _context.Books
                .WhereIf(!string.IsNullOrEmpty(query.Title), b => b.Title.ToLower().Contains(query.Title!.ToLower()))
                .Include(b => b.Owner)
                .AsNoTracking()
                .Select(b => new BookDto
                {
                    Id = b.Id,
                    Title = b.Title,
                    OwnerId = b.OwnerId,
                    OwnerName = b.Owner!.FullName,
                    IsAvailable = b.IsAvailable
                })
                .OrderBy(b => b.Title)
                .ToPagedListAsync(query.Page, query.PageSize);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error occurred while getting books with query: {@Query}", query);
            throw;
        }
    }

    public async Task<BookDto?> GetBook(Guid id)
    {
        try
        {
            _logger.LogInformation("Getting book with ID: {Id}", id);
            var book = await _context.Books.Include(b => b.Owner).AsNoTracking().FirstOrDefaultAsync(b => b.Id == id);

            if (book == null)
            {
                _logger.LogWarning("Book with ID: {Id} not found.", id);
                return null;
            }

            return new BookDto
            {
                Id = book.Id,
                Title = book.Title,
                OwnerId = book.OwnerId,
                OwnerName = book.Owner.FullName,
                IsAvailable = book.IsAvailable
            };
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error occurred while getting book with ID: {Id}", id);
            throw;
        }
    }

    public async Task<BookDto> CreateBook(CreateBookDto book)
    {
        try
        {
            _logger.LogInformation("Creating book: {@Book}", book);
            var owner = await _context.Owners
                .AsNoTracking()
                .FirstOrDefaultAsync(o => o.Id == book.OwnerId);

            if (owner == null)
            {
                _logger.LogError("Failed to create book. Owner with ID: {OwnerId} does not exist.", book.OwnerId);
                throw new Exception("Owner does not exist.");
            }

            var bookEntity = new BookEntity
            {
                Title = book.Title,
                OwnerId = owner.Id,
                IsAvailable = book.IsAvailable
            };

            _context.Books.Add(bookEntity);
            await _context.SaveChangesAsync();

            _logger.LogInformation("Book created successfully with ID: {Id}", bookEntity.Id);

            return new BookDto
            {
                Id = bookEntity.Id,
                Title = bookEntity.Title,
                OwnerId = owner.Id,
                OwnerName = owner.FullName,
                IsAvailable = bookEntity.IsAvailable
            };
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error occurred while creating book: {@Book}", book);
            throw;
        }
    }

    public async Task<bool> UpdateBook(UpdateBookDto book)
    {
        try
        {
            _logger.LogInformation("Updating book: {@Book}", book);
            var bookEntity = await _context.Books
                .AsNoTracking()
                .FirstOrDefaultAsync(o => o.Id == book.Id);

            if (bookEntity == null)
            {
                _logger.LogWarning("Failed to update book. Book with ID: {Id} not found.", book.Id);
                return false;
            }

            _context.Books.Update(new BookEntity
            {
                Id = book.Id,
                Title = book.Title,
                OwnerId = book.OwnerId,
                IsAvailable = book.IsAvailable
            });
            await _context.SaveChangesAsync();

            _logger.LogInformation("Book updated successfully with ID: {Id}", book.Id);

            return true;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error occurred while updating book: {@Book}", book);
            throw;
        }
    }

    public async Task<bool> DeleteBook(Guid id)
    {
        try
        {
            _logger.LogInformation("Deleting book with ID: {Id}", id);
            var book = await _context.Books.Include(b => b.Owner).FirstOrDefaultAsync(b => b.Id == id);

            if (book == null)
            {
                _logger.LogWarning("Failed to delete book. Book with ID: {Id} not found.", id);
                return false;
            }

            book.IsDeleted = true;
            await _context.SaveChangesAsync();

            _logger.LogInformation("Book deleted successfully with ID: {Id}", id);

            return true;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error occurred while deleting book with ID: {Id}", id);
            throw;
        }
    }
}
