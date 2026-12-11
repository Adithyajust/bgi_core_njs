SET NOCOUNT ON;
SET XACT_ABORT ON;

BEGIN TRY
  BEGIN TRANSACTION;

  IF OBJECT_ID(N'dbo.roles', N'U') IS NULL
    THROW 55401, 'Tabel dbo.roles belum tersedia.', 1;

  IF OBJECT_ID(N'dbo.sidebar_routes', N'U') IS NULL
    THROW 55402, 'Tabel dbo.sidebar_routes belum tersedia.', 1;

  IF OBJECT_ID(N'dbo.role_sidebar_routes', N'U') IS NULL
    THROW 55403, 'Tabel dbo.role_sidebar_routes belum tersedia.', 1;

  DECLARE @routeId INT;

  SELECT @routeId = id
  FROM dbo.sidebar_routes
  WHERE href = '/rpl_terjadwal';

  IF @routeId IS NULL
    THROW 55404, 'Menu RPL Terjadwal tidak ditemukan.', 1;

  -- Tambahkan permission PROJECT MANAGER (role_code PROJECT MANAGER atau PROJECT_MANAGER)
  ;WITH pm_roles AS (
    SELECT id AS role_id
    FROM dbo.roles
    WHERE is_active = 1
      AND UPPER(REPLACE(REPLACE(LTRIM(RTRIM(role_code)), ' ', '_'), '-', '_')) IN ('PROJECT_MANAGER', 'PROJECT MANAGER')
  )
  MERGE dbo.role_sidebar_routes WITH (HOLDLOCK) AS target
  USING pm_roles AS source
    ON target.role_id = source.role_id
   AND target.sidebar_route_id = @routeId
  WHEN MATCHED THEN
    UPDATE SET
      target.can_view = 1,
      target.can_create = 1,
      target.can_update = 1,
      target.can_delete = 1,
      target.updated_at = SYSDATETIME()
  WHEN NOT MATCHED THEN
    INSERT (
      role_id, sidebar_route_id, can_view, can_create, can_update, can_delete
    )
    VALUES (
      source.role_id, @routeId, 1, 1, 1, 1
    );

  -- Verifikasi
  IF NOT EXISTS (
    SELECT 1
    FROM dbo.role_sidebar_routes permission
    INNER JOIN dbo.roles role ON role.id = permission.role_id
    WHERE permission.sidebar_route_id = @routeId
      AND UPPER(REPLACE(REPLACE(LTRIM(RTRIM(role.role_code)), ' ', '_'), '-', '_')) IN ('PROJECT_MANAGER', 'PROJECT MANAGER')
      AND permission.can_view = 1
  )
    THROW 55405, 'Role PROJECT MANAGER aktif tidak ditemukan atau permission gagal dibuat.', 1;

  COMMIT TRANSACTION;
END TRY
BEGIN CATCH
  IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
  THROW;
END CATCH;