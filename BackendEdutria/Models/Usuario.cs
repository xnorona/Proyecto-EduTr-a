using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace BackendEdutria.Models
{
    public class Usuario
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        public string Nombre { get; set; } = null!;
        public string Apellido { get; set; } = null!;
        public int Dia { get; set; }
        public string Mes { get; set; } = null!;
        public int Anio { get; set; }
        public string Genero { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string Clave { get; set; } = null!;
    }
}