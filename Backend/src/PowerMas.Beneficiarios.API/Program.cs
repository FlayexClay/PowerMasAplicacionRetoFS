using FluentValidation;
using Microsoft.EntityFrameworkCore;
using PowerMas.Beneficiarios.Application.DTOs;
using PowerMas.Beneficiarios.Application.Interfaces;
using PowerMas.Beneficiarios.Application.Services;
using PowerMas.Beneficiarios.Application.Validators;
using PowerMas.Beneficiarios.Domain.Interfaces;
using PowerMas.Beneficiarios.Infrastructure.Data;
using PowerMas.Beneficiarios.Infrastructure.Repositories;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen( C => 
{
    C.SwaggerDoc("v1", new Microsoft.OpenApi.Models.OpenApiInfo 
    {
        Title = "PowerMas - API de Gestión de Beneficiarios", 
        Version = "v1",
        Description = "API para gestionar beneficiarios de programas sociales multi-pais",
        Contact = new Microsoft.OpenApi.Models.OpenApiContact 
        {
            Name = "PowerMas",
            Url = new Uri("https://www.powermas.com.pe")
        }
    });
});

builder.Services.AddDbContext<BeneficiariosDbContext>(options => 
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddScoped<IBeneficiarioRepository, BeneficiarioRepository>();
builder.Services.AddScoped<IDocumentoIdentidadRepository, DocumentoIdentidadRepository>();

builder.Services.AddScoped<IBeneficiarioService, BeneficiarioService>();
builder.Services.AddScoped<IDocumentoIdentidadService, DocumentoIdentidadService>();

builder.Services.AddScoped<IValidator<CreateBeneficiarioDto>, CreateBeneficiarioDtoValidator>();
builder.Services.AddScoped<IValidator<UpdateBeneficiarioDto>, UpdateBeneficiarioDtoValidator>();

builder.Services.AddCors( options =>
{
    options.AddPolicy("AllowFrontend", policy => 
    {
        policy.WithOrigins("http://localhost:5174", 
                "http://localhost:5173",
                "http://localhost:3000")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI( c => 
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "PowerMas - API de Gestión de Beneficiarios v1");
        c.RoutePrefix = string.Empty;
    });
}

app.UseHttpsRedirection();

app.UseCors("AllowFrontend");

app.UseAuthorization();

app.MapControllers();

app.Run();