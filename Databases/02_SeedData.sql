-- =============================================
-- Script: Datos Iniciales (Seed Data)
-- Sistema: Gestión de Beneficiarios - PowerMas
-- Fecha: Enero 2026
-- =============================================

USE PowerMasBeneficiarios;
GO

-- =============================================
-- Insertar Documentos de Identidad
-- =============================================
PRINT 'Insertando documentos de identidad...';

-- Verificar si ya existen datos
IF NOT EXISTS (SELECT 1 FROM DocumentoIdentidad)
BEGIN
    SET IDENTITY_INSERT DocumentoIdentidad ON;

    INSERT INTO DocumentoIdentidad (Id, Nombre, Abreviatura, Pais, Longitud, SoloNumeros, Activo)
    VALUES
        -- Perú
        (1, 'Documento Nacional de Identidad', 'DNI', 'Perú', 8, 1, 1),
        (2, 'Carnet de Extranjería', 'CE', 'Perú', 12, 0, 1),
        (3, 'Pasaporte', 'PAS', 'Perú', 12, 0, 1),
        
        -- Colombia
        (4, 'Cédula de Ciudadanía', 'CC', 'Colombia', 10, 1, 1),
        (5, 'Cédula de Extranjería', 'CE', 'Colombia', 7, 1, 1),
        (6, 'Pasaporte', 'PAS', 'Colombia', 9, 0, 1),
        
        -- Chile
        (7, 'Cédula de Identidad', 'RUT', 'Chile', 9, 0, 1),
        (8, 'Pasaporte', 'PAS', 'Chile', 9, 0, 1),
        
        -- Ecuador
        (9, 'Cédula de Identidad', 'CI', 'Ecuador', 10, 1, 1),
        (10, 'Pasaporte', 'PAS', 'Ecuador', 9, 0, 1),
        
        -- Argentina
        (11, 'Documento Nacional de Identidad', 'DNI', 'Argentina', 8, 1, 1),
        (12, 'Pasaporte', 'PAS', 'Argentina', 9, 0, 1),
        
        -- Bolivia
        (13, 'Carnet de Identidad', 'CI', 'Bolivia', 8, 1, 1),
        (14, 'Pasaporte', 'PAS', 'Bolivia', 9, 0, 1),
        
        -- México
        (15, 'Clave Única de Registro de Población', 'CURP', 'México', 18, 0, 1),
        (16, 'Pasaporte', 'PAS', 'México', 9, 0, 1);

    SET IDENTITY_INSERT DocumentoIdentidad OFF;
    
    PRINT 'Documentos de identidad insertados: 16 registros';
END
ELSE
BEGIN
    PRINT 'Los documentos de identidad ya existen. Omitiendo inserción.';
END
GO

-- =============================================
-- Insertar Beneficiarios de Ejemplo
-- =============================================
PRINT 'Insertando beneficiarios de ejemplo...';

IF NOT EXISTS (SELECT 1 FROM Beneficiario)
BEGIN
    INSERT INTO Beneficiario (Nombres, Apellidos, DocumentoIdentidadId, NumeroDocumento, FechaNacimiento, Sexo)
    VALUES
        ('María Elena', 'García López', 1, '12345678', '1985-03-15', 'F'),
        ('Juan Carlos', 'Rodríguez Pérez', 1, '87654321', '1990-07-22', 'M'),
        ('Ana Sofía', 'Martínez Sánchez', 4, '1234567890', '1988-11-30', 'F'),
        ('Pedro Antonio', 'González Ramírez', 7, '123456789', '1982-05-18', 'M'),
        ('Laura Patricia', 'Hernández Torres', 9, '1234567890', '1995-09-10', 'F'),
        ('Carlos Alberto', 'López Méndez', 11, '12345678', '1987-12-25', 'M'),
        ('Valentina', 'Silva Costa', 13, '12345678', '1992-02-14', 'F'),
        ('Diego Alejandro', 'Vargas Flores', 15, 'VARD920314HDFRLG01', '1992-03-14', 'M');
    
    PRINT 'Beneficiarios de ejemplo insertados: 8 registros';
END
ELSE
BEGIN
    PRINT 'Ya existen beneficiarios. Omitiendo inserción.';
END
GO

PRINT 'Script de datos iniciales completado.';
GO
