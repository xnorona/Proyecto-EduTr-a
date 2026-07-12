using BackendEdutria.Models;
using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;

namespace BackendEdutria.Controllers
{
    [Route("api")] // Esto hace que la ruta base sea igual a tu Node.js anterior
    [ApiController]
    public class UsuariosController : ControllerBase
    {
        private readonly IMongoCollection<Usuario> _usuarios;

        public UsuariosController()
        {
            // Conexión a tu MongoDB local
            var client = new MongoClient("mongodb://host.docker.internal:27017");
            var database = client.GetDatabase("edutria");
            _usuarios = database.GetCollection<Usuario>("usuarios");
        }

        [HttpPost("registrar")]
        public async Task<IActionResult> Registrar([FromBody] Usuario nuevoUsuario)
        {
            try
            {
                await _usuarios.InsertOneAsync(nuevoUsuario);
                return StatusCode(201, new { mensaje = "Usuario creado con éxito" });
            }
            catch
            {
                return BadRequest(new { error = "Error al registrar usuario" });
            }
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDTO credenciales)
        {
            var usuario = await _usuarios.Find(u => u.Email == credenciales.Email && u.Clave == credenciales.Clave).FirstOrDefaultAsync();
            
            if (usuario != null)
            {
                return Ok(new { nombre = usuario.Nombre, apellido = usuario.Apellido });
            }
            
            return Unauthorized(new { error = "Credenciales inválidas" });
        }
    }

    // Un DTO simple para recibir solo email y clave en el login
    public class LoginDTO
    {
        public string Email { get; set; } = null!;
        public string Clave { get; set; } = null!;
    }
}