import { BloodTypeMigrationPage, MigrationItem, MigLangConfig } from "./BloodTypeMigrationPage";

const lang: MigLangConfig = {
  key: "golang",
  label: "Golang",
  shortLabel: "Go",
  color: "#00add8",
  bg: "#ecfeff",
  fileName: "migrations/*.go",
  subtitle: "GORM AutoMigrate & golang-migrate SQL scripts",
};

const migrations: MigrationItem[] = [
  {
    label: "Create blood_types Table",
    tag: "SCHEMA",
    tagColor: "#e53935",
    tagBg: "#fef2f2",
    category: "schema",
    mysql: `// Golang - GORM Model + AutoMigrate (MySQL)
// File: models/blood_type.go

package models

import (
    "time"
    "gorm.io/gorm"
)

type RhFactor string
const (
    RhPositive RhFactor = "POSITIVE"
    RhNegative RhFactor = "NEGATIVE"
)

type Status string
const (
    StatusActive   Status = "ACTIVE"
    StatusInactive Status = "INACTIVE"
)

type BloodType struct {
    ID                uint            \`gorm:"primaryKey;autoIncrement" json:"id"\`
    Code              string          \`gorm:"type:varchar(5);uniqueIndex;not null" json:"code"\`
    Name              string          \`gorm:"type:varchar(50);not null" json:"name"\`
    RhFactor          RhFactor        \`gorm:"type:enum('POSITIVE','NEGATIVE');not null" json:"rh_factor"\`
    PopulationPercent float64         \`gorm:"type:decimal(5,2);not null;default:0" json:"population_percent"\`
    Status            Status          \`gorm:"type:enum('ACTIVE','INACTIVE');not null;default:'ACTIVE'" json:"status"\`
    CreatedAt         time.Time       \`gorm:"autoCreateTime" json:"created_at"\`
    UpdatedAt         time.Time       \`gorm:"autoUpdateTime" json:"updated_at"\`
    DeletedAt         gorm.DeletedAt  \`gorm:"index" json:"deleted_at"\`
}

func (BloodType) TableName() string {
    return "blood_types"
}

// AutoMigrate in main.go:
// db.AutoMigrate(&models.BloodType{})

// --- Alternative: golang-migrate SQL ---
// File: migrations/000001_create_blood_types_table.up.sql

// CREATE TABLE blood_types (
//     id                  INT          NOT NULL AUTO_INCREMENT PRIMARY KEY,
//     code                VARCHAR(5)   NOT NULL UNIQUE,
//     name                VARCHAR(50)  NOT NULL,
//     rh_factor           ENUM('POSITIVE', 'NEGATIVE') NOT NULL,
//     population_percent  DECIMAL(5,2) NOT NULL DEFAULT 0,
//     status              ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
//     created_at          TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
//     updated_at          TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
//                                      ON UPDATE CURRENT_TIMESTAMP,
//     deleted_at          TIMESTAMP    NULL,
//     INDEX idx_deleted_at (deleted_at)
// ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
    postgresql: `// Golang - GORM Model + AutoMigrate (PostgreSQL)
// File: models/blood_type.go

package models

import (
    "time"
    "gorm.io/gorm"
)

type RhFactor string
const (
    RhPositive RhFactor = "POSITIVE"
    RhNegative RhFactor = "NEGATIVE"
)

type Status string
const (
    StatusActive   Status = "ACTIVE"
    StatusInactive Status = "INACTIVE"
)

type BloodType struct {
    ID                uint            \`gorm:"primaryKey;autoIncrement" json:"id"\`
    Code              string          \`gorm:"type:varchar(5);uniqueIndex;not null" json:"code"\`
    Name              string          \`gorm:"type:varchar(50);not null" json:"name"\`
    RhFactor          RhFactor        \`gorm:"type:rh_factor_enum;not null" json:"rh_factor"\`
    PopulationPercent float64         \`gorm:"type:numeric(5,2);not null;default:0" json:"population_percent"\`
    Status            Status          \`gorm:"type:status_enum;not null;default:'ACTIVE'" json:"status"\`
    CreatedAt         time.Time       \`gorm:"autoCreateTime" json:"created_at"\`
    UpdatedAt         time.Time       \`gorm:"autoUpdateTime" json:"updated_at"\`
    DeletedAt         gorm.DeletedAt  \`gorm:"index" json:"deleted_at"\`
}

// Before AutoMigrate, create ENUM types:
// db.Exec("CREATE TYPE rh_factor_enum AS ENUM ('POSITIVE', 'NEGATIVE')")
// db.Exec("CREATE TYPE status_enum AS ENUM ('ACTIVE', 'INACTIVE')")
// db.AutoMigrate(&models.BloodType{})

// --- Alternative: golang-migrate SQL ---
// File: migrations/000001_create_blood_types_table.up.sql

// CREATE TYPE rh_factor_enum AS ENUM ('POSITIVE', 'NEGATIVE');
// CREATE TYPE status_enum AS ENUM ('ACTIVE', 'INACTIVE');
//
// CREATE TABLE blood_types (
//     id                  SERIAL       PRIMARY KEY,
//     code                VARCHAR(5)   NOT NULL UNIQUE,
//     name                VARCHAR(50)  NOT NULL,
//     rh_factor           rh_factor_enum NOT NULL,
//     population_percent  NUMERIC(5,2) NOT NULL DEFAULT 0,
//     status              status_enum  NOT NULL DEFAULT 'ACTIVE',
//     created_at          TIMESTAMP    NOT NULL DEFAULT NOW(),
//     updated_at          TIMESTAMP    NOT NULL DEFAULT NOW(),
//     deleted_at          TIMESTAMP    NULL
// );`,
  },
  {
    label: "Create blood_type_donations Table",
    tag: "SCHEMA",
    tagColor: "#1d4ed8",
    tagBg: "#eff6ff",
    category: "schema",
    mysql: `// Golang - GORM Model (MySQL)
// File: models/blood_type_donation.go

package models

import "time"

type BloodTypeDonation struct {
    ID             uint      \`gorm:"primaryKey;autoIncrement" json:"id"\`
    BloodTypeID    uint      \`gorm:"not null;index" json:"blood_type_id"\`
    CanDonateToID  uint      \`gorm:"not null;index" json:"can_donate_to_id"\`
    CreatedAt      time.Time \`gorm:"autoCreateTime" json:"created_at"\`

    // Associations
    BloodType   BloodType \`gorm:"foreignKey:BloodTypeID;constraint:OnDelete:CASCADE"\`
    CanDonateTo BloodType \`gorm:"foreignKey:CanDonateToID;constraint:OnDelete:CASCADE"\`
}

func (BloodTypeDonation) TableName() string {
    return "blood_type_donations"
}

// AutoMigrate:
// db.AutoMigrate(&models.BloodTypeDonation{})

// --- golang-migrate SQL ---
// CREATE TABLE blood_type_donations (
//     id                INT       NOT NULL AUTO_INCREMENT PRIMARY KEY,
//     blood_type_id     INT       NOT NULL,
//     can_donate_to_id  INT       NOT NULL,
//     created_at        TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
//     INDEX idx_donations_bt (blood_type_id),
//     INDEX idx_donations_dt (can_donate_to_id),
//     FOREIGN KEY (blood_type_id) REFERENCES blood_types(id) ON DELETE CASCADE,
//     FOREIGN KEY (can_donate_to_id) REFERENCES blood_types(id) ON DELETE CASCADE
// ) ENGINE=InnoDB;`,
    postgresql: `// Golang - GORM Model (PostgreSQL)
// File: models/blood_type_donation.go

package models

import "time"

type BloodTypeDonation struct {
    ID             uint      \`gorm:"primaryKey;autoIncrement" json:"id"\`
    BloodTypeID    uint      \`gorm:"not null;index" json:"blood_type_id"\`
    CanDonateToID  uint      \`gorm:"not null;index" json:"can_donate_to_id"\`
    CreatedAt      time.Time \`gorm:"autoCreateTime" json:"created_at"\`

    BloodType   BloodType \`gorm:"foreignKey:BloodTypeID;constraint:OnDelete:CASCADE"\`
    CanDonateTo BloodType \`gorm:"foreignKey:CanDonateToID;constraint:OnDelete:CASCADE"\`
}

func (BloodTypeDonation) TableName() string {
    return "blood_type_donations"
}

// --- golang-migrate SQL ---
// CREATE TABLE blood_type_donations (
//     id                SERIAL    PRIMARY KEY,
//     blood_type_id     INT       NOT NULL REFERENCES blood_types(id) ON DELETE CASCADE,
//     can_donate_to_id  INT       NOT NULL REFERENCES blood_types(id) ON DELETE CASCADE,
//     created_at        TIMESTAMP NOT NULL DEFAULT NOW()
// );
// CREATE INDEX idx_donations_bt ON blood_type_donations(blood_type_id);
// CREATE INDEX idx_donations_dt ON blood_type_donations(can_donate_to_id);`,
  },
  {
    label: "Create blood_type_acceptances Table",
    tag: "SCHEMA",
    tagColor: "#15803d",
    tagBg: "#f0fdf4",
    category: "schema",
    mysql: `// Golang - GORM Model (MySQL)
// File: models/blood_type_acceptance.go

package models

import "time"

type BloodTypeAcceptance struct {
    ID              uint      \`gorm:"primaryKey;autoIncrement" json:"id"\`
    BloodTypeID     uint      \`gorm:"not null;index" json:"blood_type_id"\`
    CanAcceptFromID uint      \`gorm:"not null;index" json:"can_accept_from_id"\`
    CreatedAt       time.Time \`gorm:"autoCreateTime" json:"created_at"\`

    BloodType     BloodType \`gorm:"foreignKey:BloodTypeID;constraint:OnDelete:CASCADE"\`
    CanAcceptFrom BloodType \`gorm:"foreignKey:CanAcceptFromID;constraint:OnDelete:CASCADE"\`
}

func (BloodTypeAcceptance) TableName() string {
    return "blood_type_acceptances"
}

// --- golang-migrate SQL ---
// CREATE TABLE blood_type_acceptances (
//     id                  INT       NOT NULL AUTO_INCREMENT PRIMARY KEY,
//     blood_type_id       INT       NOT NULL,
//     can_accept_from_id  INT       NOT NULL,
//     created_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
//     INDEX idx_acceptances_bt (blood_type_id),
//     INDEX idx_acceptances_af (can_accept_from_id),
//     FOREIGN KEY (blood_type_id) REFERENCES blood_types(id) ON DELETE CASCADE,
//     FOREIGN KEY (can_accept_from_id) REFERENCES blood_types(id) ON DELETE CASCADE
// ) ENGINE=InnoDB;`,
    postgresql: `// Golang - GORM Model (PostgreSQL)
// File: models/blood_type_acceptance.go

package models

import "time"

type BloodTypeAcceptance struct {
    ID              uint      \`gorm:"primaryKey;autoIncrement" json:"id"\`
    BloodTypeID     uint      \`gorm:"not null;index" json:"blood_type_id"\`
    CanAcceptFromID uint      \`gorm:"not null;index" json:"can_accept_from_id"\`
    CreatedAt       time.Time \`gorm:"autoCreateTime" json:"created_at"\`

    BloodType     BloodType \`gorm:"foreignKey:BloodTypeID;constraint:OnDelete:CASCADE"\`
    CanAcceptFrom BloodType \`gorm:"foreignKey:CanAcceptFromID;constraint:OnDelete:CASCADE"\`
}

// --- golang-migrate SQL ---
// CREATE TABLE blood_type_acceptances (
//     id                  SERIAL    PRIMARY KEY,
//     blood_type_id       INT       NOT NULL REFERENCES blood_types(id) ON DELETE CASCADE,
//     can_accept_from_id  INT       NOT NULL REFERENCES blood_types(id) ON DELETE CASCADE,
//     created_at          TIMESTAMP NOT NULL DEFAULT NOW()
// );
// CREATE INDEX idx_acceptances_bt ON blood_type_acceptances(blood_type_id);
// CREATE INDEX idx_acceptances_af ON blood_type_acceptances(can_accept_from_id);`,
  },
  {
    label: "Create drivers Table",
    tag: "SCHEMA",
    tagColor: "#9333ea",
    tagBg: "#faf5ff",
    category: "schema",
    mysql: `// Golang - GORM Model (MySQL)
// File: models/driver.go

package models

import "time"

type Driver struct {
    ID            uint      \`gorm:"primaryKey;autoIncrement" json:"id"\`
    Name          string    \`gorm:"type:varchar(100);not null" json:"name"\`
    Phone         *string   \`gorm:"type:varchar(20);uniqueIndex" json:"phone"\`
    BloodTypeID   *uint     \`gorm:"index" json:"blood_type_id"\`
    LicenseNumber *string   \`gorm:"type:varchar(50);uniqueIndex" json:"license_number"\`
    Status        Status    \`gorm:"type:enum('ACTIVE','INACTIVE');not null;default:'ACTIVE'" json:"status"\`
    CreatedAt     time.Time \`gorm:"autoCreateTime" json:"created_at"\`
    UpdatedAt     time.Time \`gorm:"autoUpdateTime" json:"updated_at"\`

    BloodType *BloodType \`gorm:"foreignKey:BloodTypeID;constraint:OnDelete:SET NULL"\`
}

func (Driver) TableName() string {
    return "drivers"
}

// --- golang-migrate SQL ---
// CREATE TABLE drivers (
//     id              INT          NOT NULL AUTO_INCREMENT PRIMARY KEY,
//     name            VARCHAR(100) NOT NULL,
//     phone           VARCHAR(20)  NULL UNIQUE,
//     blood_type_id   INT          NULL,
//     license_number  VARCHAR(50)  NULL UNIQUE,
//     status          ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
//     created_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
//     updated_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
//                                  ON UPDATE CURRENT_TIMESTAMP,
//     INDEX idx_drivers_bt (blood_type_id),
//     FOREIGN KEY (blood_type_id) REFERENCES blood_types(id) ON DELETE SET NULL
// ) ENGINE=InnoDB;`,
    postgresql: `// Golang - GORM Model (PostgreSQL)
// File: models/driver.go

package models

import "time"

type Driver struct {
    ID            uint      \`gorm:"primaryKey;autoIncrement" json:"id"\`
    Name          string    \`gorm:"type:varchar(100);not null" json:"name"\`
    Phone         *string   \`gorm:"type:varchar(20);uniqueIndex" json:"phone"\`
    BloodTypeID   *uint     \`gorm:"index" json:"blood_type_id"\`
    LicenseNumber *string   \`gorm:"type:varchar(50);uniqueIndex" json:"license_number"\`
    Status        Status    \`gorm:"type:status_enum;not null;default:'ACTIVE'" json:"status"\`
    CreatedAt     time.Time \`gorm:"autoCreateTime" json:"created_at"\`
    UpdatedAt     time.Time \`gorm:"autoUpdateTime" json:"updated_at"\`

    BloodType *BloodType \`gorm:"foreignKey:BloodTypeID;constraint:OnDelete:SET NULL"\`
}

// --- golang-migrate SQL ---
// CREATE TABLE drivers (
//     id              SERIAL       PRIMARY KEY,
//     name            VARCHAR(100) NOT NULL,
//     phone           VARCHAR(20)  NULL UNIQUE,
//     blood_type_id   INT          NULL REFERENCES blood_types(id) ON DELETE SET NULL,
//     license_number  VARCHAR(50)  NULL UNIQUE,
//     status          status_enum  NOT NULL DEFAULT 'ACTIVE',
//     created_at      TIMESTAMP    NOT NULL DEFAULT NOW(),
//     updated_at      TIMESTAMP    NOT NULL DEFAULT NOW()
// );
// CREATE INDEX idx_drivers_bt ON drivers(blood_type_id);
// CREATE TRIGGER drivers_updated_at BEFORE UPDATE ON drivers
//     FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();`,
  },
  {
    label: "Create customers Table",
    tag: "SCHEMA",
    tagColor: "#ea580c",
    tagBg: "#fff7ed",
    category: "schema",
    mysql: `// Golang - GORM Model (MySQL)
// File: models/customer.go

package models

import "time"

type Customer struct {
    ID          uint      \`gorm:"primaryKey;autoIncrement" json:"id"\`
    Name        string    \`gorm:"type:varchar(100);not null" json:"name"\`
    Phone       *string   \`gorm:"type:varchar(20);uniqueIndex" json:"phone"\`
    Email       *string   \`gorm:"type:varchar(100)" json:"email"\`
    BloodTypeID *uint     \`gorm:"index" json:"blood_type_id"\`
    Status      Status    \`gorm:"type:enum('ACTIVE','INACTIVE');not null;default:'ACTIVE'" json:"status"\`
    CreatedAt   time.Time \`gorm:"autoCreateTime" json:"created_at"\`
    UpdatedAt   time.Time \`gorm:"autoUpdateTime" json:"updated_at"\`

    BloodType *BloodType \`gorm:"foreignKey:BloodTypeID;constraint:OnDelete:SET NULL"\`
}

func (Customer) TableName() string {
    return "customers"
}

// --- golang-migrate SQL ---
// CREATE TABLE customers (
//     id              INT          NOT NULL AUTO_INCREMENT PRIMARY KEY,
//     name            VARCHAR(100) NOT NULL,
//     phone           VARCHAR(20)  NULL UNIQUE,
//     email           VARCHAR(100) NULL,
//     blood_type_id   INT          NULL,
//     status          ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
//     created_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
//     updated_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
//                                  ON UPDATE CURRENT_TIMESTAMP,
//     INDEX idx_customers_bt (blood_type_id),
//     FOREIGN KEY (blood_type_id) REFERENCES blood_types(id) ON DELETE SET NULL
// ) ENGINE=InnoDB;`,
    postgresql: `// Golang - GORM Model (PostgreSQL)
// File: models/customer.go

package models

import "time"

type Customer struct {
    ID          uint      \`gorm:"primaryKey;autoIncrement" json:"id"\`
    Name        string    \`gorm:"type:varchar(100);not null" json:"name"\`
    Phone       *string   \`gorm:"type:varchar(20);uniqueIndex" json:"phone"\`
    Email       *string   \`gorm:"type:varchar(100)" json:"email"\`
    BloodTypeID *uint     \`gorm:"index" json:"blood_type_id"\`
    Status      Status    \`gorm:"type:status_enum;not null;default:'ACTIVE'" json:"status"\`
    CreatedAt   time.Time \`gorm:"autoCreateTime" json:"created_at"\`
    UpdatedAt   time.Time \`gorm:"autoUpdateTime" json:"updated_at"\`

    BloodType *BloodType \`gorm:"foreignKey:BloodTypeID;constraint:OnDelete:SET NULL"\`
}

// --- golang-migrate SQL ---
// CREATE TABLE customers (
//     id              SERIAL       PRIMARY KEY,
//     name            VARCHAR(100) NOT NULL,
//     phone           VARCHAR(20)  NULL UNIQUE,
//     email           VARCHAR(100) NULL,
//     blood_type_id   INT          NULL REFERENCES blood_types(id) ON DELETE SET NULL,
//     status          status_enum  NOT NULL DEFAULT 'ACTIVE',
//     created_at      TIMESTAMP    NOT NULL DEFAULT NOW(),
//     updated_at      TIMESTAMP    NOT NULL DEFAULT NOW()
// );
// CREATE INDEX idx_customers_bt ON customers(blood_type_id);
// CREATE TRIGGER customers_updated_at BEFORE UPDATE ON customers
//     FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();`,
  },
  {
    label: "Seed Blood Types Data",
    tag: "SEEDER",
    tagColor: "#0891b2",
    tagBg: "#ecfeff",
    category: "seed",
    mysql: `// Golang - GORM Seeder (MySQL)
// File: seeds/blood_type_seeder.go

package seeds

import (
    "fmt"
    "your-app/models"
    "gorm.io/gorm"
)

func SeedBloodTypes(db *gorm.DB) error {
    var count int64
    db.Model(&models.BloodType{}).Count(&count)
    if count > 0 {
        fmt.Println("Blood types already seeded, skipping...")
        return nil
    }

    bloodTypes := []models.BloodType{
        {ID: 1, Code: "A+",  Name: "A Positive",  RhFactor: models.RhPositive, PopulationPercent: 25.5, Status: models.StatusActive},
        {ID: 2, Code: "A-",  Name: "A Negative",  RhFactor: models.RhNegative, PopulationPercent: 1.5,  Status: models.StatusActive},
        {ID: 3, Code: "B+",  Name: "B Positive",  RhFactor: models.RhPositive, PopulationPercent: 30.5, Status: models.StatusActive},
        {ID: 4, Code: "B-",  Name: "B Negative",  RhFactor: models.RhNegative, PopulationPercent: 1.0,  Status: models.StatusActive},
        {ID: 5, Code: "AB+", Name: "AB Positive", RhFactor: models.RhPositive, PopulationPercent: 5.0,  Status: models.StatusActive},
        {ID: 6, Code: "AB-", Name: "AB Negative", RhFactor: models.RhNegative, PopulationPercent: 0.5,  Status: models.StatusActive},
        {ID: 7, Code: "O+",  Name: "O Positive",  RhFactor: models.RhPositive, PopulationPercent: 33.0, Status: models.StatusActive},
        {ID: 8, Code: "O-",  Name: "O Negative",  RhFactor: models.RhNegative, PopulationPercent: 3.0,  Status: models.StatusActive},
    }

    if err := db.Create(&bloodTypes).Error; err != nil {
        return fmt.Errorf("failed to seed blood types: %w", err)
    }

    // Seed donation compatibility
    donations := []models.BloodTypeDonation{
        {BloodTypeID: 1, CanDonateToID: 1}, // A+ -> A+
        {BloodTypeID: 1, CanDonateToID: 5}, // A+ -> AB+
        {BloodTypeID: 2, CanDonateToID: 1}, // A- -> A+
        {BloodTypeID: 2, CanDonateToID: 2}, // A- -> A-
        {BloodTypeID: 2, CanDonateToID: 5}, // A- -> AB+
        {BloodTypeID: 2, CanDonateToID: 6}, // A- -> AB-
        // O- Universal Donor
        {BloodTypeID: 8, CanDonateToID: 1},
        {BloodTypeID: 8, CanDonateToID: 2},
        {BloodTypeID: 8, CanDonateToID: 3},
        {BloodTypeID: 8, CanDonateToID: 4},
        {BloodTypeID: 8, CanDonateToID: 5},
        {BloodTypeID: 8, CanDonateToID: 6},
        {BloodTypeID: 8, CanDonateToID: 7},
        {BloodTypeID: 8, CanDonateToID: 8},
    }

    if err := db.Create(&donations).Error; err != nil {
        return fmt.Errorf("failed to seed donations: %w", err)
    }

    fmt.Println("Seeded 8 blood types and donation compatibility.")
    return nil
}`,
    postgresql: `// Golang - GORM Seeder (PostgreSQL)
// File: seeds/blood_type_seeder.go

package seeds

import (
    "fmt"
    "your-app/models"
    "gorm.io/gorm"
)

func SeedBloodTypes(db *gorm.DB) error {
    var count int64
    db.Model(&models.BloodType{}).Count(&count)
    if count > 0 {
        fmt.Println("Blood types already seeded, skipping...")
        return nil
    }

    bloodTypes := []models.BloodType{
        {ID: 1, Code: "A+",  Name: "A Positive",  RhFactor: models.RhPositive, PopulationPercent: 25.5, Status: models.StatusActive},
        {ID: 2, Code: "A-",  Name: "A Negative",  RhFactor: models.RhNegative, PopulationPercent: 1.5,  Status: models.StatusActive},
        {ID: 3, Code: "B+",  Name: "B Positive",  RhFactor: models.RhPositive, PopulationPercent: 30.5, Status: models.StatusActive},
        {ID: 4, Code: "B-",  Name: "B Negative",  RhFactor: models.RhNegative, PopulationPercent: 1.0,  Status: models.StatusActive},
        {ID: 5, Code: "AB+", Name: "AB Positive", RhFactor: models.RhPositive, PopulationPercent: 5.0,  Status: models.StatusActive},
        {ID: 6, Code: "AB-", Name: "AB Negative", RhFactor: models.RhNegative, PopulationPercent: 0.5,  Status: models.StatusActive},
        {ID: 7, Code: "O+",  Name: "O Positive",  RhFactor: models.RhPositive, PopulationPercent: 33.0, Status: models.StatusActive},
        {ID: 8, Code: "O-",  Name: "O Negative",  RhFactor: models.RhNegative, PopulationPercent: 3.0,  Status: models.StatusActive},
    }

    if err := db.Create(&bloodTypes).Error; err != nil {
        return fmt.Errorf("failed to seed blood types: %w", err)
    }

    // Reset sequence
    db.Exec("SELECT setval('blood_types_id_seq', 8)")

    donations := []models.BloodTypeDonation{
        {BloodTypeID: 1, CanDonateToID: 1},
        {BloodTypeID: 1, CanDonateToID: 5},
        {BloodTypeID: 2, CanDonateToID: 1},
        {BloodTypeID: 2, CanDonateToID: 2},
        {BloodTypeID: 2, CanDonateToID: 5},
        {BloodTypeID: 2, CanDonateToID: 6},
        {BloodTypeID: 8, CanDonateToID: 1},
        {BloodTypeID: 8, CanDonateToID: 2},
        {BloodTypeID: 8, CanDonateToID: 3},
        {BloodTypeID: 8, CanDonateToID: 4},
        {BloodTypeID: 8, CanDonateToID: 5},
        {BloodTypeID: 8, CanDonateToID: 6},
        {BloodTypeID: 8, CanDonateToID: 7},
        {BloodTypeID: 8, CanDonateToID: 8},
    }

    if err := db.Create(&donations).Error; err != nil {
        return fmt.Errorf("failed to seed donations: %w", err)
    }

    fmt.Println("Seeded 8 blood types and donation compatibility.")
    return nil
}`,
  },
];

export function BloodTypeGolangMigrations() {
  return <BloodTypeMigrationPage lang={lang} migrations={migrations} />;
}
