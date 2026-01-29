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

namespace PowerMas.Beneficiarios.Infrastructure.Repositories
{
    public class DocumentoIdentidadRepository : IDocumentoIdentidadRepository
    {
        private readonly string _connectionString;

        public DocumentoIdentidadRepository(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("DefaultConnection")
                ?? throw new InvalidOperationException("Connection string not found");
        }

        public async Task<IEnumerable<DocumentoIdentidad>> GetAllAsync()
        {
            using var connection = new SqlConnection(_connectionString);

            var documentos = await connection.QueryAsync<DocumentoIdentidad>(
                "SP_DocumentoIdentidad_GetAll",
                commandType: CommandType.StoredProcedure
            );

            return documentos;
        }

        public async Task<IEnumerable<DocumentoIdentidad>> GetActivosAsync()
        {
            using var connection = new SqlConnection(_connectionString);

            var documentos = await connection.QueryAsync<DocumentoIdentidad>(
                "SP_DocumentoIdentidad_GetActivos",
                commandType: CommandType.StoredProcedure
            );

            return documentos;
        }

        public async Task<DocumentoIdentidad?> GetByIdAsync(int id)
        {
            using var connection = new SqlConnection(_connectionString);

            var parameters = new { Id = id };

            var documento = await connection.QueryFirstOrDefaultAsync<DocumentoIdentidad>(
                "SP_DocumentoIdentidad_GetById",
                parameters,
                commandType: CommandType.StoredProcedure
            );

            return documento;
        }
    }
}
