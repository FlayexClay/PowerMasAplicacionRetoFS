using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using PowerMas.Beneficiarios.Application.DTOs;

namespace PowerMas.Beneficiarios.Application.Interfaces
{
    public interface IBeneficiarioService
    {
        Task<IEnumerable<BeneficiarioDto>> GetAllAsync();
        Task<BeneficiarioDto?> GetByIdAsync(int id);
        Task<BeneficiarioDto> CreateAsync(CreateBeneficiarioDto dto);
        Task<BeneficiarioDto> UpdateAsync(UpdateBeneficiarioDto dto);
        Task<bool> DeleteAsync(int id);
    }
}
