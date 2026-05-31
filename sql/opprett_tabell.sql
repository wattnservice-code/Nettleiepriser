-- Kjør dette i Fabric SQL Analytics Endpoint (eller Warehouse)
-- før du starter appen.

CREATE TABLE dbo.nettleiepriser (
    id                        INT           NOT NULL IDENTITY(1,1),
    nettselskap               NVARCHAR(200) NOT NULL,
    prisomrade                NVARCHAR(50)  NOT NULL DEFAULT '',
    fastledd_kr_mnd           DECIMAL(10,2) NOT NULL DEFAULT 0,
    energiledd_dag_ore_kwh    DECIMAL(10,4) NOT NULL DEFAULT 0,
    energiledd_natt_ore_kwh   DECIMAL(10,4) NOT NULL DEFAULT 0,
    gyldig_fra                DATE          NOT NULL,
    gyldig_til                DATE          NULL,
    opprettet_av              NVARCHAR(200) NOT NULL DEFAULT '',
    opprettet_tidspunkt       DATETIME2     NOT NULL DEFAULT GETUTCDATE(),
    oppdatert_tidspunkt       DATETIME2     NOT NULL DEFAULT GETUTCDATE()
);
