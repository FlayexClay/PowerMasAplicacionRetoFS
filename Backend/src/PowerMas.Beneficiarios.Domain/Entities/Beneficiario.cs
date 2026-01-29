using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PowerMas.Beneficiarios.Domain.Entities
{
    public class Beneficiario
    {
        public int Id { get; set; }
        public string Nombres { get; set; } = string.Empty;
        public string Apellidos { get; set; } = string.Empty;
        public int DocumentoIdentidadId { get; set; }
        public string NumeroDocumento { get; set; } = string.Empty;
        public DateTime FechaNacimiento { get; set; }
        public char Sexo { get; set; }

        // Relación con DocumentoIdentidad
        public virtual DocumentoIdentidad? DocumentoIdentidad { get; set; }

        // Propiedades calculadas
        public string NombreCompleto => $"{Nombres} {Apellidos}";
        public int Edad => CalcularEdad();

        private int CalcularEdad()
        {
            var today = DateTime.Today;
            var age = today.Year - FechaNacimiento.Year;
            if (FechaNacimiento.Date > today.AddYears(-age)) age--;
            return age;
        }
    }
}
