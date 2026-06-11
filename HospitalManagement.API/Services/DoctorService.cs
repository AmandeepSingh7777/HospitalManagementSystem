using AutoMapper;

using HospitalManagement.API.DTOs.Doctor;
using HospitalManagement.API.Interfaces;
using HospitalManagement.API.Models;

namespace HospitalManagement.API.Services;

public class DoctorService
    : IDoctorService
{
    private readonly
        IGenericRepository<Doctor>
        _repository;

    private readonly
        IMapper _mapper;

    public DoctorService(
        IGenericRepository<Doctor>
        repository,

        IMapper mapper)
    {
        _repository = repository;

        _mapper = mapper;
    }

    public async Task<IEnumerable<Doctor>>
        GetDoctorsAsync()
    {
        return await
            _repository.GetAllAsync();
    }

    public async Task<Doctor>
        GetDoctorByIdAsync(int id)
    {
        return await
            _repository.GetByIdAsync(id);
    }

    public async Task<Doctor>
        AddDoctorAsync(
            CreateDoctorDto dto)
    {
        var doctor =
            _mapper.Map<Doctor>(dto);

        doctor.CreatedAt =
            DateTime.Now;

        await _repository.AddAsync(
            doctor
        );

        await _repository.SaveAsync();

        return doctor;
    }

    public async Task<Doctor>
        UpdateDoctorAsync(
            int id,
            UpdateDoctorDto dto)
    {
        var doctor =
            await _repository
            .GetByIdAsync(id);

        if (doctor == null)
            return null;

        _mapper.Map(
            dto,
            doctor
        );

        _repository.Update(doctor);

        await _repository.SaveAsync();

        return doctor;
    }

    public async Task<bool>
        DeleteDoctorAsync(int id)
    {
        var doctor =
            await _repository
            .GetByIdAsync(id);

        if (doctor == null)
            return false;

        _repository.Delete(doctor);

        await _repository.SaveAsync();

        return true;
    }
}






// using HospitalManagement.API.DTOs.Doctor;
// using HospitalManagement.API.Interfaces;
// using HospitalManagement.API.Models;
// using AutoMapper;

// namespace HospitalManagement.API.Services;

// public class DoctorService
//     : IDoctorService
// {
//     private readonly
//         IGenericRepository<Doctor>
//         _repository;
//     private readonly IMapper _mapper;

//     public DoctorService(
//         IGenericRepository<Doctor>
//         repository,

//         IMapper mapper)
//     {
//         _repository = repository;

//         _mapper = mapper;
//     }

//     public async Task<IEnumerable<Doctor>>
//         GetDoctorsAsync()
//     {
//         return await
//             _repository.GetAllAsync();
//     }

//     public async Task<Doctor>
//         GetDoctorByIdAsync(int id)
//     {
//         return await
//             _repository.GetByIdAsync(id);
//     }

//     public async Task<Doctor>
//         AddDoctorAsync(
//             CreateDoctorDto dto)
//     {
//         var doctor =
//         _mapper.Map<Doctor>(dto);

//         doctor.CreatedAt =
//             DateTime.Now;
//         // var doctor = new Doctor
//         // {
//         //     FullName = dto.FullName,

//         //     Specialization =
//         //         dto.Specialization,

//         //     ConsultationFee =
//         //         dto.ConsultationFee,

//         //     PhoneNumber =
//         //         dto.PhoneNumber,

//         //     Email = dto.Email,

//         //     CreatedAt = DateTime.Now
//         // };

//         await _repository.AddAsync(
//             doctor
//         );

//         await _repository.SaveAsync();

//         return doctor;
//     }

//     public async Task<Doctor>
//         UpdateDoctorAsync(
//             int id,
//             UpdateDoctorDto dto)
//     {
//         var doctor =
//             await _repository
//             .GetByIdAsync(id);

//         if (doctor == null)
//             return null;

//         doctor.FullName =
//             dto.FullName;

//         doctor.Specialization =
//             dto.Specialization;

//         doctor.ConsultationFee =
//             dto.ConsultationFee;

//         doctor.PhoneNumber =
//             dto.PhoneNumber;

//         doctor.Email =
//             dto.Email;

//         _repository.Update(doctor);

//         await _repository.SaveAsync();

//         return doctor;
//     }

//     public async Task<bool>
//         DeleteDoctorAsync(int id)
//     {
//         var doctor =
//             await _repository
//             .GetByIdAsync(id);

//         if (doctor == null)
//             return false;

//         _repository.Delete(doctor);

//         await _repository.SaveAsync();

//         return true;
//     }
// }