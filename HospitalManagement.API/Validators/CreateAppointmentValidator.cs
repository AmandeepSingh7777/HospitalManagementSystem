using FluentValidation;

using HospitalManagement.API.DTOs.Appointment;

namespace HospitalManagement.API.Validators;

public class CreateAppointmentValidator
    : AbstractValidator<CreateAppointmentDto>
{
    public CreateAppointmentValidator()
    {
        RuleFor(x => x.PatientId)
            .GreaterThan(0)
            .WithMessage(
                "Patient is required"
            );

        RuleFor(x => x.DoctorId)
            .GreaterThan(0)
            .WithMessage(
                "Doctor is required"
            );

        RuleFor(x => x.Amount)
            .GreaterThan(0)
            .WithMessage(
                "Amount must be greater than 0"
            );

        RuleFor(x => x.Status)
            .NotEmpty()
            .WithMessage(
                "Status is required"
            );

        RuleFor(x => x.AppointmentDate)
            .GreaterThan(DateTime.Now)
            .WithMessage(
                "Appointment date must be future date"
            );
    }
}