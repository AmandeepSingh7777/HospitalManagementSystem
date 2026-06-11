using AutoMapper;

using HospitalManagement.API.DTOs.Doctor;
using HospitalManagement.API.DTOs.Patient;
using HospitalManagement.API.DTOs.Appointment;

using HospitalManagement.API.Models;

namespace HospitalManagement.API.Mappings;

public class MappingProfile
    : Profile
{
    public MappingProfile()
    {
        // DOCTOR

        CreateMap<
            CreateDoctorDto,
            Doctor
        >();

        CreateMap<
            UpdateDoctorDto,
            Doctor
        >();

        // PATIENT

        CreateMap<
            CreatePatientDto,
            Patient
        >();

        CreateMap<
            UpdatePatientDto,
            Patient
        >();

        // APPOINTMENT

        CreateMap<
            CreateAppointmentDto,
            Appointment
        >();

        CreateMap<
            UpdateAppointmentDto,
            Appointment
        >();
    }
}