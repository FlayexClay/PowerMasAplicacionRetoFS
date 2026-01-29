using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using PowerMas.Beneficiarios.Application.DTOs;
using PowerMas.Beneficiarios.Application.Interfaces;
using PowerMas.Beneficiarios.Domain.Entities;
using PowerMas.Beneficiarios.Domain.Interfaces;

namespace PowerMas.Beneficiarios.Application.Services
{
    public class DocumentoIdentidadService : IDocumentoIdentidadService
    {
        private readonly IDocumentoIdentidadRepository _repository;

        public DocumentoIdentidadService(IDocumentoIdentidadRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<DocumentoIdentidadDto>> GetAllAsync()
        {
            var documentos = await _repository.GetAllAsync();
            return documentos.Select(MapToDto);
        }

        public async Task<IEnumerable<DocumentoIdentidadDto>> GetActivosAsync()
        {
            var documentos = await _repository.GetActivosAsync();
            return documentos.Select(MapToDto);
        }

        public async Task<DocumentoIdentidadDto?> GetByIdAsync(int id)
        {
            var documento = await _repository.GetByIdAsync(id);
            return documento != null ? MapToDto(documento) : null;
        }

        private static DocumentoIdentidadDto MapToDto(DocumentoIdentidad documento)
        {
            return new DocumentoIdentidadDto
            {
                Id = documento.Id,
                Nombre = documento.Nombre,
                Abreviatura = documento.Abreviatura,
                Pais = documento.Pais,
                Longitud = documento.Longitud,
                SoloNumeros = documento.SoloNumeros,
                Activo = documento.Activo
            };
        }
    }
}
