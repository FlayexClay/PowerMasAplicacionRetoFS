-- =============================================
-- Script: Stored Procedures - Beneficiario
-- Sistema: Gestión de Beneficiarios - PowerMas
-- Fecha: Enero 2026
-- =============================================

USE PowerMasBeneficiarios;
GO

-- =============================================
-- SP: Obtener todos los beneficiarios
-- =============================================
IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[SP_Beneficiario_GetAll]') AND type in (N'P', N'PC'))
    DROP PROCEDURE [dbo].[SP_Beneficiario_GetAll];
GO

CREATE PROCEDURE [dbo].[SP_Beneficiario_GetAll]
AS
BEGIN
    SET NOCOUNT ON;
    
    SELECT 
        b.Id,
        b.Nombres,
        b.Apellidos,
        b.DocumentoIdentidadId,
        b.NumeroDocumento,
        b.FechaNacimiento,
        b.Sexo,
        -- Datos del documento (para el split en Dapper)
        d.Id AS DocumentoId,
        d.Nombre,
        d.Abreviatura,
        d.Pais,
        d.Longitud,
        d.SoloNumeros,
        d.Activo
    FROM Beneficiario b
    INNER JOIN DocumentoIdentidad d ON b.DocumentoIdentidadId = d.Id
    ORDER BY b.Apellidos, b.Nombres;
END
GO

PRINT 'SP_Beneficiario_GetAll creado exitosamente.';
GO

-- =============================================
-- SP: Obtener beneficiario por ID
-- =============================================
IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[SP_Beneficiario_GetById]') AND type in (N'P', N'PC'))
    DROP PROCEDURE [dbo].[SP_Beneficiario_GetById];
GO

CREATE PROCEDURE [dbo].[SP_Beneficiario_GetById]
    @Id INT
AS
BEGIN
    SET NOCOUNT ON;
    
    SELECT 
        b.Id,
        b.Nombres,
        b.Apellidos,
        b.DocumentoIdentidadId,
        b.NumeroDocumento,
        b.FechaNacimiento,
        b.Sexo,
        -- Datos del documento (para el split en Dapper)
        d.Id AS DocumentoId,
        d.Nombre,
        d.Abreviatura,
        d.Pais,
        d.Longitud,
        d.SoloNumeros,
        d.Activo
    FROM Beneficiario b
    INNER JOIN DocumentoIdentidad d ON b.DocumentoIdentidadId = d.Id
    WHERE b.Id = @Id;
END
GO

PRINT 'SP_Beneficiario_GetById creado exitosamente.';
GO

-- =============================================
-- SP: Crear beneficiario
-- =============================================
IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[SP_Beneficiario_Create]') AND type in (N'P', N'PC'))
    DROP PROCEDURE [dbo].[SP_Beneficiario_Create];
GO

CREATE PROCEDURE [dbo].[SP_Beneficiario_Create]
    @Nombres VARCHAR(100),
    @Apellidos VARCHAR(100),
    @DocumentoIdentidadId INT,
    @NumeroDocumento VARCHAR(20),
    @FechaNacimiento DATE,
    @Sexo CHAR(1)
AS
BEGIN
    SET NOCOUNT ON;
    
    BEGIN TRY
        BEGIN TRANSACTION;
        
        -- Validar que el tipo de documento existe y está activo
        IF NOT EXISTS (SELECT 1 FROM DocumentoIdentidad WHERE Id = @DocumentoIdentidadId AND Activo = 1)
        BEGIN
            RAISERROR('El tipo de documento no existe o no está activo.', 16, 1);
            RETURN;
        END
        
        -- Insertar el beneficiario
        INSERT INTO Beneficiario (Nombres, Apellidos, DocumentoIdentidadId, NumeroDocumento, FechaNacimiento, Sexo)
        VALUES (@Nombres, @Apellidos, @DocumentoIdentidadId, @NumeroDocumento, @FechaNacimiento, @Sexo);
        
        DECLARE @NewId INT = SCOPE_IDENTITY();
        
        COMMIT TRANSACTION;
        
        -- Retornar el ID del nuevo registro
        SELECT @NewId AS Id;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;
        
        THROW;
    END CATCH
END
GO

PRINT 'SP_Beneficiario_Create creado exitosamente.';
GO

-- =============================================
-- SP: Actualizar beneficiario
-- =============================================
IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[SP_Beneficiario_Update]') AND type in (N'P', N'PC'))
    DROP PROCEDURE [dbo].[SP_Beneficiario_Update];
GO

CREATE PROCEDURE [dbo].[SP_Beneficiario_Update]
    @Id INT,
    @Nombres VARCHAR(100),
    @Apellidos VARCHAR(100),
    @DocumentoIdentidadId INT,
    @NumeroDocumento VARCHAR(20),
    @FechaNacimiento DATE,
    @Sexo CHAR(1)
AS
BEGIN
    SET NOCOUNT ON;
    
    BEGIN TRY
        BEGIN TRANSACTION;
        
        -- Validar que el beneficiario existe
        IF NOT EXISTS (SELECT 1 FROM Beneficiario WHERE Id = @Id)
        BEGIN
            RAISERROR('El beneficiario no existe.', 16, 1);
            RETURN;
        END
        
        -- Validar que el tipo de documento existe y está activo
        IF NOT EXISTS (SELECT 1 FROM DocumentoIdentidad WHERE Id = @DocumentoIdentidadId AND Activo = 1)
        BEGIN
            RAISERROR('El tipo de documento no existe o no está activo.', 16, 1);
            RETURN;
        END
        
        -- Actualizar el beneficiario
        UPDATE Beneficiario
        SET 
            Nombres = @Nombres,
            Apellidos = @Apellidos,
            DocumentoIdentidadId = @DocumentoIdentidadId,
            NumeroDocumento = @NumeroDocumento,
            FechaNacimiento = @FechaNacimiento,
            Sexo = @Sexo
        WHERE Id = @Id;
        
        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;
        
        THROW;
    END CATCH
END
GO

PRINT 'SP_Beneficiario_Update creado exitosamente.';
GO

-- =============================================
-- SP: Eliminar beneficiario
-- =============================================
IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[SP_Beneficiario_Delete]') AND type in (N'P', N'PC'))
    DROP PROCEDURE [dbo].[SP_Beneficiario_Delete];
GO

CREATE PROCEDURE [dbo].[SP_Beneficiario_Delete]
    @Id INT
AS
BEGIN
    SET NOCOUNT ON;
    
    BEGIN TRY
        BEGIN TRANSACTION;
        
        -- Validar que el beneficiario existe
        IF NOT EXISTS (SELECT 1 FROM Beneficiario WHERE Id = @Id)
        BEGIN
            RAISERROR('El beneficiario no existe.', 16, 1);
            RETURN;
        END
        
        -- Eliminar el beneficiario
        DELETE FROM Beneficiario WHERE Id = @Id;
        
        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;
        
        THROW;
    END CATCH
END
GO

PRINT 'SP_Beneficiario_Delete creado exitosamente.';
GO

-- =============================================
-- SP: Verificar si existe documento duplicado
-- =============================================
IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[SP_Beneficiario_ExisteDocumento]') AND type in (N'P', N'PC'))
    DROP PROCEDURE [dbo].[SP_Beneficiario_ExisteDocumento];
GO

CREATE PROCEDURE [dbo].[SP_Beneficiario_ExisteDocumento]
    @DocumentoIdentidadId INT,
    @NumeroDocumento VARCHAR(20),
    @ExcludeId INT = NULL
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @Existe BIT = 0;
    
    IF EXISTS (
        SELECT 1 
        FROM Beneficiario 
        WHERE DocumentoIdentidadId = @DocumentoIdentidadId 
        AND NumeroDocumento = @NumeroDocumento
        AND (@ExcludeId IS NULL OR Id != @ExcludeId)
    )
    BEGIN
        SET @Existe = 1;
    END
    
    SELECT @Existe AS Existe;
END
GO

PRINT 'SP_Beneficiario_ExisteDocumento creado exitosamente.';
GO

PRINT 'Stored Procedures de Beneficiario completados.';
GO
