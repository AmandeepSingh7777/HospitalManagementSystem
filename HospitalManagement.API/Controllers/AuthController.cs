using BCrypt.Net;
using HospitalManagement.API.Authentication;
using HospitalManagement.API.Data;
using HospitalManagement.API.DTOs;
using HospitalManagement.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HospitalManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly ApplicationDbContext _context;
    private readonly JwtTokenGenerator _jwt;

    public AuthController(ApplicationDbContext context, JwtTokenGenerator jwt)
    {
        _context = context;
        _jwt = jwt;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterDto dto)
    {
        bool exists = await _context.Users.AnyAsync(x => x.Email == dto.Email);

        if (exists)
            return BadRequest("Email already exists");

        var user = new User
        {
            FullName = dto.FullName,
            Email = dto.Email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password),
            Role = dto.Role
        };

        _context.Users.Add(user);

        await _context.SaveChangesAsync();

        return Ok("User registered successfully");
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginDto dto)
    {
        Console.WriteLine("==== LOGIN START ====");

        Console.WriteLine($"INPUT EMAIL: {dto.Email}");
        Console.WriteLine($"INPUT PASSWORD: {dto.Password}");

        var user = await _context.Users
            .FirstOrDefaultAsync(
                x => x.Email == dto.Email
            );

        if (user == null)
        {
            Console.WriteLine("USER NOT FOUND");

            return Unauthorized(
                "Invalid credentials"
            );
        }

        Console.WriteLine($"DB EMAIL: {user.Email}");

        Console.WriteLine($"DB HASH: {user.PasswordHash}");

        bool validPassword =
            BCrypt.Net.BCrypt.Verify(
                dto.Password.Trim(),
                user.PasswordHash
            );

        Console.WriteLine($"PASSWORD VALID: {validPassword}");

        if (!validPassword)
        {
            return Unauthorized(
                "Invalid credentials"
            );
        }

        var token = _jwt.GenerateToken(user);

        return Ok(new
        {
            token,
            role = user.Role
        });
    }
}