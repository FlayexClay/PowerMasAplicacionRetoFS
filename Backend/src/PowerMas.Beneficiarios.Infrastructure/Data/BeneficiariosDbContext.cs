
using Microsoft.EntityFrameworkCore;
using PowerMas.Beneficiarios.Domain.Entities;

namespace PowerMas.Beneficiarios.Infrastructure.Data
{
    public class BeneficiariosDbContext : DbContext
    {
        public BeneficiariosDbContext(DbContextOptions<BeneficiariosDbContext> options) : base(options)
        {
        }

        public DbSet<Beneficiario> Beneficiarios { get; set; }
        public DbSet<DocumentoIdentidad> DocumentosIdentidad { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configuración de DocumentoIdentidad
            modelBuilder.Entity<DocumentoIdentidad>(entity =>
            {
                entity.ToTable("DocumentoIdentidad");
                entity.HasKey(e => e.Id);

                entity.Property(e => e.Nombre)
                    .IsRequired()
                    .HasMaxLength(50);

                entity.Property(e => e.Abreviatura)
                    .IsRequired()
                    .HasMaxLength(10);

                entity.Property(e => e.Pais)
                    .IsRequired()
                    .HasMaxLength(50);

                entity.Property(e => e.Longitud)
                    .IsRequired();

                entity.Property(e => e.SoloNumeros)
                    .IsRequired();

                entity.Property(e => e.Activo)
                    .IsRequired();
            });

            // Configuración de Beneficiario
            modelBuilder.Entity<Beneficiario>(entity =>
            {
                entity.ToTable("Beneficiario");
                entity.HasKey(e => e.Id);

                entity.Property(e => e.Nombres)
                    .IsRequired()
                    .HasMaxLength(100);

                entity.Property(e => e.Apellidos)
                    .IsRequired()
                    .HasMaxLength(100);

                entity.Property(e => e.NumeroDocumento)
                    .IsRequired()
                    .HasMaxLength(20);

                entity.Property(e => e.FechaNacimiento)
                    .IsRequired()
                    .HasColumnType("date");

                entity.Property(e => e.Sexo)
                    .IsRequired()
                    .HasMaxLength(1)
                    .IsFixedLength();

                // Relación con DocumentoIdentidad
                entity.HasOne(e => e.DocumentoIdentidad)
                    .WithMany(d => d.Beneficiarios)
                    .HasForeignKey(e => e.DocumentoIdentidadId)
                    .OnDelete(DeleteBehavior.Restrict);

                // Índice único para evitar duplicados de documento
                entity.HasIndex(e => new { e.DocumentoIdentidadId, e.NumeroDocumento })
                    .IsUnique()
                    .HasDatabaseName("IX_Beneficiario_Documento_Unique");
            });
        }

    }
}
