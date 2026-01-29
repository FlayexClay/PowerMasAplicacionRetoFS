using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using FluentValidation;
using PowerMas.Beneficiarios.Application.DTOs;
using PowerMas.Beneficiarios.Domain.Interfaces;

namespace PowerMas.Beneficiarios.Application.Validators
{
    public class UpdateBeneficiarioDtoValidator : AbstractValidator<UpdateBeneficiarioDto>
    {
        private readonly IDocumentoIdentidadRepository _documentoRepository;
        private readonly IBeneficiarioRepository _beneficiarioRepository;

        public UpdateBeneficiarioDtoValidator(
        IDocumentoIdentidadRepository documentoRepository,
        IBeneficiarioRepository beneficiarioRepository)
        {
            _documentoRepository = documentoRepository;
            _beneficiarioRepository = beneficiarioRepository;

            RuleFor(x => x.Id)
                .GreaterThan(0).WithMessage("El ID es inválido");

            RuleFor(x => x.Nombres)
                .NotEmpty().WithMessage("Los nombres son obligatorios")
                .MaximumLength(100).WithMessage("Los nombres no pueden exceder 100 caracteres");

            RuleFor(x => x.Apellidos)
                .NotEmpty().WithMessage("Los apellidos son obligatorios")
                .MaximumLength(100).WithMessage("Los apellidos no pueden exceder 100 caracteres");

            RuleFor(x => x.DocumentoIdentidadId)
                .GreaterThan(0).WithMessage("Debe seleccionar un tipo de documento")
                .MustAsync(DocumentoIdentidadExiste).WithMessage("El tipo de documento no existe");

            RuleFor(x => x.NumeroDocumento)
                .NotEmpty().WithMessage("El número de documento es obligatorio")
                .MaximumLength(20).WithMessage("El número de documento no puede exceder 20 caracteres")
                .MustAsync(ValidarFormatoDocumento).WithMessage("El formato del número de documento no es válido");

            RuleFor(x => x)
                .MustAsync(DocumentoNoExiste).WithMessage("Ya existe otro beneficiario con este número de documento");

            RuleFor(x => x.FechaNacimiento)
                .NotEmpty().WithMessage("La fecha de nacimiento es obligatoria")
                .LessThan(DateTime.Today).WithMessage("La fecha de nacimiento debe ser anterior a hoy")
                .GreaterThan(DateTime.Today.AddYears(-120)).WithMessage("La fecha de nacimiento no es válida");

            RuleFor(x => x.Sexo)
                .NotEmpty().WithMessage("El sexo es obligatorio")
                .Must(x => x == 'M' || x == 'F').WithMessage("El sexo debe ser 'M' (Masculino) o 'F' (Femenino)");
        }

        private async Task<bool> DocumentoIdentidadExiste(int documentoId, CancellationToken cancellationToken)
        {
            var documento = await _documentoRepository.GetByIdAsync(documentoId);
            return documento != null && documento.Activo;
        }

        private async Task<bool> ValidarFormatoDocumento(UpdateBeneficiarioDto dto, string numeroDocumento, CancellationToken cancellationToken)
        {
            var documento = await _documentoRepository.GetByIdAsync(dto.DocumentoIdentidadId);
            if (documento == null) return true;

            if (numeroDocumento.Length != documento.Longitud) return false;

            return true;
        
        }

        private async Task<bool> DocumentoNoExiste(UpdateBeneficiarioDto dto, CancellationToken cancellationToken)
        {
            return !await _beneficiarioRepository.ExisteDocumentoAsync(
                dto.DocumentoIdentidadId,
                dto.NumeroDocumento,
                dto.Id);
        }
    } 
}
