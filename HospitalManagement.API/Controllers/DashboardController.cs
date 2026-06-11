using HospitalManagement.API.Data;
using HospitalManagement.API.DTOs.Dashboard;

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HospitalManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(
    Roles =
    "Admin,Doctor"
)]
public class DashboardController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public DashboardController(
        ApplicationDbContext context)
    {
        _context = context;
    }

    // DASHBOARD STATS

    [HttpGet("stats")]
    public async Task<IActionResult>
        GetDashboardStats()
    {
        var stats =
            new DashboardStatsDto
            {
                TotalPatients =
                    await _context.Patients
                    .CountAsync(),

                TotalDoctors =
                    await _context.Doctors
                    .CountAsync(),

                TotalAppointments =
                    await _context.Appointments
                    .CountAsync(),

                TotalRevenue =
                    await _context.Appointments
                    .SumAsync(x =>
                        (decimal?)x.Amount
                    ) ?? 0
            };

        return Ok(stats);
    }

    // RECENT APPOINTMENTS

    [HttpGet("recent-appointments")]
    public async Task<IActionResult>
        GetRecentAppointments()
    {
        var appointments =
            await _context.Appointments

            .Include(x => x.Patient)

            .Include(x => x.Doctor)

            .OrderByDescending(x => x.Id)

            .Take(5)

            .ToListAsync();

        return Ok(appointments);
    }

   [HttpGet("monthly-revenue")]
public async Task<IActionResult>
    GetMonthlyRevenue()
{
    var revenueData =
        await _context.Appointments

        .GroupBy(x => new
        {
            x.AppointmentDate.Year,
            x.AppointmentDate.Month
        })

        .Select(g => new
        {
            MonthNumber = g.Key.Month,

            Month =
                System.Globalization.CultureInfo
                .CurrentCulture
                .DateTimeFormat
                .GetMonthName(g.Key.Month),

            Revenue =
                g.Sum(x => x.Amount),

            Appointments =
                g.Count()
        })

        .OrderBy(x => x.MonthNumber)

        .ToListAsync();

    return Ok(revenueData);
}
}