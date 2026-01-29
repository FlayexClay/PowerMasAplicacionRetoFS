using Microsoft.AspNetCore.Mvc;
using PowerMas.Beneficiarios.Application.DTOs;
using PowerMas.Beneficiarios.Application.Interfaces;
using FluentValidation;

namespace PowerMas.Beneficiarios.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BeneficiariosController : ControllerBase
    {
        private readonly IBeneficiarioService _service;
        private readonly ILogger<BeneficiariosController> _logger;

        public BeneficiariosController(
        IBeneficiarioService service,
        ILogger<BeneficiariosController> logger)
        {
            _service = service;
            _logger = logger;
        }

        //Obtiene todos los beneficiarios
        [HttpGet]
        [ProducesResponseType(typeof(IEnumerable<BeneficiarioDto>), StatusCodes.Status200OK)]
        public async Task<ActionResult<IEnumerable<BeneficiarioDto>>> GetAll() 
        {
            try
            {
                var beneficiarios = await _service.GetAllAsync();
                return Ok(beneficiarios);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al obtener beneficiarios");
                return StatusCode(500, new {message = "Error al obtener beneficiarios"});
            }
        }

        [HttpGet("{id}")]
        [ProducesResponseType(typeof(BeneficiarioDto), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<BeneficiarioDto>> GetById(int id) 
        {
            try
            {
                var beneficiario = await _service.GetByIdAsync(id);

                if (beneficiario == null) return NotFound(new { message = $"No se encontró el beneficiario con ID {id}"});
                
                return Ok(beneficiario);
            }   
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error al obtener beneficiario con ID {id}");
                return StatusCode(500, new {message = "Error al obtener beneficiario"});
            }
        }


        [HttpPost]
        [ProducesResponseType(typeof(BeneficiarioDto), StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<BeneficiarioDto>> Create([FromBody] CreateBeneficiarioDto dto)
        {
            try
            {
                var beneficiario = await _service.CreateAsync(dto);
                return CreatedAtAction(
                    nameof(GetById),
                    new { id = beneficiario.Id },
                    beneficiario);
            }
            catch (ValidationException ex)
            {
                var errors = ex.Errors.Select(e => new { field = e.PropertyName, message = e.ErrorMessage });
                return BadRequest(new { message = "Error de validación", errors });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al crear beneficiario");
                return StatusCode(500, new { message = "Error al crear beneficiario" });
            }
        }

        [HttpPut("{id}")]
        [ProducesResponseType(typeof(BeneficiarioDto), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<BeneficiarioDto>> Update(int id, [FromBody] UpdateBeneficiarioDto dto)
        {
            if (id != dto.Id)
                return BadRequest(new { message = "El ID de la URL no coincide con el ID del cuerpo" });

            try
            {
                var beneficiario = await _service.UpdateAsync(dto);
                return Ok(beneficiario);
            }
            catch (ValidationException ex)
            {
                var errors = ex.Errors.Select(e => new { field = e.PropertyName, message = e.ErrorMessage });
                return BadRequest(new { message = "Error de validación", errors });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al actualizar beneficiario {Id}", id);
                return StatusCode(500, new { message = "Error al actualizar beneficiario" });
            }
        }

        [HttpDelete("{id}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                await _service.DeleteAsync(id);
                return NoContent();
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al eliminar beneficiario {Id}", id);
                return StatusCode(500, new { message = "Error al eliminar beneficiario" });
            }
        }
    }
}
