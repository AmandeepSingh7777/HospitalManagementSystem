using FluentValidation;

using HospitalManagement.API.DTOs.Patient;

namespace HospitalManagement.API.Validators;

public class CreatePatientValidator
    : AbstractValidator<CreatePatientDto>
{
    public CreatePatientValidator()
    {
        RuleFor(x => x.FullName)
            .NotEmpty()
            .WithMessage(
                "Patient name is required"
            );

        RuleFor(x => x.Age)
            .GreaterThan(0)
            .LessThan(120)
            .WithMessage(
                "Invalid age"
            );

        RuleFor(x => x.PhoneNumber)
            .Matches(@"^[0-9]{10}$")
            .WithMessage(
                "Invalid phone number"
            );

        RuleFor(x => x.Address)
            .NotEmpty()
            .WithMessage(
                "Address is required"
            );
    }
}