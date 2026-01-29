# 📋 Sistema de Gestión de Beneficiarios - PowerMas

![.NET](https://img.shields.io/badge/.NET-8.0-512BD4?style=flat-square&logo=dotnet)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=flat-square&logo=typescript)
![SQL Server](https://img.shields.io/badge/SQL%20Server-2019+-CC2927?style=flat-square&logo=microsoftsqlserver)

Sistema completo de gestión de beneficiarios para programas sociales multi-país desarrollado con .NET 9, React + TypeScript, y SQL Server.

---

## 📑 Tabla de Contenidos

- [Descripción](#-descripción)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación](#-instalación)
  - [1. Base de Datos](#1️⃣-base-de-datos)
  - [2. Backend](#2️⃣-backend)
  - [3. Frontend](#3️⃣-frontend)
- [Ejecución del Proyecto](#-ejecución-del-proyecto)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Características](#-características)
- [API Endpoints](#-api-endpoints)
- [Troubleshooting](#-troubleshooting)
- [Contacto](#-contacto)

---

## 📖 Descripción

Sistema web para la gestión de beneficiarios de programas sociales que permite:

- ✅ Registrar beneficiarios con validación de documentos por país
- ✅ Búsqueda y filtrado en tiempo real
- ✅ Gestión completa (CRUD) de beneficiarios
- ✅ Validación condicional de documentos de identidad
- ✅ Soporte multi-país (Perú, Colombia, Chile, Ecuador, Argentina, Bolivia, México)
- ✅ Interfaz responsive y moderna
- ✅ 16 tipos de documentos precargados

---

## 💻 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

### Software Requerido

| Software | Versión Mínima | Enlace de Descarga |
|----------|----------------|-------------------|
| **.NET SDK** | 9.0 | [Descargar](https://dotnet.microsoft.com/download/dotnet/9.0) |
| **Node.js** | 20.0+ | [Descargar](https://nodejs.org/) |
| **SQL Server** | 2019+ | [Descargar](https://www.microsoft.com/sql-server/sql-server-downloads) |
| **Git** | Latest | [Descargar](https://git-scm.com/) |

### Herramientas Opcionales (Recomendadas)

- **SQL Server Management Studio (SSMS)** - Para gestión de base de datos
- **Visual Studio Code** - Editor de código
- **Postman** - Para probar la API

### Verificar Instalaciones

```bash
# Verificar .NET
dotnet --version
# Debe mostrar: 8.0.x o superior

# Verificar Node.js
node --version
# Debe mostrar: v18.x.x o superior

# Verificar npm
npm --version
# Debe mostrar: 9.x.x o superior

# Verificar Git
git --version
# Debe mostrar: git version 2.x.x
```

---

## 🚀 Instalación

### 1️⃣ Base de Datos

#### Paso 1: Clonar el Repositorio

```bash
git clone https://github.com/FlayexClay/PowerMasAplicacionRetoFS.git
cd powermas-beneficiarios
```

#### Paso 2: Configurar SQL Server

1. **Abrir SQL Server Management Studio (SSMS)**
2. **Conectarse a tu instancia de SQL Server**
3. **Ejecutar los scripts en orden:**

```sql
-- Script 1: Crear base de datos y tablas
-- Ubicación: Database/01_Schema.sql
-- Ejecutar todo el contenido del archivo

-- Script 2: Insertar datos iniciales
-- Ubicación: Database/02_SeedData.sql
-- Ejecutar todo el contenido del archivo

-- Script 3: Stored Procedures de DocumentoIdentidad
-- Ubicación: Database/03_SP_DocumentoIdentidad.sql
-- Ejecutar todo el contenido del archivo

-- Script 4: Stored Procedures de Beneficiario
-- Ubicación: Database/04_SP_Beneficiario.sql
-- Ejecutar todo el contenido del archivo
```

#### Paso 3: Verificar la Instalación

```sql
-- Verificar que la base de datos fue creada
USE PowerMasBeneficiarios;

-- Verificar tablas
SELECT * FROM INFORMATION_SCHEMA.TABLES;

-- Verificar datos iniciales
SELECT COUNT(*) AS TotalDocumentos FROM DocumentoIdentidad;
-- Debe mostrar: 16

SELECT COUNT(*) AS TotalBeneficiarios FROM Beneficiario;
-- Debe mostrar: 8

-- Verificar Stored Procedures
SELECT name FROM sys.procedures ORDER BY name;
-- Debe mostrar 9 procedimientos
```

#### Datos Precargados

La base de datos incluye:

- **16 tipos de documentos** para 7 países:
  - Perú (DNI, CE, Pasaporte)
  - Colombia (CC, CE, Pasaporte)
  - Chile (RUT, Pasaporte)
  - Ecuador (CI, Pasaporte)
  - Argentina (DNI, Pasaporte)
  - Bolivia (CI, Pasaporte)
  - México (CURP, Pasaporte)

- **8 beneficiarios de ejemplo** de diferentes países

---

### 2️⃣ Backend

#### Paso 1: Navegar a la Carpeta Backend

```bash
cd Backend
```

#### Paso 2: Crear la Solución .NET

**Opción A: Usando el Script (Recomendado)**

```bash
# En Linux/Mac
chmod +x create-solution.sh
./create-solution.sh

# En Windows (Git Bash)
bash create-solution.sh
```

**Opción B: Manualmente**

```bash
# Crear la solución
dotnet new sln -n PowerMas.Beneficiarios

# Crear proyectos
dotnet new webapi -n PowerMas.Beneficiarios.API -o src/PowerMas.Beneficiarios.API
dotnet new classlib -n PowerMas.Beneficiarios.Application -o src/PowerMas.Beneficiarios.Application
dotnet new classlib -n PowerMas.Beneficiarios.Domain -o src/PowerMas.Beneficiarios.Domain
dotnet new classlib -n PowerMas.Beneficiarios.Infrastructure -o src/PowerMas.Beneficiarios.Infrastructure

# Agregar proyectos a la solución
dotnet sln add src/PowerMas.Beneficiarios.API/PowerMas.Beneficiarios.API.csproj
dotnet sln add src/PowerMas.Beneficiarios.Application/PowerMas.Beneficiarios.Application.csproj
dotnet sln add src/PowerMas.Beneficiarios.Domain/PowerMas.Beneficiarios.Domain.csproj
dotnet sln add src/PowerMas.Beneficiarios.Infrastructure/PowerMas.Beneficiarios.Infrastructure.csproj

# Agregar referencias entre proyectos
dotnet add src/PowerMas.Beneficiarios.API/PowerMas.Beneficiarios.API.csproj reference src/PowerMas.Beneficiarios.Application/PowerMas.Beneficiarios.Application.csproj
dotnet add src/PowerMas.Beneficiarios.API/PowerMas.Beneficiarios.API.csproj reference src/PowerMas.Beneficiarios.Infrastructure/PowerMas.Beneficiarios.Infrastructure.csproj
dotnet add src/PowerMas.Beneficiarios.Application/PowerMas.Beneficiarios.Application.csproj reference src/PowerMas.Beneficiarios.Domain/PowerMas.Beneficiarios.Domain.csproj
dotnet add src/PowerMas.Beneficiarios.Infrastructure/PowerMas.Beneficiarios.Infrastructure.csproj reference src/PowerMas.Beneficiarios.Domain/PowerMas.Beneficiarios.Domain.csproj

# Instalar paquetes NuGet
dotnet add src/PowerMas.Beneficiarios.Infrastructure/PowerMas.Beneficiarios.Infrastructure.csproj package Microsoft.EntityFrameworkCore.SqlServer
dotnet add src/PowerMas.Beneficiarios.Infrastructure/PowerMas.Beneficiarios.Infrastructure.csproj package Microsoft.EntityFrameworkCore.Tools
dotnet add src/PowerMas.Beneficiarios.Infrastructure/PowerMas.Beneficiarios.Infrastructure.csproj package Dapper
dotnet add src/PowerMas.Beneficiarios.API/PowerMas.Beneficiarios.API.csproj package Microsoft.EntityFrameworkCore.Design
dotnet add src/PowerMas.Beneficiarios.API/PowerMas.Beneficiarios.API.csproj package Swashbuckle.AspNetCore
dotnet add src/PowerMas.Beneficiarios.Application/PowerMas.Beneficiarios.Application.csproj package FluentValidation
dotnet add src/PowerMas.Beneficiarios.Application/PowerMas.Beneficiarios.Application.csproj package AutoMapper
```

#### Paso 3: Copiar los Archivos del Código Fuente

Copia todos los archivos proporcionados en la estructura de carpetas correspondiente:

```
Backend/
└── src/
    ├── PowerMas.Beneficiarios.API/
    │   ├── Controllers/
    │   ├── Program.cs
    │   └── appsettings.json
    ├── PowerMas.Beneficiarios.Application/
    │   ├── DTOs/
    │   ├── Services/
    │   ├── Validators/
    │   └── Interfaces/
    ├── PowerMas.Beneficiarios.Domain/
    │   ├── Entities/
    │   └── Interfaces/
    └── PowerMas.Beneficiarios.Infrastructure/
        ├── Data/
        └── Repositories/
```

#### Paso 4: Configurar la Cadena de Conexión

Edita el archivo `src/PowerMas.Beneficiarios.API/appsettings.json`:

```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*",
  "ConnectionStrings": {
    "DefaultConnection": "Server=TU_SERVIDOR;Database=PowerMasBeneficiarios;User Id=TU_USUARIO;Password=TU_PASSWORD;TrustServerCertificate=True"
  }
}
```

**Ejemplos de cadenas de conexión:**

```json
// SQL Server con autenticación de Windows
"Server=localhost;Database=PowerMasBeneficiarios;Trusted_Connection=True;TrustServerCertificate=True"

// SQL Server con usuario y contraseña
"Server=localhost;Database=PowerMasBeneficiarios;User Id=sa;Password=YourPassword123;TrustServerCertificate=True"

// SQL Server Express
"Server=localhost\\SQLEXPRESS;Database=PowerMasBeneficiarios;Trusted_Connection=True;TrustServerCertificate=True"
```

#### Paso 5: Compilar el Proyecto

```bash
# Restaurar dependencias
dotnet restore

# Compilar
dotnet build

# Verificar que no hay errores
# Debe mostrar: Build succeeded.
```

---

### 3️⃣ Frontend

#### Paso 1: Navegar a la Carpeta Frontend

```bash
cd Frontend
```

#### Paso 2: Instalar Dependencias

```bash
npm install
```

Este comando instalará:
- React 19
- TypeScript
- Vite
- TailwindCSS v4
- Axios
- Lucide React (iconos)
- Y todas las demás dependencias

#### Paso 3: Configurar Variables de Entorno

El archivo `.env` ya está configurado con la URL por defecto:

```env
VITE_API_URL=https://localhost:7089/api
```

Si tu backend usa un puerto diferente, actualiza esta línea.

#### Paso 4: Verificar Configuración de Tailwind

Asegúrate de tener estos archivos configurados:

**vite.config.ts:**
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    port: 5174,
    proxy: {
      '/api': {
        target: 'https://localhost:7089',
        changeOrigin: true,
      },
    },
  },
})
```

**src/index.css:**
```css
@import "tailwindcss";

/* Resto del CSS */
```

---

## ▶️ Ejecución del Proyecto

### Iniciar el Backend

```bash
# Desde la carpeta Backend
cd Backend/src/PowerMas.Beneficiarios.API

# Ejecutar
dotnet run

# O con hot reload
dotnet watch run
```

**El backend estará disponible en:**
- API: `https://localhost:7089` o `http://localhost:5064`
- Swagger UI: `https://localhost:7089` o `http://localhost:5064`

### Iniciar el Frontend

En otra terminal:

```bash
# Desde la carpeta Frontend
cd Frontend

# Ejecutar
npm run dev
```

**El frontend estará disponible en:**
- Aplicación: `http://localhost:5174`

### Acceder a la Aplicación

1. Abre tu navegador
2. Visita `http://localhost:5174`
3. Deberías ver la aplicación con 8 beneficiarios de ejemplo

### Verificar que Todo Funciona

#### ✅ Checklist de Verificación

- [ ] Backend ejecutándose sin errores
- [ ] Swagger UI accesible en `http://localhost:5064`
- [ ] Frontend mostrando la interfaz
- [ ] Lista de beneficiarios visible (8 registros)
- [ ] Búsqueda funciona
- [ ] Filtro por país funciona
- [ ] Puedes abrir el formulario para crear nuevo beneficiario

---

## 📁 Estructura del Proyecto

```
powermas-beneficiarios/
│
├── Backend/
│   ├── src/
│   │   ├── PowerMas.Beneficiarios.API/          # Web API
│   │   │   ├── Controllers/
│   │   │   │   ├── BeneficiariosController.cs
│   │   │   │   └── DocumentosIdentidadController.cs
│   │   │   ├── Program.cs
│   │   │   └── appsettings.json
│   │   │
│   │   ├── PowerMas.Beneficiarios.Application/  # Lógica de negocio
│   │   │   ├── DTOs/
│   │   │   ├── Services/
│   │   │   ├── Validators/
│   │   │   └── Interfaces/
│   │   │
│   │   ├── PowerMas.Beneficiarios.Domain/       # Entidades y contratos
│   │   │   ├── Entities/
│   │   │   └── Interfaces/
│   │   │
│   │   └── PowerMas.Beneficiarios.Infrastructure/ # Acceso a datos
│   │       ├── Data/
│   │       │   └── BeneficiariosDbContext.cs
│   │       └── Repositories/
│   │
│   ├── create-solution.sh
│   └── .gitignore
│
├── Frontend/
│   ├── src/
│   │   ├── components/      # Componentes React
│   │   │   ├── BeneficiariosList.tsx
│   │   │   ├── BeneficiarioForm.tsx
│   │   │   └── Modal.tsx
│   │   ├── pages/           # Páginas
│   │   │   └── BeneficiariosPage.tsx
│   │   ├── services/        # Servicios API
│   │   │   └── api.ts
│   │   ├── types/           # TypeScript types
│   │   │   └── index.ts
│   │   ├── utils/           # Utilidades
│   │   │   └── validation.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   │
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── .env
│   └── .gitignore
│
├── Database/
│   ├── 01_Schema.sql                   # Creación de tablas
│   ├── 02_SeedData.sql                 # Datos iniciales
│   ├── 03_SP_DocumentoIdentidad.sql    # SPs de DocumentoIdentidad
│   └── 04_SP_Beneficiario.sql          # SPs de Beneficiario
│
└── README.md
```

## 🛠️ Tecnologías Utilizadas

### Backend
- **.NET 9** - Framework principal
- **ASP.NET Core Web API** - API RESTful
- **Entity Framework Core** - ORM
- **Dapper** - Micro ORM para Stored Procedures
- **FluentValidation** - Validaciones
- **SQL Server** - Base de datos
- **Swagger/OpenAPI** - Documentación de API

### Frontend
- **React 19** - Librería UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool
- **TailwindCSS v4** - Estilos
- **Axios** - Cliente HTTP
- **Lucide React** - Iconos

### Arquitectura
- **Clean Architecture** - Separación de capas
- **SOLID Principles** - Principios de diseño
- **Repository Pattern** - Patrón de repositorio
- **Dependency Injection** - Inyección de dependencias

---

## ✨ Características

### Funcionalidades Principales

1. **Gestión de Beneficiarios**
   - Crear nuevo beneficiario
   - Editar beneficiario existente
   - Eliminar beneficiario
   - Listar todos los beneficiarios

2. **Búsqueda y Filtrado**
   - Búsqueda en tiempo real por nombre o documento
   - Filtro por país
   - Resultados instantáneos

3. **Validación de Documentos**
   - Validación de longitud según tipo de documento
   - Validación de formato (solo números o alfanumérico)
   - Prevención de documentos duplicados
   - Feedback visual en tiempo real

4. **Interfaz de Usuario**
   - Diseño responsive (móvil, tablet, desktop)
   - Vista de tarjetas en móvil
   - Vista de tabla en desktop
   - Tema corporativo profesional
   - Animaciones fluidas

### Validaciones Implementadas

- ✅ Nombres y apellidos obligatorios
- ✅ Tipo de documento obligatorio y activo
- ✅ Número de documento con formato correcto
- ✅ Fecha de nacimiento válida (anterior a hoy)
- ✅ Sexo obligatorio (M o F)
- ✅ Prevención de documentos duplicados
- ✅ Validaciones en cliente y servidor

---

## 🔌 API Endpoints

### Beneficiarios

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/beneficiarios` | Obtener todos los beneficiarios |
| `GET` | `/api/beneficiarios/{id}` | Obtener beneficiario por ID |
| `POST` | `/api/beneficiarios` | Crear nuevo beneficiario |
| `PUT` | `/api/beneficiarios/{id}` | Actualizar beneficiario |
| `DELETE` | `/api/beneficiarios/{id}` | Eliminar beneficiario |

### Documentos de Identidad

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/documentosidentidad` | Obtener todos los documentos |
| `GET` | `/api/documentosidentidad/activos` | Obtener solo documentos activos |
| `GET` | `/api/documentosidentidad/{id}` | Obtener documento por ID |

### Ejemplos de Uso

#### Crear Beneficiario

```http
POST /api/beneficiarios
Content-Type: application/json

{
  "nombres": "Juan Carlos",
  "apellidos": "Pérez García",
  "documentoIdentidadId": 1,
  "numeroDocumento": "12345678",
  "fechaNacimiento": "1990-05-15",
  "sexo": "M"
}
```

**Respuesta:**
```json
{
  "id": 9,
  "nombres": "Juan Carlos",
  "apellidos": "Pérez García",
  "documentoIdentidadId": 1,
  "numeroDocumento": "12345678",
  "fechaNacimiento": "1990-05-15",
  "sexo": "M",
  "nombreDocumento": "Documento Nacional de Identidad",
  "abreviaturaDocumento": "DNI",
  "nombreCompleto": "Juan Carlos Pérez García",
  "edad": 33
}
```

#### Listar Documentos Activos

```http
GET /api/documentosidentidad/activos
```

**Respuesta:**
```json
[
  {
    "id": 1,
    "nombre": "Documento Nacional de Identidad",
    "abreviatura": "DNI",
    "pais": "Perú",
    "longitud": 8,
    "soloNumeros": true,
    "activo": true
  },
  // ... más documentos
]
```

---

## 🐛 Troubleshooting

### Problemas Comunes

#### 1. Error de Conexión a SQL Server

**Error:**
```
SqlException: A network-related or instance-specific error occurred
```

**Solución:**
- Verifica que SQL Server esté ejecutándose
- Verifica la cadena de conexión en `appsettings.json`
- Verifica que el usuario tenga permisos
- Prueba la conexión con SSMS

#### 2. Backend No Inicia

**Error:**
```
Unable to bind to http://localhost:5064
```

**Solución:**
```bash
# Cambiar puerto en launchSettings.json
# O usar otro puerto
dotnet run --urls "http://localhost:5064"
```

#### 3. Frontend No Carga Datos

**Error:**
```
Network Error o CORS Error
```

**Solución:**
- Verifica que el backend esté ejecutándose
- Verifica la URL en `.env`
- Verifica que CORS esté configurado en `Program.cs`

#### 4. Tailwind CSS No Se Aplica

**Solución:**
```bash
# Verificar vite.config.ts
# Debe tener: import tailwindcss from '@tailwindcss/vite'

# Verificar index.css
# Debe tener: @import "tailwindcss";

# Limpiar caché
rm -rf node_modules/.vite
npm run dev
```

#### 5. Error al Compilar Backend

**Error:**
```
The type or namespace name could not be found
```

**Solución:**
```bash
# Restaurar paquetes
dotnet restore

# Limpiar y recompilar
dotnet clean
dotnet build
```

### Logs y Debugging

#### Backend
```bash
# Ver logs detallados
dotnet run --verbosity detailed

# Ver logs en tiempo real
dotnet watch run
```

#### Frontend
```bash
# Ver logs del build
npm run dev -- --debug

# Abrir DevTools en el navegador
# F12 → Console
```

---

## 📚 Scripts Útiles

### Backend

```bash
# Restaurar dependencias
dotnet restore

# Compilar
dotnet build

# Ejecutar
dotnet run

# Ejecutar con hot reload
dotnet watch run

# Limpiar build
dotnet clean

# Publicar para producción
dotnet publish -c Release
```

### Frontend

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Compilar para producción
npm run build

# Preview de producción
npm run preview

# Limpiar node_modules
rm -rf node_modules
npm install
```

### Base de Datos

```sql
-- Resetear base de datos
USE master;
DROP DATABASE IF EXISTS PowerMasBeneficiarios;
-- Luego ejecutar scripts nuevamente

-- Ver beneficiarios
USE PowerMasBeneficiarios;
SELECT * FROM Beneficiario;

-- Ver documentos
SELECT * FROM DocumentoIdentidad;

-- Ejecutar SP manualmente
EXEC SP_Beneficiario_GetAll;
```

---

## 🔒 Seguridad

### Implementaciones de Seguridad

- ✅ Prepared statements (Dapper) - Prevención SQL Injection
- ✅ Validación en múltiples capas (cliente, servidor, BD)
- ✅ CORS configurado para orígenes específicos
- ✅ Validación de tipos de datos
- ✅ Manejo seguro de errores
- ✅ Constraints en base de datos

### Recomendaciones para Producción

1. **Cambiar credenciales de base de datos**
2. **Usar HTTPS**
3. **Implementar autenticación y autorización**
4. **Configurar CORS solo para dominios confiables**
5. **Encriptar datos sensibles**
6. **Implementar rate limiting**
7. **Usar variables de entorno para secrets**

---

## 📈 Performance

### Optimizaciones Implementadas

- ✅ Stored Procedures para operaciones de BD
- ✅ Async/Await en todas las operaciones
- ✅ Índices en campos frecuentemente consultados
- ✅ Lazy loading de relaciones
- ✅ Paginación preparada para grandes volúmenes
- ✅ Dapper para lecturas rápidas

---

## 🧪 Testing

### Ejecutar Tests (Futuro)

```bash
# Backend
dotnet test

# Frontend
npm run test
```

---

## 📞 Contacto

**PowerMas**
- 🌐 Website: [www.powermas.com.pe](https://www.powermas.com.pe)
- 📧 Email: Via plataforma de evaluación
- 📍 Dirección: Av. Javier Prado Este 560 piso 23 Oficina 2302, San Isidro, Lima

---

## 📄 Licencia

Este proyecto fue desarrollado como caso de evaluación para practicante Full Stack Developer.

**Desarrollado con ❤️ por PowerMas - Enero 2026**

---

## 🎯 Próximos Pasos

Después de tener el sistema funcionando, puedes:

1. ✅ Explorar la API con Swagger
2. ✅ Crear nuevos beneficiarios
3. ✅ Probar las validaciones
4. ✅ Filtrar por diferentes países
5. ✅ Revisar el código para aprender Clean Architecture
6. ✅ Extender con nuevas funcionalidades

---

**¿Necesitas ayuda? Revisa la sección [Troubleshooting](#-troubleshooting) o contacta al equipo.**
