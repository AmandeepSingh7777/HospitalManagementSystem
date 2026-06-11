using HospitalManagement.API.DTOs.Doctor;
using HospitalManagement.API.Interfaces;

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace HospitalManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Admin")]
public class DoctorController
    : ControllerBase
{
    private readonly
        IDoctorService _doctorService;

    public DoctorController(
        IDoctorService doctorService)
    {
        _doctorService =
            doctorService;
    }

    [HttpGet]
    public async Task<IActionResult>
        GetDoctors()
    {
        var doctors =
            await _doctorService
            .GetDoctorsAsync();

        return Ok(doctors);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult>
        GetDoctor(int id)
    {
        var doctor =
            await _doctorService
            .GetDoctorByIdAsync(id);

        if (doctor == null)
            return NotFound(
                "Doctor not found"
            );

        return Ok(doctor);
    }

    [HttpPost]
    public async Task<IActionResult>
        AddDoctor(
            CreateDoctorDto dto)
    {
        var doctor =
            await _doctorService
            .AddDoctorAsync(dto);

        return Ok(doctor);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult>
        UpdateDoctor(
            int id,
            UpdateDoctorDto dto)
    {
        var doctor =
            await _doctorService
            .UpdateDoctorAsync(
                id,
                dto
            );

        if (doctor == null)
            return NotFound(
                "Doctor not found"
            );

        return Ok(doctor);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult>
        DeleteDoctor(int id)
    {
        var result =
            await _doctorService
            .DeleteDoctorAsync(id);

        if (!result)
            return NotFound(
                "Doctor not found"
            );

        return Ok(
            "Doctor deleted successfully"
        );
    }
}