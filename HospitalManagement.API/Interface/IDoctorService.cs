using HospitalManagement.API.DTOs.Doctor;
using HospitalManagement.API.Models;

namespace HospitalManagement.API.Interfaces;

public interface IDoctorService
{
    Task<IEnumerable<Doctor>>
        GetDoctorsAsync();

    Task<Doctor>
        GetDoctorByIdAsync(int id);

    Task<Doctor>
        AddDoctorAsync(
            CreateDoctorDto dto
        );

    Task<Doctor>
        UpdateDoctorAsync(
            int id,
            UpdateDoctorDto dto
        );

    Task<bool>
        DeleteDoctorAsync(int id);
}