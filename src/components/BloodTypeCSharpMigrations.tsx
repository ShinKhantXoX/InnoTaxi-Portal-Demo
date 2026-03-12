import { BloodTypeMigrationPage, MigrationItem, MigLangConfig } from "./BloodTypeMigrationPage";

const lang: MigLangConfig = {
  key: "csharp",
  label: "C#",
  shortLabel: "C#",
  color: "#682876",
  bg: "#f3e8ff",
  fileName: "Migrations/*.cs",
  subtitle: "Entity Framework Core Code-First migrations",
};

const migrations: MigrationItem[] = [
  {
    label: "Create blood_types Table",
    tag: "SCHEMA",
    tagColor: "#e53935",
    tagBg: "#fef2f2",
    category: "schema",
    mysql: `// C# - Entity Framework Core Migration (MySQL via Pomelo)
// Migration: Create blood_types table
using Microsoft.EntityFrameworkCore.Migrations;

public partial class CreateBloodTypesTable : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "blood_types",
            columns: table => new
            {
                id = table.Column<int>(nullable: false)
                    .Annotation("MySql:ValueGenerationStrategy",
                        MySqlValueGenerationStrategy.IdentityColumn),
                code = table.Column<string>(maxLength: 5, nullable: false),
                name = table.Column<string>(maxLength: 50, nullable: false),
                rh_factor = table.Column<string>(type: "ENUM('POSITIVE','NEGATIVE')",
                    nullable: false),
                population_percent = table.Column<decimal>(type: "DECIMAL(5,2)",
                    nullable: false, defaultValue: 0m),
                status = table.Column<string>(type: "ENUM('ACTIVE','INACTIVE')",
                    nullable: false, defaultValue: "ACTIVE"),
                created_at = table.Column<DateTime>(nullable: false,
                    defaultValueSql: "CURRENT_TIMESTAMP"),
                updated_at = table.Column<DateTime>(nullable: false,
                    defaultValueSql: "CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"),
                deleted_at = table.Column<DateTime>(nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_blood_types", x => x.id);
            });

        migrationBuilder.CreateIndex(
            name: "IX_blood_types_code",
            table: "blood_types",
            column: "code",
            unique: true);
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(name: "blood_types");
    }
}`,
    postgresql: `// C# - Entity Framework Core Migration (PostgreSQL via Npgsql)
// Migration: Create blood_types table
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

public partial class CreateBloodTypesTable : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AlterDatabase()
            .Annotation("Npgsql:Enum:rh_factor_enum", "POSITIVE,NEGATIVE")
            .Annotation("Npgsql:Enum:status_enum", "ACTIVE,INACTIVE");

        migrationBuilder.CreateTable(
            name: "blood_types",
            columns: table => new
            {
                id = table.Column<int>(nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy",
                        NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                code = table.Column<string>(maxLength: 5, nullable: false),
                name = table.Column<string>(maxLength: 50, nullable: false),
                rh_factor = table.Column<string>(type: "rh_factor_enum",
                    nullable: false),
                population_percent = table.Column<decimal>(type: "NUMERIC(5,2)",
                    nullable: false, defaultValue: 0m),
                status = table.Column<string>(type: "status_enum",
                    nullable: false, defaultValueSql: "'ACTIVE'"),
                created_at = table.Column<DateTime>(nullable: false,
                    defaultValueSql: "NOW()"),
                updated_at = table.Column<DateTime>(nullable: false,
                    defaultValueSql: "NOW()"),
                deleted_at = table.Column<DateTime>(nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_blood_types", x => x.id);
            });

        migrationBuilder.CreateIndex(
            name: "IX_blood_types_code",
            table: "blood_types",
            column: "code",
            unique: true);
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(name: "blood_types");
    }
}`,
  },
  {
    label: "Create blood_type_donations Table",
    tag: "SCHEMA",
    tagColor: "#1d4ed8",
    tagBg: "#eff6ff",
    category: "schema",
    mysql: `// C# - EF Core Migration (MySQL)
// Migration: Create blood_type_donations table
public partial class CreateBloodTypeDonationsTable : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "blood_type_donations",
            columns: table => new
            {
                id = table.Column<int>(nullable: false)
                    .Annotation("MySql:ValueGenerationStrategy",
                        MySqlValueGenerationStrategy.IdentityColumn),
                blood_type_id = table.Column<int>(nullable: false),
                can_donate_to_id = table.Column<int>(nullable: false),
                created_at = table.Column<DateTime>(nullable: false,
                    defaultValueSql: "CURRENT_TIMESTAMP")
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_blood_type_donations", x => x.id);
                table.ForeignKey(
                    name: "FK_donations_blood_type",
                    column: x => x.blood_type_id,
                    principalTable: "blood_types",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_donations_donate_to",
                    column: x => x.can_donate_to_id,
                    principalTable: "blood_types",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_donations_blood_type_id",
            table: "blood_type_donations",
            column: "blood_type_id");

        migrationBuilder.CreateIndex(
            name: "IX_donations_can_donate_to_id",
            table: "blood_type_donations",
            column: "can_donate_to_id");
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(name: "blood_type_donations");
    }
}`,
    postgresql: `// C# - EF Core Migration (PostgreSQL)
// Migration: Create blood_type_donations table
public partial class CreateBloodTypeDonationsTable : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "blood_type_donations",
            columns: table => new
            {
                id = table.Column<int>(nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy",
                        NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                blood_type_id = table.Column<int>(nullable: false),
                can_donate_to_id = table.Column<int>(nullable: false),
                created_at = table.Column<DateTime>(nullable: false,
                    defaultValueSql: "NOW()")
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_blood_type_donations", x => x.id);
                table.ForeignKey(
                    name: "FK_donations_blood_type",
                    column: x => x.blood_type_id,
                    principalTable: "blood_types",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_donations_donate_to",
                    column: x => x.can_donate_to_id,
                    principalTable: "blood_types",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_donations_blood_type_id",
            table: "blood_type_donations",
            column: "blood_type_id");

        migrationBuilder.CreateIndex(
            name: "IX_donations_can_donate_to_id",
            table: "blood_type_donations",
            column: "can_donate_to_id");
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(name: "blood_type_donations");
    }
}`,
  },
  {
    label: "Create blood_type_acceptances Table",
    tag: "SCHEMA",
    tagColor: "#15803d",
    tagBg: "#f0fdf4",
    category: "schema",
    mysql: `// C# - EF Core Migration (MySQL)
// Migration: Create blood_type_acceptances table
public partial class CreateBloodTypeAcceptancesTable : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "blood_type_acceptances",
            columns: table => new
            {
                id = table.Column<int>(nullable: false)
                    .Annotation("MySql:ValueGenerationStrategy",
                        MySqlValueGenerationStrategy.IdentityColumn),
                blood_type_id = table.Column<int>(nullable: false),
                can_accept_from_id = table.Column<int>(nullable: false),
                created_at = table.Column<DateTime>(nullable: false,
                    defaultValueSql: "CURRENT_TIMESTAMP")
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_blood_type_acceptances", x => x.id);
                table.ForeignKey(
                    name: "FK_acceptances_blood_type",
                    column: x => x.blood_type_id,
                    principalTable: "blood_types",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_acceptances_accept_from",
                    column: x => x.can_accept_from_id,
                    principalTable: "blood_types",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_acceptances_blood_type_id",
            table: "blood_type_acceptances",
            column: "blood_type_id");

        migrationBuilder.CreateIndex(
            name: "IX_acceptances_can_accept_from_id",
            table: "blood_type_acceptances",
            column: "can_accept_from_id");
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(name: "blood_type_acceptances");
    }
}`,
    postgresql: `// C# - EF Core Migration (PostgreSQL)
// Migration: Create blood_type_acceptances table
public partial class CreateBloodTypeAcceptancesTable : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "blood_type_acceptances",
            columns: table => new
            {
                id = table.Column<int>(nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy",
                        NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                blood_type_id = table.Column<int>(nullable: false),
                can_accept_from_id = table.Column<int>(nullable: false),
                created_at = table.Column<DateTime>(nullable: false,
                    defaultValueSql: "NOW()")
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_blood_type_acceptances", x => x.id);
                table.ForeignKey(
                    name: "FK_acceptances_blood_type",
                    column: x => x.blood_type_id,
                    principalTable: "blood_types",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Cascade);
                table.ForeignKey(
                    name: "FK_acceptances_accept_from",
                    column: x => x.can_accept_from_id,
                    principalTable: "blood_types",
                    principalColumn: "id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_acceptances_blood_type_id",
            table: "blood_type_acceptances",
            column: "blood_type_id");

        migrationBuilder.CreateIndex(
            name: "IX_acceptances_can_accept_from_id",
            table: "blood_type_acceptances",
            column: "can_accept_from_id");
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(name: "blood_type_acceptances");
    }
}`,
  },
  {
    label: "Create drivers Table",
    tag: "SCHEMA",
    tagColor: "#9333ea",
    tagBg: "#faf5ff",
    category: "schema",
    mysql: `// C# - EF Core Migration (MySQL)
// Migration: Create drivers table
public partial class CreateDriversTable : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "drivers",
            columns: table => new
            {
                id = table.Column<int>(nullable: false)
                    .Annotation("MySql:ValueGenerationStrategy",
                        MySqlValueGenerationStrategy.IdentityColumn),
                name = table.Column<string>(maxLength: 100, nullable: false),
                phone = table.Column<string>(maxLength: 20, nullable: true),
                blood_type_id = table.Column<int>(nullable: true),
                license_number = table.Column<string>(maxLength: 50, nullable: true),
                status = table.Column<string>(type: "ENUM('ACTIVE','INACTIVE')",
                    nullable: false, defaultValue: "ACTIVE"),
                created_at = table.Column<DateTime>(nullable: false,
                    defaultValueSql: "CURRENT_TIMESTAMP"),
                updated_at = table.Column<DateTime>(nullable: false,
                    defaultValueSql: "CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP")
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_drivers", x => x.id);
                table.ForeignKey(
                    name: "FK_drivers_blood_type",
                    column: x => x.blood_type_id,
                    principalTable: "blood_types",
                    principalColumn: "id",
                    onDelete: ReferentialAction.SetNull);
            });

        migrationBuilder.CreateIndex(
            name: "IX_drivers_phone",
            table: "drivers",
            column: "phone",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_drivers_license_number",
            table: "drivers",
            column: "license_number",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_drivers_blood_type_id",
            table: "drivers",
            column: "blood_type_id");
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(name: "drivers");
    }
}`,
    postgresql: `// C# - EF Core Migration (PostgreSQL)
// Migration: Create drivers table
public partial class CreateDriversTable : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "drivers",
            columns: table => new
            {
                id = table.Column<int>(nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy",
                        NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                name = table.Column<string>(maxLength: 100, nullable: false),
                phone = table.Column<string>(maxLength: 20, nullable: true),
                blood_type_id = table.Column<int>(nullable: true),
                license_number = table.Column<string>(maxLength: 50, nullable: true),
                status = table.Column<string>(type: "status_enum",
                    nullable: false, defaultValueSql: "'ACTIVE'"),
                created_at = table.Column<DateTime>(nullable: false,
                    defaultValueSql: "NOW()"),
                updated_at = table.Column<DateTime>(nullable: false,
                    defaultValueSql: "NOW()")
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_drivers", x => x.id);
                table.ForeignKey(
                    name: "FK_drivers_blood_type",
                    column: x => x.blood_type_id,
                    principalTable: "blood_types",
                    principalColumn: "id",
                    onDelete: ReferentialAction.SetNull);
            });

        migrationBuilder.CreateIndex(
            name: "IX_drivers_phone",
            table: "drivers",
            column: "phone",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_drivers_license_number",
            table: "drivers",
            column: "license_number",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_drivers_blood_type_id",
            table: "drivers",
            column: "blood_type_id");
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(name: "drivers");
    }
}`,
  },
  {
    label: "Create customers Table",
    tag: "SCHEMA",
    tagColor: "#ea580c",
    tagBg: "#fff7ed",
    category: "schema",
    mysql: `// C# - EF Core Migration (MySQL)
// Migration: Create customers table
public partial class CreateCustomersTable : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "customers",
            columns: table => new
            {
                id = table.Column<int>(nullable: false)
                    .Annotation("MySql:ValueGenerationStrategy",
                        MySqlValueGenerationStrategy.IdentityColumn),
                name = table.Column<string>(maxLength: 100, nullable: false),
                phone = table.Column<string>(maxLength: 20, nullable: true),
                email = table.Column<string>(maxLength: 100, nullable: true),
                blood_type_id = table.Column<int>(nullable: true),
                status = table.Column<string>(type: "ENUM('ACTIVE','INACTIVE')",
                    nullable: false, defaultValue: "ACTIVE"),
                created_at = table.Column<DateTime>(nullable: false,
                    defaultValueSql: "CURRENT_TIMESTAMP"),
                updated_at = table.Column<DateTime>(nullable: false,
                    defaultValueSql: "CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP")
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_customers", x => x.id);
                table.ForeignKey(
                    name: "FK_customers_blood_type",
                    column: x => x.blood_type_id,
                    principalTable: "blood_types",
                    principalColumn: "id",
                    onDelete: ReferentialAction.SetNull);
            });

        migrationBuilder.CreateIndex(
            name: "IX_customers_phone",
            table: "customers",
            column: "phone",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_customers_blood_type_id",
            table: "customers",
            column: "blood_type_id");
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(name: "customers");
    }
}`,
    postgresql: `// C# - EF Core Migration (PostgreSQL)
// Migration: Create customers table
public partial class CreateCustomersTable : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "customers",
            columns: table => new
            {
                id = table.Column<int>(nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy",
                        NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                name = table.Column<string>(maxLength: 100, nullable: false),
                phone = table.Column<string>(maxLength: 20, nullable: true),
                email = table.Column<string>(maxLength: 100, nullable: true),
                blood_type_id = table.Column<int>(nullable: true),
                status = table.Column<string>(type: "status_enum",
                    nullable: false, defaultValueSql: "'ACTIVE'"),
                created_at = table.Column<DateTime>(nullable: false,
                    defaultValueSql: "NOW()"),
                updated_at = table.Column<DateTime>(nullable: false,
                    defaultValueSql: "NOW()")
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_customers", x => x.id);
                table.ForeignKey(
                    name: "FK_customers_blood_type",
                    column: x => x.blood_type_id,
                    principalTable: "blood_types",
                    principalColumn: "id",
                    onDelete: ReferentialAction.SetNull);
            });

        migrationBuilder.CreateIndex(
            name: "IX_customers_phone",
            table: "customers",
            column: "phone",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_customers_blood_type_id",
            table: "customers",
            column: "blood_type_id");
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(name: "customers");
    }
}`,
  },
  {
    label: "Seed Blood Types Data",
    tag: "SEEDER",
    tagColor: "#0891b2",
    tagBg: "#ecfeff",
    category: "seed",
    mysql: `// C# - EF Core Seeder (MySQL)
// Seed all 8 blood types with donation & acceptance mappings
using Microsoft.EntityFrameworkCore;

public static class BloodTypeSeeder
{
    public static void SeedBloodTypes(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<BloodType>().HasData(
            new BloodType { Id = 1, Code = "A+",  Name = "A Positive",  RhFactor = "POSITIVE", PopulationPercent = 25.5m, Status = "ACTIVE" },
            new BloodType { Id = 2, Code = "A-",  Name = "A Negative",  RhFactor = "NEGATIVE", PopulationPercent = 1.5m,  Status = "ACTIVE" },
            new BloodType { Id = 3, Code = "B+",  Name = "B Positive",  RhFactor = "POSITIVE", PopulationPercent = 30.5m, Status = "ACTIVE" },
            new BloodType { Id = 4, Code = "B-",  Name = "B Negative",  RhFactor = "NEGATIVE", PopulationPercent = 1.0m,  Status = "ACTIVE" },
            new BloodType { Id = 5, Code = "AB+", Name = "AB Positive", RhFactor = "POSITIVE", PopulationPercent = 5.0m,  Status = "ACTIVE" },
            new BloodType { Id = 6, Code = "AB-", Name = "AB Negative", RhFactor = "NEGATIVE", PopulationPercent = 0.5m,  Status = "ACTIVE" },
            new BloodType { Id = 7, Code = "O+",  Name = "O Positive",  RhFactor = "POSITIVE", PopulationPercent = 33.0m, Status = "ACTIVE" },
            new BloodType { Id = 8, Code = "O-",  Name = "O Negative",  RhFactor = "NEGATIVE", PopulationPercent = 3.0m,  Status = "ACTIVE" }
        );

        // Seed donation compatibility
        // O- can donate to all, O+ to all positive, etc.
        modelBuilder.Entity<BloodTypeDonation>().HasData(
            // A+ can donate to: A+, AB+
            new BloodTypeDonation { Id = 1,  BloodTypeId = 1, CanDonateToId = 1 },
            new BloodTypeDonation { Id = 2,  BloodTypeId = 1, CanDonateToId = 5 },
            // A- can donate to: A+, A-, AB+, AB-
            new BloodTypeDonation { Id = 3,  BloodTypeId = 2, CanDonateToId = 1 },
            new BloodTypeDonation { Id = 4,  BloodTypeId = 2, CanDonateToId = 2 },
            new BloodTypeDonation { Id = 5,  BloodTypeId = 2, CanDonateToId = 5 },
            new BloodTypeDonation { Id = 6,  BloodTypeId = 2, CanDonateToId = 6 },
            // O- (Universal Donor) can donate to all 8 types
            new BloodTypeDonation { Id = 7,  BloodTypeId = 8, CanDonateToId = 1 },
            new BloodTypeDonation { Id = 8,  BloodTypeId = 8, CanDonateToId = 2 },
            new BloodTypeDonation { Id = 9,  BloodTypeId = 8, CanDonateToId = 3 },
            new BloodTypeDonation { Id = 10, BloodTypeId = 8, CanDonateToId = 4 },
            new BloodTypeDonation { Id = 11, BloodTypeId = 8, CanDonateToId = 5 },
            new BloodTypeDonation { Id = 12, BloodTypeId = 8, CanDonateToId = 6 },
            new BloodTypeDonation { Id = 13, BloodTypeId = 8, CanDonateToId = 7 },
            new BloodTypeDonation { Id = 14, BloodTypeId = 8, CanDonateToId = 8 }
        );
    }
}`,
    postgresql: `// C# - EF Core Seeder (PostgreSQL)
// Seed all 8 blood types with donation & acceptance mappings
using Microsoft.EntityFrameworkCore;

public static class BloodTypeSeeder
{
    public static void SeedBloodTypes(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<BloodType>().HasData(
            new BloodType { Id = 1, Code = "A+",  Name = "A Positive",  RhFactor = "POSITIVE", PopulationPercent = 25.5m, Status = "ACTIVE" },
            new BloodType { Id = 2, Code = "A-",  Name = "A Negative",  RhFactor = "NEGATIVE", PopulationPercent = 1.5m,  Status = "ACTIVE" },
            new BloodType { Id = 3, Code = "B+",  Name = "B Positive",  RhFactor = "POSITIVE", PopulationPercent = 30.5m, Status = "ACTIVE" },
            new BloodType { Id = 4, Code = "B-",  Name = "B Negative",  RhFactor = "NEGATIVE", PopulationPercent = 1.0m,  Status = "ACTIVE" },
            new BloodType { Id = 5, Code = "AB+", Name = "AB Positive", RhFactor = "POSITIVE", PopulationPercent = 5.0m,  Status = "ACTIVE" },
            new BloodType { Id = 6, Code = "AB-", Name = "AB Negative", RhFactor = "NEGATIVE", PopulationPercent = 0.5m,  Status = "ACTIVE" },
            new BloodType { Id = 7, Code = "O+",  Name = "O Positive",  RhFactor = "POSITIVE", PopulationPercent = 33.0m, Status = "ACTIVE" },
            new BloodType { Id = 8, Code = "O-",  Name = "O Negative",  RhFactor = "NEGATIVE", PopulationPercent = 3.0m,  Status = "ACTIVE" }
        );

        // Seed donation compatibility (same logic as MySQL)
        modelBuilder.Entity<BloodTypeDonation>().HasData(
            new BloodTypeDonation { Id = 1,  BloodTypeId = 1, CanDonateToId = 1 },
            new BloodTypeDonation { Id = 2,  BloodTypeId = 1, CanDonateToId = 5 },
            new BloodTypeDonation { Id = 3,  BloodTypeId = 2, CanDonateToId = 1 },
            new BloodTypeDonation { Id = 4,  BloodTypeId = 2, CanDonateToId = 2 },
            new BloodTypeDonation { Id = 5,  BloodTypeId = 2, CanDonateToId = 5 },
            new BloodTypeDonation { Id = 6,  BloodTypeId = 2, CanDonateToId = 6 },
            new BloodTypeDonation { Id = 7,  BloodTypeId = 8, CanDonateToId = 1 },
            new BloodTypeDonation { Id = 8,  BloodTypeId = 8, CanDonateToId = 2 },
            new BloodTypeDonation { Id = 9,  BloodTypeId = 8, CanDonateToId = 3 },
            new BloodTypeDonation { Id = 10, BloodTypeId = 8, CanDonateToId = 4 },
            new BloodTypeDonation { Id = 11, BloodTypeId = 8, CanDonateToId = 5 },
            new BloodTypeDonation { Id = 12, BloodTypeId = 8, CanDonateToId = 6 },
            new BloodTypeDonation { Id = 13, BloodTypeId = 8, CanDonateToId = 7 },
            new BloodTypeDonation { Id = 14, BloodTypeId = 8, CanDonateToId = 8 }
        );
    }
}`,
  },
];

export function BloodTypeCSharpMigrations() {
  return <BloodTypeMigrationPage lang={lang} migrations={migrations} />;
}
