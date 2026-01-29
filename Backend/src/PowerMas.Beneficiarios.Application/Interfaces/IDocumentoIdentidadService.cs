using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using PowerMas.Beneficiarios.Application.DTOs;

namespace PowerMas.Beneficiarios.Application.Interfaces
{
    public interface IDocumentoIdentidadService
    {
        Task<IEnumerable<DocumentoIdentidadDto>> GetAllAsync();
        Task<IEnumerable<DocumentoIdentidadDto>> GetActivosAsync();
        Task<DocumentoIdentidadDto?> GetByIdAsync(int id);
    }
}
