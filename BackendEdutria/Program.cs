var builder = WebApplication.CreateBuilder(args);

// 1. AÑADIMOS CORS: Le damos permiso de entrada a tu Angular (Puerto 4200)
builder.Services.AddCors(options =>
{
    options.AddPolicy("PermitirAngular", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// 2. ACTIVAMOS CONTROLADORES: Para que .NET detecte tu UsuariosController.cs
builder.Services.AddControllers();

var app = builder.Build();

// 3. USAR CORS: Tiene que ir estrictamente antes de mapear los controladores
app.UseCors("PermitirAngular");

// 4. ENRUTAMIENTO: Conecta las URLs (/api/login, /api/registrar) con tu código
app.MapControllers();

app.Run();