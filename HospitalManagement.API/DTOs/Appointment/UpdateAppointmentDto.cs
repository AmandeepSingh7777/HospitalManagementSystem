namespace HospitalManagement.API.DTOs.Appointment;

public class UpdateAppointmentDto
{
    public DateTime AppointmentDate { get; set; }

    public string Status { get; set; }

    public decimal Amount { get; set; }
}