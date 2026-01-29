using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using FluentValidation;
using PowerMas.Beneficiarios.Application.DTOs;
using PowerMas.Beneficiarios.Application.Interfaces;
using PowerMas.Beneficiarios.Domain.Entities;
using PowerMas.Beneficiarios.Domain.Interfaces;

namespace PowerMas.Beneficiarios.Application.Services
{
    public class BeneficiarioService : IBeneficiarioService
    {
        private readonly IBeneficiarioRepository _repository;
        private readonly IValidator<CreateBeneficiarioDto> _createValidator;
        private readonly IValidator<UpdateBeneficiarioDto> _updateValidator;

        public BeneficiarioService(IBeneficiarioRepository repository,
            IValidator<CreateBeneficiarioDto> createValidator,
            IValidator<UpdateBeneficiarioDto> updateValidator
            )
        {
            _repository = repository;
            _createValidator = createValidator;
            _updateValidator = updateValidator;
        }

        public async Task<IEnumerable<BeneficiarioDto>> GetAllAsync()
        {
            var beneficiarios = await _repository.GetAllAsync();
            return beneficiarios.Select(MapToDto);
        }

        public async Task<BeneficiarioDto?> GetByIdAsync(int id)
        {
            var beneficiario = await _repository.GetByIdAsync(id);
            return beneficiario != null ? MapToDto(beneficiario) : null;
        }

        public async Task<BeneficiarioDto> CreateAsync(CreateBeneficiarioDto dto)
        {
            var validationResult = await _createValidator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                throw new ValidationException(validationResult.Errors);
            }

            var beneficiario = new Beneficiario
            {
                Nombres = dto.Nombres.Trim(),
                Apellidos = dto.Apellidos.Trim(),
                DocumentoIdentidadId = dto.DocumentoIdentidadId,
                NumeroDocumento = dto.NumeroDocumento.Trim(),
                FechaNacimiento = dto.FechaNacimiento,
                Sexo = dto.Sexo
            };

            var createdBeneficiario = await _repository.CreateAsync(beneficiario);

            return MapToDto(createdBeneficiario);
        }

        public async Task<BeneficiarioDto> UpdateAsync(UpdateBeneficiarioDto dto)
        {
            var validationResult = await _updateValidator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                throw new ValidationException(validationResult.Errors);
            }

            var existing = await _repository.GetByIdAsync(dto.Id);
            if (existing == null)
            {
                throw new KeyNotFoundException($"No se encontró el beneficiario con ID {dto.Id}");
            }

            existing.Nombres = dto.Nombres.Trim();
            existing.Apellidos = dto.Apellidos.Trim();
            existing.DocumentoIdentidadId = dto.DocumentoIdentidadId;
            existing.NumeroDocumento = dto.NumeroDocumento.Trim();
            existing.FechaNacimiento = dto.FechaNacimiento;
            existing.Sexo = dto.Sexo;

            var updateBeneficiario = await _repository.UpdateAsync(existing);

            return MapToDto(updateBeneficiario);
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var beneficiario = await _repository.GetByIdAsync(id);
            if (beneficiario == null)
            {
                throw new KeyNotFoundException($"No se encontró el beneficiario con ID {id}");
            }

            return await _repository.DeleteAsync(id);
        }

        private static BeneficiarioDto MapToDto(Beneficiario beneficiario)
        {
            return new BeneficiarioDto
            {
                Id = beneficiario.Id,
                Nombres = beneficiario.Nombres,
                Apellidos = beneficiario.Apellidos,
                DocumentoIdentidadId = beneficiario.DocumentoIdentidadId,
                NumeroDocumento = beneficiario.NumeroDocumento,
                FechaNacimiento = beneficiario.FechaNacimiento,
                Sexo = beneficiario.Sexo,
                NombreDocumento = beneficiario.DocumentoIdentidad?.Nombre,
                AbreviaturaDocumento = beneficiario.DocumentoIdentidad?.Abreviatura,
                NombreCompleto = beneficiario.NombreCompleto,
                Edad = beneficiario.Edad
            };
        }
    }
}
