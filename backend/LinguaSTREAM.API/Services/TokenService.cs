using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using LinguaSTREAM.Core.Entities;
using Microsoft.IdentityModel.Tokens;

namespace LinguaSTREAM.API.Services;

public class TokenService
{
    private readonly IConfiguration _configuration;

    // We inject "IConfiguration" so we can read appsettings.json
    public TokenService(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public string CreateAccessToken(User user)
    {
        // 1. GET THE SECRET
        // We read the secret string we just saved in appsettings.json
        var secretKey = _configuration["JwtSettings:SecretKey"];
        var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey!));
        
        // 2. PREPARE THE SIGNATURE (Algorithm)
        var credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);

        // 3. FILL THE PAYLOAD (Claims)
        // This is the data hidden inside the token.
        var claims = new List<Claim>
        {
            new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()), // Subject (Who is this?)
            new Claim(JwtRegisteredClaimNames.Email, user.Email),       // Email
            new Claim(JwtRegisteredClaimNames.GivenName, user.Username) // Username
        };

        // 4. SET EXPIRATION
        var expiration = DateTime.UtcNow.AddMinutes(60);

        // 5. CREATE THE TOKEN OBJECT
        var token = new JwtSecurityToken(
            issuer: _configuration["JwtSettings:Issuer"],
            audience: _configuration["JwtSettings:Audience"],
            claims: claims,
            expires: expiration,
            signingCredentials: credentials);

        // 6. WRITE IT AS A STRING
        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    public string CreateRefreshToken()
    {
        // Refresh tokens are simpler: just a random secure string.
        // We will implement the database logic for this later.
        return Convert.ToBase64String(Guid.NewGuid().ToByteArray());
    }
}