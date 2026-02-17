using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Api.InfraStructure;
using Api.Shared.Extensions;
using Api.Shared.Models;

namespace Api.Features.Books;

[ApiController]
[Route("api/[controller]")]
public class BooksController : ControllerBase
{
    private readonly IBookService _bookService;

    public BooksController(IBookService bookService)
    {
        _bookService = bookService;
    }

    [HttpGet]
    public async Task<ActionResult<PagedResult<BookDto>>> GetBooks([FromQuery] BookSearchQuery query)
    {
        return await _bookService.GetBooks(query);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<BookDto>> GetBook(Guid id)
    {
        var book = await _bookService.GetBook(id);

        if (book == null)
        {
            return NotFound();
        }

        return book;
    }

    [HttpPost]
    public async Task<ActionResult<BookDto>> PostBook(CreateBookDto book)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        try
        {
            var createdBook = await _bookService.CreateBook(book);
            return CreatedAtAction(nameof(GetBook), new { id = createdBook.Id }, createdBook);
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [HttpPut]
    public async Task<ActionResult<bool>> PutBook(UpdateBookDto book)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        var result = await _bookService.UpdateBook(book);

        if (!result)
        {
            return BadRequest("Book does not exist.");
        }

        return true;
    }

    [HttpPatch("{id}")]
    public async Task<ActionResult<bool>> DeleteBook(Guid id)
    {
        var result = await _bookService.DeleteBook(id);

        if (!result)
        {
            return NotFound();
        }

        return true;
    }
}
