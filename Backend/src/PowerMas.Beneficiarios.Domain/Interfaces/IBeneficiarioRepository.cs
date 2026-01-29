using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using PowerMas.Beneficiarios.Domain.Entities;

namespace PowerMas.Beneficiarios.Domain.Interfaces
{
    public interface IBeneficiarioRepository
    {
        Task<IEnumerable<Beneficiario>> GetAllAsync();
        Task<Beneficiario?> GetByIdAsync(int id);
        Task<Beneficiario> CreateAsync(Beneficiario beneficiario);
        Task<Beneficiario> UpdateAsync(Beneficiario beneficiario);
        Task<bool> DeleteAsync(int id);
        Task<bool> ExisteDocumentoAsync(int documentoIdentidadId, string numeroDocumento, int? excludeId = null);

    }
}
