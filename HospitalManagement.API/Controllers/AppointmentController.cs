using HospitalManagement.API.Data;
using HospitalManagement.API.DTOs.Appointment;
using HospitalManagement.API.Models;

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HospitalManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(
    Roles =
    "Admin,Receptionist"
)]
public class AppointmentController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public AppointmentController(
        ApplicationDbContext context)
    {
        _context = context;
    }

    // GET ALL APPOINTMENTS

    [HttpGet]
    public async Task<IActionResult>
        GetAppointments()
    {
        var appointments =
            await _context.Appointments

            .Include(x => x.Patient)

            .Include(x => x.Doctor)

            .OrderByDescending(x => x.Id)

            .ToListAsync();

        return Ok(appointments);
    }

    // ADD APPOINTMENT

    [HttpPost]
    public async Task<IActionResult>
        AddAppointment(
            CreateAppointmentDto dto)
    {
        var appointment =
            new Appointment
            {
                PatientId = dto.PatientId,

                DoctorId = dto.DoctorId,

                AppointmentDate =
                    dto.AppointmentDate,

                Status = dto.Status,

                Amount = dto.Amount,

                CreatedAt = DateTime.Now
            };

            var doctorExists = await _context.Doctors
            .AnyAsync(d => d.Id == dto.DoctorId);

            if (!doctorExists)
            {
                return BadRequest("Doctor not found");
            }

            var patientExists = await _context.Patients
                .AnyAsync(p => p.Id == dto.PatientId);

            if (!patientExists)
            {
                return BadRequest("Patient not found");
            }

        _context.Appointments.Add(
            appointment
        );

        await _context.SaveChangesAsync();

        var createdAppointment =
    await _context.Appointments

    .Include(x => x.Patient)

    .Include(x => x.Doctor)

    .FirstOrDefaultAsync(x => x.Id == appointment.Id);

return Ok(createdAppointment);

    }

    // UPDATE APPOINTMENT

    [HttpPut("{id}")]
    public async Task<IActionResult>
        UpdateAppointment(
            int id,
            UpdateAppointmentDto dto)
    {
        var appointment =
            await _context.Appointments
            .FirstOrDefaultAsync(
                x => x.Id == id
            );

        if (appointment == null)
        {
            return NotFound(
                "Appointment not found"
            );
        }

        appointment.AppointmentDate =
            dto.AppointmentDate;

        appointment.Status =
            dto.Status;

        appointment.Amount =
            dto.Amount;

        await _context.SaveChangesAsync();

        var updatedAppointment =
    await _context.Appointments

    .Include(x => x.Patient)

    .Include(x => x.Doctor)

    .FirstOrDefaultAsync(x => x.Id == appointment.Id);

        return Ok(updatedAppointment);
    }

    // DELETE APPOINTMENT

    [HttpDelete("{id}")]
    public async Task<IActionResult>
        DeleteAppointment(int id)
    {
        var appointment =
            await _context.Appointments
            .FirstOrDefaultAsync(
                x => x.Id == id
            );

        if (appointment == null)
        {
            return NotFound(
                "Appointment not found"
            );
        }

        _context.Appointments.Remove(
            appointment
        );

        await _context.SaveChangesAsync();

        return Ok(
            "Appointment deleted successfully"
        );
    }
}