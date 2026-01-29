using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Dapper;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;
using PowerMas.Beneficiarios.Domain.Entities;
using PowerMas.Beneficiarios.Domain.Interfaces;
using PowerMas.Beneficiarios.Infrastructure.Data;

namespace PowerMas.Beneficiarios.Infrastructure.Repositories
{
    public class BeneficiarioRepository : IBeneficiarioRepository
    {
        private readonly BeneficiariosDbContext _context;
        private readonly string _connectionString;

        public BeneficiarioRepository(
        BeneficiariosDbContext context,
        IConfiguration configuration)
        {
            _context = context;
            _connectionString = configuration.GetConnectionString("DefaultConnection")
                ?? throw new InvalidOperationException("Connection string not found");
        }

        public async Task<IEnumerable<Beneficiario>> GetAllAsync()
        {
            using var connection = new SqlConnection(_connectionString);

            var beneficiarios = await connection.QueryAsync<Beneficiario, DocumentoIdentidad, Beneficiario>(
                "SP_Beneficiario_GetAll",
                (beneficiario, documento) =>
                {
                    beneficiario.DocumentoIdentidad = documento;
                    return beneficiario;
                },
                splitOn: "DocumentoId",
                commandType: CommandType.StoredProcedure
            );

            return beneficiarios;
        }

        public async Task<Beneficiario?> GetByIdAsync(int id)
        {
            using var connection = new SqlConnection(_connectionString);

            var parameters = new { Id = id };

            var result = await connection.QueryAsync<Beneficiario, DocumentoIdentidad, Beneficiario>(
                "SP_Beneficiario_GetById",
                (beneficiario, documento) =>
                {
                    beneficiario.DocumentoIdentidad = documento;
                    return beneficiario;
                },
                parameters,
                splitOn: "DocumentoId",
                commandType: CommandType.StoredProcedure
            );

            return result.FirstOrDefault();
        }

        public async Task<Beneficiario> CreateAsync(Beneficiario beneficiario)
        {
            using var connection = new SqlConnection(_connectionString);

            var parameters = new
            {
                beneficiario.Nombres,
                beneficiario.Apellidos,
                beneficiario.DocumentoIdentidadId,
                beneficiario.NumeroDocumento,
                beneficiario.FechaNacimiento,
                beneficiario.Sexo
            };

            var id = await connection.ExecuteScalarAsync<int>(
                "SP_Beneficiario_Create",
                parameters,
                commandType: CommandType.StoredProcedure
            );

            beneficiario.Id = id;

            // Cargar la entidad completa con sus relaciones
            return await GetByIdAsync(id) ?? beneficiario;
        }

        public async Task<Beneficiario> UpdateAsync(Beneficiario beneficiario)
        {
            using var connection = new SqlConnection(_connectionString);

            var parameters = new
            {
                beneficiario.Id,
                beneficiario.Nombres,
                beneficiario.Apellidos,
                beneficiario.DocumentoIdentidadId,
                beneficiario.NumeroDocumento,
                beneficiario.FechaNacimiento,
                beneficiario.Sexo
            };

            await connection.ExecuteAsync(
                "SP_Beneficiario_Update",
                parameters,
                commandType: CommandType.StoredProcedure
            );

            // Cargar la entidad actualizada con sus relaciones
            return await GetByIdAsync(beneficiario.Id) ?? beneficiario;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            using var connection = new SqlConnection(_connectionString);

            var parameters = new { Id = id };

            var rowsAffected = await connection.ExecuteAsync(
                "SP_Beneficiario_Delete",
                parameters,
                commandType: CommandType.StoredProcedure
            );

            return rowsAffected > 0;
        }

        public async Task<bool> ExisteDocumentoAsync(int documentoIdentidadId, string numeroDocumento, int? excludeId = null)
        {
            using var connection = new SqlConnection(_connectionString);

            var parameters = new
            {
                DocumentoIdentidadId = documentoIdentidadId,
                NumeroDocumento = numeroDocumento,
                ExcludeId = excludeId
            };

            var existe = await connection.ExecuteScalarAsync<bool>(
                "SP_Beneficiario_ExisteDocumento",
                parameters,
                commandType: CommandType.StoredProcedure
            );

            return existe;
        }
    }
}
