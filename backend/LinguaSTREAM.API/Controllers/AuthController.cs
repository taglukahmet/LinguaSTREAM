using LinguaSTREAM.API.DTOs;
using LinguaSTREAM.Core.Entities;
using LinguaSTREAM.API.Services;
using LinguaSTREAM.Infrastructure.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BCrypt.Net; // For hashing

namespace LinguaSTREAM.API.Controllers;

[ApiController]
[Route("api/[controller]")] // This maps to /api/auth
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly TokenService _tokenService;

    // Dependency Injection: We ask for the database, and the framework gives it to us.
    public AuthController(AppDbContext context, TokenService tokenService)
    {
        _context = context;
        _tokenService = tokenService;
    }

    [HttpPost("register")]
    public async Task<ActionResult<User>> Register(RegisterDto request)
    {
        // 1. Validation (The "Pro" way relies on the [Required] attributes in the DTO)
        // If the JSON is invalid, .NET rejects it before it even reaches this line.

        // 2. Check if user exists
        if (await _context.Users.AnyAsync(u => u.Email == request.Email))
        {
            return BadRequest("User already exists.");
        }

        // 3. Hash the password
        string passwordHash = BCrypt.Net.BCrypt.HashPassword(request.Password);

        // 4. Create the Entity
        var user = new User
        {
            Username = request.Username,
            Email = request.Email,
            PasswordHash = passwordHash,
            Lastname = request.Lastname,
            Firstname = request.Firstname
        };

        // 5. Add & Save
        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        // 6. Return success (In a real app, we would return a DTO, not the User entity)
        return StatusCode(201, GenerateResponse(user));
    }

    // --- LOGIN ---
    [HttpPost("login")]
    public async Task<ActionResult<AuthResponseDto>> Login(LoginDto request)
    {
        // 1. Find User
        var user = await _context.Users
            .SingleOrDefaultAsync(u => u.Username == request.Username);

        if (user == null)
        {
            return Unauthorized("Invalid username or password.");
        }

        // 2. Verify Password
        // We compare the plaintext password (request) with the hash (DB)
        bool isPasswordValid = BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash);

        if (!isPasswordValid)
        {
            return Unauthorized("Invalid username or password.");
        }

        // 3. Generate Token & Return
        return Ok(GenerateResponse(user));
    }

    // --- HELPER METHOD (Private) ---
    // This keeps our code clean. Both Login and Register use this.
    private AuthResponseDto GenerateResponse(User user)
    {
        var accessToken = _tokenService.CreateAccessToken(user);
        var refreshToken = _tokenService.CreateRefreshToken();

        return new AuthResponseDto
        {
            Access = accessToken,
            Refresh = refreshToken,
            Firstname = user.Firstname ?? "",
            Lastname = user.Lastname ?? ""
        };
    }
}