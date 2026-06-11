using HospitalManagement.API.Data;
using HospitalManagement.API.DTOs.Patient;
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
public class PatientController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public PatientController(ApplicationDbContext context)
    {
        _context = context;
    }

    // GET ALL PATIENTS

    [HttpGet]
    public async Task<IActionResult> GetPatients()
    {
        var patients = await _context.Patients
            .OrderByDescending(x => x.Id)
            .ToListAsync();

        return Ok(patients);
    }

    // GET PATIENT BY ID

    [HttpGet("{id}")]
    public async Task<IActionResult> GetPatient(int id)
    {
        var patient = await _context.Patients
            .FirstOrDefaultAsync(x => x.Id == id);

        if (patient == null)
            return NotFound("Patient not found");

        return Ok(patient);
    }

    // ADD PATIENT

    [HttpPost]
    public async Task<IActionResult> AddPatient(
        CreatePatientDto dto)
    {
        var patient = new Patient
        {
            FullName = dto.FullName,
            Gender = dto.Gender,
            Age = dto.Age,
            PhoneNumber = dto.PhoneNumber,
            Address = dto.Address,
            CreatedAt = DateTime.Now
        };

        _context.Patients.Add(patient);

        await _context.SaveChangesAsync();

        return Ok(patient);
    }

    // UPDATE PATIENT

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdatePatient(
        int id,
        UpdatePatientDto dto)
    {
        var patient = await _context.Patients
            .FirstOrDefaultAsync(x => x.Id == id);

        if (patient == null)
            return NotFound("Patient not found");

        patient.FullName = dto.FullName;
        patient.Gender = dto.Gender;
        patient.Age = dto.Age;
        patient.PhoneNumber = dto.PhoneNumber;
        patient.Address = dto.Address;

        await _context.SaveChangesAsync();

        return Ok(patient);
    }

    // DELETE PATIENT

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeletePatient(int id)
    {
        var patient = await _context.Patients
            .FirstOrDefaultAsync(x => x.Id == id);

        if (patient == null)
            return NotFound("Patient not found");

        _context.Patients.Remove(patient);

        await _context.SaveChangesAsync();

        return Ok("Patient deleted successfully");
    }
}