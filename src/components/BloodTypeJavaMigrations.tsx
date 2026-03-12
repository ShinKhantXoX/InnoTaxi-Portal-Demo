import { BloodTypeMigrationPage, MigrationItem, MigLangConfig } from "./BloodTypeMigrationPage";

const lang: MigLangConfig = {
  key: "java",
  label: "Java",
  shortLabel: "J",
  color: "#f89820",
  bg: "#fffbeb",
  fileName: "db/migration/V*.java",
  subtitle: "Flyway SQL migrations & JPA entity mappings",
};

const migrations: MigrationItem[] = [
  {
    label: "Create blood_types Table",
    tag: "SCHEMA",
    tagColor: "#e53935",
    tagBg: "#fef2f2",
    category: "schema",
    mysql: `-- Java / Flyway Migration (MySQL)
-- File: V1__Create_blood_types_table.sql
-- Location: src/main/resources/db/migration/

CREATE TABLE blood_types (
    id          INT           NOT NULL AUTO_INCREMENT,
    code        VARCHAR(5)    NOT NULL,
    name        VARCHAR(50)   NOT NULL,
    rh_factor   ENUM('POSITIVE', 'NEGATIVE') NOT NULL,
    population_percent DECIMAL(5,2) NOT NULL DEFAULT 0,
    status      ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
    created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
                              ON UPDATE CURRENT_TIMESTAMP,
    deleted_at  TIMESTAMP     NULL,

    PRIMARY KEY (id),
    UNIQUE KEY uk_blood_types_code (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- JPA Entity (for reference):
-- @Entity
-- @Table(name = "blood_types")
-- public class BloodType {
--     @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
--     private Integer id;
--     @Column(length = 5, unique = true, nullable = false)
--     private String code;
--     @Column(length = 50, nullable = false)
--     private String name;
--     @Enumerated(EnumType.STRING)
--     @Column(name = "rh_factor", nullable = false)
--     private RhFactor rhFactor;
--     @Column(name = "population_percent", precision = 5, scale = 2)
--     private BigDecimal populationPercent;
--     @Enumerated(EnumType.STRING)
--     private Status status;
-- }`,
    postgresql: `-- Java / Flyway Migration (PostgreSQL)
-- File: V1__Create_blood_types_table.sql
-- Location: src/main/resources/db/migration/

-- Create ENUM types
CREATE TYPE rh_factor_enum AS ENUM ('POSITIVE', 'NEGATIVE');
CREATE TYPE status_enum AS ENUM ('ACTIVE', 'INACTIVE');

CREATE TABLE blood_types (
    id                  SERIAL        PRIMARY KEY,
    code                VARCHAR(5)    NOT NULL UNIQUE,
    name                VARCHAR(50)   NOT NULL,
    rh_factor           rh_factor_enum NOT NULL,
    population_percent  NUMERIC(5,2)  NOT NULL DEFAULT 0,
    status              status_enum   NOT NULL DEFAULT 'ACTIVE',
    created_at          TIMESTAMP     NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMP     NOT NULL DEFAULT NOW(),
    deleted_at          TIMESTAMP     NULL
);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER blood_types_updated_at
    BEFORE UPDATE ON blood_types
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- JPA Entity (for reference):
-- @Entity
-- @Table(name = "blood_types")
-- public class BloodType {
--     @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
--     private Integer id;
--     @Column(length = 5, unique = true, nullable = false)
--     private String code;
-- }`,
  },
  {
    label: "Create blood_type_donations Table",
    tag: "SCHEMA",
    tagColor: "#1d4ed8",
    tagBg: "#eff6ff",
    category: "schema",
    mysql: `-- Java / Flyway Migration (MySQL)
-- File: V2__Create_blood_type_donations_table.sql

CREATE TABLE blood_type_donations (
    id                INT       NOT NULL AUTO_INCREMENT,
    blood_type_id     INT       NOT NULL,
    can_donate_to_id  INT       NOT NULL,
    created_at        TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    INDEX idx_donations_blood_type (blood_type_id),
    INDEX idx_donations_donate_to (can_donate_to_id),

    CONSTRAINT fk_donations_blood_type
        FOREIGN KEY (blood_type_id) REFERENCES blood_types(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_donations_donate_to
        FOREIGN KEY (can_donate_to_id) REFERENCES blood_types(id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
    postgresql: `-- Java / Flyway Migration (PostgreSQL)
-- File: V2__Create_blood_type_donations_table.sql

CREATE TABLE blood_type_donations (
    id                SERIAL    PRIMARY KEY,
    blood_type_id     INT       NOT NULL,
    can_donate_to_id  INT       NOT NULL,
    created_at        TIMESTAMP NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_donations_blood_type
        FOREIGN KEY (blood_type_id) REFERENCES blood_types(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_donations_donate_to
        FOREIGN KEY (can_donate_to_id) REFERENCES blood_types(id)
        ON DELETE CASCADE
);

CREATE INDEX idx_donations_blood_type ON blood_type_donations(blood_type_id);
CREATE INDEX idx_donations_donate_to ON blood_type_donations(can_donate_to_id);`,
  },
  {
    label: "Create blood_type_acceptances Table",
    tag: "SCHEMA",
    tagColor: "#15803d",
    tagBg: "#f0fdf4",
    category: "schema",
    mysql: `-- Java / Flyway Migration (MySQL)
-- File: V3__Create_blood_type_acceptances_table.sql

CREATE TABLE blood_type_acceptances (
    id                  INT       NOT NULL AUTO_INCREMENT,
    blood_type_id       INT       NOT NULL,
    can_accept_from_id  INT       NOT NULL,
    created_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    INDEX idx_acceptances_blood_type (blood_type_id),
    INDEX idx_acceptances_accept_from (can_accept_from_id),

    CONSTRAINT fk_acceptances_blood_type
        FOREIGN KEY (blood_type_id) REFERENCES blood_types(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_acceptances_accept_from
        FOREIGN KEY (can_accept_from_id) REFERENCES blood_types(id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
    postgresql: `-- Java / Flyway Migration (PostgreSQL)
-- File: V3__Create_blood_type_acceptances_table.sql

CREATE TABLE blood_type_acceptances (
    id                  SERIAL    PRIMARY KEY,
    blood_type_id       INT       NOT NULL,
    can_accept_from_id  INT       NOT NULL,
    created_at          TIMESTAMP NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_acceptances_blood_type
        FOREIGN KEY (blood_type_id) REFERENCES blood_types(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_acceptances_accept_from
        FOREIGN KEY (can_accept_from_id) REFERENCES blood_types(id)
        ON DELETE CASCADE
);

CREATE INDEX idx_acceptances_blood_type ON blood_type_acceptances(blood_type_id);
CREATE INDEX idx_acceptances_accept_from ON blood_type_acceptances(can_accept_from_id);`,
  },
  {
    label: "Create drivers Table",
    tag: "SCHEMA",
    tagColor: "#9333ea",
    tagBg: "#faf5ff",
    category: "schema",
    mysql: `-- Java / Flyway Migration (MySQL)
-- File: V4__Create_drivers_table.sql

CREATE TABLE drivers (
    id              INT          NOT NULL AUTO_INCREMENT,
    name            VARCHAR(100) NOT NULL,
    phone           VARCHAR(20)  NULL,
    blood_type_id   INT          NULL,
    license_number  VARCHAR(50)  NULL,
    status          ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
    created_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
                                 ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uk_drivers_phone (phone),
    UNIQUE KEY uk_drivers_license (license_number),
    INDEX idx_drivers_blood_type (blood_type_id),

    CONSTRAINT fk_drivers_blood_type
        FOREIGN KEY (blood_type_id) REFERENCES blood_types(id)
        ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
    postgresql: `-- Java / Flyway Migration (PostgreSQL)
-- File: V4__Create_drivers_table.sql

CREATE TABLE drivers (
    id              SERIAL       PRIMARY KEY,
    name            VARCHAR(100) NOT NULL,
    phone           VARCHAR(20)  NULL UNIQUE,
    blood_type_id   INT          NULL,
    license_number  VARCHAR(50)  NULL UNIQUE,
    status          status_enum  NOT NULL DEFAULT 'ACTIVE',
    created_at      TIMESTAMP    NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP    NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_drivers_blood_type
        FOREIGN KEY (blood_type_id) REFERENCES blood_types(id)
        ON DELETE SET NULL
);

CREATE INDEX idx_drivers_blood_type ON drivers(blood_type_id);

CREATE TRIGGER drivers_updated_at
    BEFORE UPDATE ON drivers
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();`,
  },
  {
    label: "Create customers Table",
    tag: "SCHEMA",
    tagColor: "#ea580c",
    tagBg: "#fff7ed",
    category: "schema",
    mysql: `-- Java / Flyway Migration (MySQL)
-- File: V5__Create_customers_table.sql

CREATE TABLE customers (
    id              INT          NOT NULL AUTO_INCREMENT,
    name            VARCHAR(100) NOT NULL,
    phone           VARCHAR(20)  NULL,
    email           VARCHAR(100) NULL,
    blood_type_id   INT          NULL,
    status          ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
    created_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
                                 ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uk_customers_phone (phone),
    INDEX idx_customers_blood_type (blood_type_id),

    CONSTRAINT fk_customers_blood_type
        FOREIGN KEY (blood_type_id) REFERENCES blood_types(id)
        ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
    postgresql: `-- Java / Flyway Migration (PostgreSQL)
-- File: V5__Create_customers_table.sql

CREATE TABLE customers (
    id              SERIAL       PRIMARY KEY,
    name            VARCHAR(100) NOT NULL,
    phone           VARCHAR(20)  NULL UNIQUE,
    email           VARCHAR(100) NULL,
    blood_type_id   INT          NULL,
    status          status_enum  NOT NULL DEFAULT 'ACTIVE',
    created_at      TIMESTAMP    NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP    NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_customers_blood_type
        FOREIGN KEY (blood_type_id) REFERENCES blood_types(id)
        ON DELETE SET NULL
);

CREATE INDEX idx_customers_blood_type ON customers(blood_type_id);

CREATE TRIGGER customers_updated_at
    BEFORE UPDATE ON customers
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();`,
  },
  {
    label: "Seed Blood Types Data",
    tag: "SEEDER",
    tagColor: "#0891b2",
    tagBg: "#ecfeff",
    category: "seed",
    mysql: `-- Java / Flyway Migration (MySQL)
-- File: V6__Seed_blood_types_data.sql

INSERT INTO blood_types (id, code, name, rh_factor, population_percent, status) VALUES
    (1, 'A+',  'A Positive',  'POSITIVE', 25.5, 'ACTIVE'),
    (2, 'A-',  'A Negative',  'NEGATIVE', 1.5,  'ACTIVE'),
    (3, 'B+',  'B Positive',  'POSITIVE', 30.5, 'ACTIVE'),
    (4, 'B-',  'B Negative',  'NEGATIVE', 1.0,  'ACTIVE'),
    (5, 'AB+', 'AB Positive', 'POSITIVE', 5.0,  'ACTIVE'),
    (6, 'AB-', 'AB Negative', 'NEGATIVE', 0.5,  'ACTIVE'),
    (7, 'O+',  'O Positive',  'POSITIVE', 33.0, 'ACTIVE'),
    (8, 'O-',  'O Negative',  'NEGATIVE', 3.0,  'ACTIVE');

-- Donation compatibility
INSERT INTO blood_type_donations (blood_type_id, can_donate_to_id) VALUES
    (1, 1), (1, 5),          -- A+ -> A+, AB+
    (2, 1), (2, 2),          -- A- -> A+, A-
    (2, 5), (2, 6),          -- A- -> AB+, AB-
    (8, 1), (8, 2),          -- O- (Universal Donor)
    (8, 3), (8, 4),
    (8, 5), (8, 6),
    (8, 7), (8, 8);

-- Java CommandLineRunner (alternative approach):
-- @Component
-- public class BloodTypeSeeder implements CommandLineRunner {
--     @Autowired private BloodTypeRepository repo;
--
--     @Override
--     public void run(String... args) {
--         if (repo.count() == 0) {
--             repo.saveAll(List.of(
--                 new BloodType("A+", "A Positive", RhFactor.POSITIVE, 25.5),
--                 new BloodType("O-", "O Negative", RhFactor.NEGATIVE, 3.0)
--                 // ... all 8 types
--             ));
--         }
--     }
-- }`,
    postgresql: `-- Java / Flyway Migration (PostgreSQL)
-- File: V6__Seed_blood_types_data.sql

INSERT INTO blood_types (id, code, name, rh_factor, population_percent, status) VALUES
    (1, 'A+',  'A Positive',  'POSITIVE', 25.5, 'ACTIVE'),
    (2, 'A-',  'A Negative',  'NEGATIVE', 1.5,  'ACTIVE'),
    (3, 'B+',  'B Positive',  'POSITIVE', 30.5, 'ACTIVE'),
    (4, 'B-',  'B Negative',  'NEGATIVE', 1.0,  'ACTIVE'),
    (5, 'AB+', 'AB Positive', 'POSITIVE', 5.0,  'ACTIVE'),
    (6, 'AB-', 'AB Negative', 'NEGATIVE', 0.5,  'ACTIVE'),
    (7, 'O+',  'O Positive',  'POSITIVE', 33.0, 'ACTIVE'),
    (8, 'O-',  'O Negative',  'NEGATIVE', 3.0,  'ACTIVE');

-- Reset sequence
SELECT setval('blood_types_id_seq', 8);

-- Donation compatibility
INSERT INTO blood_type_donations (blood_type_id, can_donate_to_id) VALUES
    (1, 1), (1, 5),
    (2, 1), (2, 2),
    (2, 5), (2, 6),
    (8, 1), (8, 2),
    (8, 3), (8, 4),
    (8, 5), (8, 6),
    (8, 7), (8, 8);

-- Spring Boot CommandLineRunner (alternative approach):
-- @Component
-- public class BloodTypeSeeder implements CommandLineRunner {
--     @Autowired private BloodTypeRepository repo;
--     @Override
--     public void run(String... args) {
--         if (repo.count() == 0) { /* seed data */ }
--     }
-- }`,
  },
];

export function BloodTypeJavaMigrations() {
  return <BloodTypeMigrationPage lang={lang} migrations={migrations} />;
}
