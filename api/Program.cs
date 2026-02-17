using Api.InfraStructure;
using Api.Features.Books;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using System.Threading;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddScoped<IBookService, BookService>();

builder.Services.AddControllers();
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowClient",
        policy =>
        {
            policy.WithOrigins("http://localhost:5173")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddSwaggerGen();

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    var logger = services.GetRequiredService<ILogger<Program>>();
    try
    {
        var context = services.GetRequiredService<ApplicationDbContext>();
        // Retry logic for database migration
        int retryCount = 0;
        int maxRetry = 10;
        while (retryCount < maxRetry)
        {
            try
            {
                logger.LogInformation("Attempting database migration (Attempt {RetryCount}/{MaxRetry})...", retryCount + 1, maxRetry);
                context.Database.Migrate();
                logger.LogInformation("Database migration successful.");
                break;
            }
            catch (Exception ex)
            {
                retryCount++;
                logger.LogError(ex, "Migration attempt {RetryCount} failed.", retryCount);
                if (retryCount == maxRetry)
                {
                    logger.LogCritical(ex, "Given up on migration after {MaxRetry} attempts.", maxRetry);
                    throw; // Re-throw to stop application if migration is critical, or just log if not. 
                           // For now, let's allow app to run but logging critical error.
                           // Actually, if migration fails, app might crash later.
                }
                Thread.Sleep(2000); // Wait 2 seconds before retrying
            }
        }
    }
    catch (Exception ex)
    {
         logger.LogCritical(ex, "An error occurred while setting up the database.");
    }
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
else
{
    app.UseHttpsRedirection();
}

app.UseAuthorization();

app.UseCors("AllowClient");

app.MapControllers();

app.Run();
