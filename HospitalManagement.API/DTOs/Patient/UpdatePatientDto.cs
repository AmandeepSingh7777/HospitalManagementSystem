namespace HospitalManagement.API.DTOs.Patient;

public class UpdatePatientDto
{
    public string FullName { get; set; }

    public string Gender { get; set; }

    public int Age { get; set; }

    public string PhoneNumber { get; set; }

    public string Address { get; set; }
}