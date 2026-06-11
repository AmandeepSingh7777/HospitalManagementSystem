namespace HospitalManagement.API.Models;

public class Doctor
{
    public int Id { get; set; }

    public string FullName { get; set; }

    public string Specialization { get; set; }

    public decimal ConsultationFee { get; set; }

    public string PhoneNumber { get; set; }

    public string Email { get; set; }

    public DateTime CreatedAt { get; set; }
}