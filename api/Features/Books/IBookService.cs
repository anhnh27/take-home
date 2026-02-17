using Api.Shared.Models;

namespace Api.Features.Books;

public interface IBookService
{
    Task<PagedResult<BookDto>> GetBooks(BookSearchQuery query);
    Task<BookDto?> GetBook(Guid id);
    Task<BookDto> CreateBook(CreateBookDto book);
    Task<bool> UpdateBook(UpdateBookDto book);
    Task<bool> DeleteBook(Guid id);
}
