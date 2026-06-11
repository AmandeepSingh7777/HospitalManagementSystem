namespace HospitalManagement.API.DTOs.Doctor;

public class UpdateDoctorDto
{
    public string FullName { get; set; }

    public string Specialization { get; set; }

    public decimal ConsultationFee { get; set; }

    public string PhoneNumber { get; set; }

    public string Email { get; set; }
}