namespace HospitalManagement.API.DTOs.Dashboard;

public class DashboardStatsDto
{
    public int TotalPatients { get; set; }

    public int TotalDoctors { get; set; }

    public int TotalAppointments { get; set; }

    public decimal TotalRevenue { get; set; }
}