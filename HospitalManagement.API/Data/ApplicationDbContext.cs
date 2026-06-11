using Microsoft.EntityFrameworkCore;
using HospitalManagement.API.Models;
namespace HospitalManagement.API.Data;

    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
        {
        }

        // Define your DbSets here, 
         public DbSet<User> Users { get; set; }
         public DbSet<Patient> Patients { get; set; }

         public DbSet<Doctor> Doctors { get; set; }
         public DbSet<Appointment> Appointments { get; set; }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Doctor>()
                .Property(x => x.ConsultationFee)
                .HasPrecision(18, 2);

            modelBuilder.Entity<Appointment>()
                .Property(x => x.Amount)
                .HasPrecision(18, 2);
        }
    }
