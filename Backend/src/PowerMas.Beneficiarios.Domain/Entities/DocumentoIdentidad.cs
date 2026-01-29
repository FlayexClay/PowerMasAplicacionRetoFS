using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PowerMas.Beneficiarios.Domain.Entities
{

    public class DocumentoIdentidad
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = string.Empty;
        public string Abreviatura { get; set; } = string.Empty;
        public string Pais { get; set; } = string.Empty;
        public int Longitud { get; set; }
        public bool SoloNumeros { get; set; }
        public bool Activo { get; set; }

        // Relación con Beneficiarios
        public virtual ICollection<Beneficiario> Beneficiarios { get; set; } = new List<Beneficiario>();

    }
}
