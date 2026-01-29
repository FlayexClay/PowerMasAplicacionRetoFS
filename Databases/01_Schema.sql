-- =============================================
-- Script: Creación de Base de Datos y Tablas
-- Sistema: Gestión de Beneficiarios - PowerMas
-- Fecha: Enero 2026
-- =============================================

USE master;
GO

-- Crear la base de datos si no existe
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'PowerMasBeneficiarios')
BEGIN
    CREATE DATABASE PowerMasBeneficiarios;
    PRINT 'Base de datos PowerMasBeneficiarios creada exitosamente.';
END
ELSE
BEGIN
    PRINT 'La base de datos PowerMasBeneficiarios ya existe.';
END
GO

USE PowerMasBeneficiarios;
GO

-- =============================================
-- Tabla: DocumentoIdentidad
-- =============================================
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[DocumentoIdentidad]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[DocumentoIdentidad]
    (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [Nombre] VARCHAR(50) NOT NULL,
        [Abreviatura] VARCHAR(10) NOT NULL,
        [Pais] VARCHAR(50) NOT NULL,
        [Longitud] INT NOT NULL,
        [SoloNumeros] BIT NOT NULL DEFAULT 1,
        [Activo] BIT NOT NULL DEFAULT 1,
        CONSTRAINT [PK_DocumentoIdentidad] PRIMARY KEY CLUSTERED ([Id] ASC)
    );
    
    PRINT 'Tabla DocumentoIdentidad creada exitosamente.';
END
GO

-- =============================================
-- Tabla: Beneficiario
-- =============================================
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Beneficiario]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Beneficiario]
    (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [Nombres] VARCHAR(100) NOT NULL,
        [Apellidos] VARCHAR(100) NOT NULL,
        [DocumentoIdentidadId] INT NOT NULL,
        [NumeroDocumento] VARCHAR(20) NOT NULL,
        [FechaNacimiento] DATE NOT NULL,
        [Sexo] CHAR(1) NOT NULL,
        CONSTRAINT [PK_Beneficiario] PRIMARY KEY CLUSTERED ([Id] ASC),
        CONSTRAINT [FK_Beneficiario_DocumentoIdentidad] 
            FOREIGN KEY ([DocumentoIdentidadId]) 
            REFERENCES [dbo].[DocumentoIdentidad]([Id]),
        CONSTRAINT [CK_Beneficiario_Sexo] CHECK ([Sexo] IN ('M', 'F'))
    );
    
    -- Índice único para evitar duplicados de documento
    CREATE UNIQUE NONCLUSTERED INDEX [IX_Beneficiario_Documento_Unique]
        ON [dbo].[Beneficiario] ([DocumentoIdentidadId], [NumeroDocumento]);
    
    PRINT 'Tabla Beneficiario creada exitosamente.';
END
GO

PRINT 'Script de creación de esquema completado.';
GO
