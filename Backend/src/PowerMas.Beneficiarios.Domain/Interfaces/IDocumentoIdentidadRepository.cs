using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using PowerMas.Beneficiarios.Domain.Entities;

namespace PowerMas.Beneficiarios.Domain.Interfaces
{
    public interface IDocumentoIdentidadRepository
    {
        Task<IEnumerable<DocumentoIdentidad>> GetAllAsync();
        Task<IEnumerable<DocumentoIdentidad>> GetActivosAsync();
        Task<DocumentoIdentidad?> GetByIdAsync(int id);

    }
}
