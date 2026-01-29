using Microsoft.AspNetCore.Mvc;
using PowerMas.Beneficiarios.Application.DTOs;
using PowerMas.Beneficiarios.Application.Interfaces;

namespace PowerMas.Beneficiarios.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DocumentosIdentidadController : ControllerBase
    {
        private readonly IDocumentoIdentidadService _service;
        private readonly ILogger<DocumentosIdentidadController> _logger;

        public DocumentosIdentidadController(
        IDocumentoIdentidadService service,
        ILogger<DocumentosIdentidadController> logger)
        {
            _service = service;
            _logger = logger;
        }

        [HttpGet]
        [ProducesResponseType(typeof(IEnumerable<DocumentoIdentidadDto>), StatusCodes.Status200OK)]
        public async Task<ActionResult<IEnumerable<DocumentoIdentidadDto>>> GetAll()
        {
            try
            {
                var documentos = await _service.GetAllAsync();
                return Ok(documentos);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al obtener documentos de identidad");
                return StatusCode(500, new { message = "Error al obtener documentos de identidad" });
            }
        }

        [HttpGet("activos")]
        [ProducesResponseType(typeof(IEnumerable<DocumentoIdentidadDto>), StatusCodes.Status200OK)]
        public async Task<ActionResult<IEnumerable<DocumentoIdentidadDto>>> GetActivos()
        {
            try
            {
                var documentos = await _service.GetActivosAsync();
                return Ok(documentos);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al obtener documentos activos");
                return StatusCode(500, new { message = "Error al obtener documentos activos" });
            }
        }

        [HttpGet("{id}")]
        [ProducesResponseType(typeof(DocumentoIdentidadDto), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<DocumentoIdentidadDto>> GetById(int id)
        {
            try
            {
                var documento = await _service.GetByIdAsync(id);

                if (documento == null)
                    return NotFound(new { message = $"No se encontró el documento con ID {id}" });

                return Ok(documento);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al obtener documento {Id}", id);
                return StatusCode(500, new { message = "Error al obtener documento" });
            }
        }

    }
}
