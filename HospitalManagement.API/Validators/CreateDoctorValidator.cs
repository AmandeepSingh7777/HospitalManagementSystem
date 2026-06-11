using FluentValidation;

using HospitalManagement.API.DTOs.Doctor;

namespace HospitalManagement.API.Validators;

public class CreateDoctorValidator
    : AbstractValidator<CreateDoctorDto>
{
    public CreateDoctorValidator()
    {
        RuleFor(x => x.FullName)
            .NotEmpty()
            .WithMessage(
                "Doctor name is required"
            )

            .MinimumLength(3)
            .WithMessage(
                "Minimum 3 characters required"
            );

        RuleFor(x => x.Specialization)
            .NotEmpty()
            .WithMessage(
                "Specialization is required"
            );

        RuleFor(x => x.ConsultationFee)
            .GreaterThan(0)
            .WithMessage(
                "Fee must be greater than 0"
            );

        RuleFor(x => x.PhoneNumber)
            .NotEmpty()
            .WithMessage(
                "Phone number is required"
            )

            .Matches(@"^[0-9]{10}$")
            .WithMessage(
                "Invalid phone number"
            );

        RuleFor(x => x.Email)
            .NotEmpty()
            .EmailAddress()
            .WithMessage(
                "Invalid email address"
            );
    }
}