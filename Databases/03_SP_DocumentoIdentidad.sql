-- =============================================
-- Script: Stored Procedures - DocumentoIdentidad
-- Sistema: Gestión de Beneficiarios - PowerMas
-- Fecha: Enero 2026
-- =============================================

USE PowerMasBeneficiarios;
GO

-- =============================================
-- SP: Obtener todos los documentos de identidad
-- =============================================
IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[SP_DocumentoIdentidad_GetAll]') AND type in (N'P', N'PC'))
    DROP PROCEDURE [dbo].[SP_DocumentoIdentidad_GetAll];
GO

CREATE PROCEDURE [dbo].[SP_DocumentoIdentidad_GetAll]
AS
BEGIN
    SET NOCOUNT ON;
    
    SELECT 
        Id,
        Nombre,
        Abreviatura,
        Pais,
        Longitud,
        SoloNumeros,
        Activo
    FROM DocumentoIdentidad
    ORDER BY Pais, Nombre;
END
GO

PRINT 'SP_DocumentoIdentidad_GetAll creado exitosamente.';
GO

-- =============================================
-- SP: Obtener solo documentos activos
-- =============================================
IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[SP_DocumentoIdentidad_GetActivos]') AND type in (N'P', N'PC'))
    DROP PROCEDURE [dbo].[SP_DocumentoIdentidad_GetActivos];
GO

CREATE PROCEDURE [dbo].[SP_DocumentoIdentidad_GetActivos]
AS
BEGIN
    SET NOCOUNT ON;
    
    SELECT 
        Id,
        Nombre,
        Abreviatura,
        Pais,
        Longitud,
        SoloNumeros,
        Activo
    FROM DocumentoIdentidad
    WHERE Activo = 1
    ORDER BY Pais, Nombre;
END
GO

PRINT 'SP_DocumentoIdentidad_GetActivos creado exitosamente.';
GO

-- =============================================
-- SP: Obtener documento por ID
-- =============================================
IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[SP_DocumentoIdentidad_GetById]') AND type in (N'P', N'PC'))
    DROP PROCEDURE [dbo].[SP_DocumentoIdentidad_GetById];
GO

CREATE PROCEDURE [dbo].[SP_DocumentoIdentidad_GetById]
    @Id INT
AS
BEGIN
    SET NOCOUNT ON;
    
    SELECT 
        Id,
        Nombre,
        Abreviatura,
        Pais,
        Longitud,
        SoloNumeros,
        Activo
    FROM DocumentoIdentidad
    WHERE Id = @Id;
END
GO

PRINT 'SP_DocumentoIdentidad_GetById creado exitosamente.';
GO

PRINT 'Stored Procedures de DocumentoIdentidad completados.';
GO
