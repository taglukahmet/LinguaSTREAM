using LinguaSTREAM.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// --- 1. CONFIGURATION ---
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(connectionString));

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend",
        policy =>
        {
            policy.WithOrigins("http://localhost:5173") // <--- REPLACE THIS with your actual frontend URL
                  .AllowAnyHeader()
                  .AllowAnyMethod(); // Allows GET, POST, PUT, DELETE, OPTIONS
        });
});

// CRITICAL LINE: This tells .NET to find your AuthController class
builder.Services.AddControllers(); 
// Register the TokenService so we can inject it
builder.Services.AddScoped<LinguaSTREAM.API.Services.TokenService>();

// Optional: Swagger/OpenAPI support
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddOpenApi(); 

var app = builder.Build();

// --- 2. PIPELINE ---
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi(); // Or app.UseSwaggerUI() if using Swashbuckle
}

app.UseCors("AllowFrontend");
// app.UseHttpsRedirection(); // Keep this off for now

app.UseAuthorization();

// CRITICAL LINE: This maps the URLs (like /api/auth) to the code
app.MapControllers(); 

app.Run();