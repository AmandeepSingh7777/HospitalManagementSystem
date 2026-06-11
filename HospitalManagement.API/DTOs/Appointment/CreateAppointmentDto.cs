namespace HospitalManagement.API.DTOs.Appointment;

public class CreateAppointmentDto
{
    public int PatientId { get; set; }

    public int DoctorId { get; set; }

    public DateTime AppointmentDate { get; set; }

    public string Status { get; set; }

    public decimal Amount { get; set; }
}