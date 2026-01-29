using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PowerMas.Beneficiarios.Application.DTOs
{
    public class BeneficiarioDto
    {
        public int Id { get; set; }
        public string Nombres { get; set; } = string.Empty;
        public string Apellidos { get; set; } = string.Empty;
        public int DocumentoIdentidadId { get; set; }
        public string NumeroDocumento { get; set; } = string.Empty;
        public DateTime FechaNacimiento { get; set; }
        public char Sexo { get; set; }

        // Datos relacionados
        public string? NombreDocumento { get; set; }
        public string? AbreviaturaDocumento { get; set; }
        public string NombreCompleto { get; set; } = string.Empty;
        public int Edad { get; set; }
    }
}
