import { BloodTypeMigrationPage, type MigrationItem, type MigLangConfig } from "./BloodTypeMigrationPage";

const lang: MigLangConfig = {
  key: "laravel",
  label: "Laravel",
  shortLabel: "L",
  color: "#e74430",
  bg: "#fef2f2",
  fileName: "database/migrations/*.php",
  subtitle: "Laravel Artisan Blueprint migrations & Eloquent seeders",
};

const migrations: MigrationItem[] = [
  {
    label: "Create blood_types Table",
    tag: "SCHEMA",
    tagColor: "#e53935",
    tagBg: "#fef2f2",
    category: "schema",
    mysql: `<?php
// Laravel Migration (MySQL)
// php artisan make:migration create_blood_types_table

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('blood_types', function (Blueprint $table) {
            $table->id();
            $table->string('code', 5)->unique();
            $table->string('name', 50);
            $table->enum('rh_factor', ['POSITIVE', 'NEGATIVE']);
            $table->decimal('population_percent', 5, 2)->default(0);
            $table->enum('status', ['ACTIVE', 'INACTIVE'])->default('ACTIVE');
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('blood_types');
    }
};`,
    postgresql: `<?php
// Laravel Migration (PostgreSQL)
// php artisan make:migration create_blood_types_table

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;
use Illuminate\\Support\\Facades\\DB;

return new class extends Migration
{
    public function up(): void
    {
        // Create custom ENUM types for PostgreSQL
        DB::statement("CREATE TYPE rh_factor_enum AS ENUM ('POSITIVE', 'NEGATIVE')");
        DB::statement("CREATE TYPE status_enum AS ENUM ('ACTIVE', 'INACTIVE')");

        Schema::create('blood_types', function (Blueprint $table) {
            $table->id();
            $table->string('code', 5)->unique();
            $table->string('name', 50);
            $table->decimal('population_percent', 5, 2)->default(0);
            $table->softDeletes();
            $table->timestamps();
        });

        DB::statement("ALTER TABLE blood_types ADD COLUMN rh_factor rh_factor_enum NOT NULL");
        DB::statement("ALTER TABLE blood_types ADD COLUMN status status_enum NOT NULL DEFAULT 'ACTIVE'");
    }

    public function down(): void
    {
        Schema::dropIfExists('blood_types');
        DB::statement("DROP TYPE IF EXISTS rh_factor_enum");
        DB::statement("DROP TYPE IF EXISTS status_enum");
    }
};`,
  },
  {
    label: "Create blood_type_donations Table",
    tag: "SCHEMA",
    tagColor: "#1d4ed8",
    tagBg: "#eff6ff",
    category: "schema",
    mysql: `<?php
// Laravel Migration (MySQL)
// php artisan make:migration create_blood_type_donations_table

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('blood_type_donations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('blood_type_id')
                  ->constrained('blood_types')
                  ->cascadeOnDelete();
            $table->foreignId('can_donate_to_id')
                  ->constrained('blood_types')
                  ->cascadeOnDelete();
            $table->timestamp('created_at')->useCurrent();

            $table->index('blood_type_id');
            $table->index('can_donate_to_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('blood_type_donations');
    }
};`,
    postgresql: `<?php
// Laravel Migration (PostgreSQL)
// php artisan make:migration create_blood_type_donations_table

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('blood_type_donations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('blood_type_id')
                  ->constrained('blood_types')
                  ->cascadeOnDelete();
            $table->foreignId('can_donate_to_id')
                  ->constrained('blood_types')
                  ->cascadeOnDelete();
            $table->timestamp('created_at')->default(DB::raw('NOW()'));

            $table->index('blood_type_id');
            $table->index('can_donate_to_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('blood_type_donations');
    }
};`,
  },
  {
    label: "Create blood_type_acceptances Table",
    tag: "SCHEMA",
    tagColor: "#15803d",
    tagBg: "#f0fdf4",
    category: "schema",
    mysql: `<?php
// Laravel Migration (MySQL)
// php artisan make:migration create_blood_type_acceptances_table

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('blood_type_acceptances', function (Blueprint $table) {
            $table->id();
            $table->foreignId('blood_type_id')
                  ->constrained('blood_types')
                  ->cascadeOnDelete();
            $table->foreignId('can_accept_from_id')
                  ->constrained('blood_types')
                  ->cascadeOnDelete();
            $table->timestamp('created_at')->useCurrent();

            $table->index('blood_type_id');
            $table->index('can_accept_from_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('blood_type_acceptances');
    }
};`,
    postgresql: `<?php
// Laravel Migration (PostgreSQL)
// php artisan make:migration create_blood_type_acceptances_table

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('blood_type_acceptances', function (Blueprint $table) {
            $table->id();
            $table->foreignId('blood_type_id')
                  ->constrained('blood_types')
                  ->cascadeOnDelete();
            $table->foreignId('can_accept_from_id')
                  ->constrained('blood_types')
                  ->cascadeOnDelete();
            $table->timestamp('created_at')->default(DB::raw('NOW()'));

            $table->index('blood_type_id');
            $table->index('can_accept_from_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('blood_type_acceptances');
    }
};`,
  },
  {
    label: "Create drivers Table",
    tag: "SCHEMA",
    tagColor: "#9333ea",
    tagBg: "#faf5ff",
    category: "schema",
    mysql: `<?php
// Laravel Migration (MySQL)
// php artisan make:migration create_drivers_table

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('drivers', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100);
            $table->string('phone', 20)->unique()->nullable();
            $table->foreignId('blood_type_id')
                  ->nullable()
                  ->constrained('blood_types')
                  ->nullOnDelete();
            $table->string('license_number', 50)->unique()->nullable();
            $table->enum('status', ['ACTIVE', 'INACTIVE'])->default('ACTIVE');
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('drivers');
    }
};`,
    postgresql: `<?php
// Laravel Migration (PostgreSQL)
// php artisan make:migration create_drivers_table

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;
use Illuminate\\Support\\Facades\\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('drivers', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100);
            $table->string('phone', 20)->unique()->nullable();
            $table->foreignId('blood_type_id')
                  ->nullable()
                  ->constrained('blood_types')
                  ->nullOnDelete();
            $table->string('license_number', 50)->unique()->nullable();
            $table->timestamps();
        });

        DB::statement("ALTER TABLE drivers ADD COLUMN status status_enum NOT NULL DEFAULT 'ACTIVE'");
    }

    public function down(): void
    {
        Schema::dropIfExists('drivers');
    }
};`,
  },
  {
    label: "Create customers Table",
    tag: "SCHEMA",
    tagColor: "#ea580c",
    tagBg: "#fff7ed",
    category: "schema",
    mysql: `<?php
// Laravel Migration (MySQL)
// php artisan make:migration create_customers_table

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('customers', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100);
            $table->string('phone', 20)->unique()->nullable();
            $table->string('email', 100)->nullable();
            $table->foreignId('blood_type_id')
                  ->nullable()
                  ->constrained('blood_types')
                  ->nullOnDelete();
            $table->enum('status', ['ACTIVE', 'INACTIVE'])->default('ACTIVE');
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('customers');
    }
};`,
    postgresql: `<?php
// Laravel Migration (PostgreSQL)
// php artisan make:migration create_customers_table

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;
use Illuminate\\Support\\Facades\\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('customers', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100);
            $table->string('phone', 20)->unique()->nullable();
            $table->string('email', 100)->nullable();
            $table->foreignId('blood_type_id')
                  ->nullable()
                  ->constrained('blood_types')
                  ->nullOnDelete();
            $table->timestamps();
        });

        DB::statement("ALTER TABLE customers ADD COLUMN status status_enum NOT NULL DEFAULT 'ACTIVE'");
    }

    public function down(): void
    {
        Schema::dropIfExists('customers');
    }
};`,
  },
  {
    label: "Seed Blood Types Data",
    tag: "SEEDER",
    tagColor: "#0891b2",
    tagBg: "#ecfeff",
    category: "seed",
    mysql: `<?php
// Laravel Seeder (MySQL)
// php artisan make:seeder BloodTypeSeeder

namespace Database\\Seeders;

use Illuminate\\Database\\Seeder;
use Illuminate\\Support\\Facades\\DB;

class BloodTypeSeeder extends Seeder
{
    public function run(): void
    {
        $bloodTypes = [
            ['code' => 'A+',  'name' => 'A Positive',  'rh_factor' => 'POSITIVE', 'population_percent' => 25.5],
            ['code' => 'A-',  'name' => 'A Negative',  'rh_factor' => 'NEGATIVE', 'population_percent' => 1.5],
            ['code' => 'B+',  'name' => 'B Positive',  'rh_factor' => 'POSITIVE', 'population_percent' => 30.5],
            ['code' => 'B-',  'name' => 'B Negative',  'rh_factor' => 'NEGATIVE', 'population_percent' => 1.0],
            ['code' => 'AB+', 'name' => 'AB Positive', 'rh_factor' => 'POSITIVE', 'population_percent' => 5.0],
            ['code' => 'AB-', 'name' => 'AB Negative', 'rh_factor' => 'NEGATIVE', 'population_percent' => 0.5],
            ['code' => 'O+',  'name' => 'O Positive',  'rh_factor' => 'POSITIVE', 'population_percent' => 33.0],
            ['code' => 'O-',  'name' => 'O Negative',  'rh_factor' => 'NEGATIVE', 'population_percent' => 3.0],
        ];

        foreach ($bloodTypes as $bt) {
            DB::table('blood_types')->insert(array_merge($bt, [
                'status'     => 'ACTIVE',
                'created_at' => now(),
                'updated_at' => now(),
            ]));
        }

        // Seed donation compatibility
        $donations = [
            ['blood_type_id' => 1, 'can_donate_to_id' => 1], // A+ -> A+
            ['blood_type_id' => 1, 'can_donate_to_id' => 5], // A+ -> AB+
            ['blood_type_id' => 2, 'can_donate_to_id' => 1], // A- -> A+
            ['blood_type_id' => 2, 'can_donate_to_id' => 2], // A- -> A-
            ['blood_type_id' => 2, 'can_donate_to_id' => 5], // A- -> AB+
            ['blood_type_id' => 2, 'can_donate_to_id' => 6], // A- -> AB-
            // O- (Universal Donor)
            ['blood_type_id' => 8, 'can_donate_to_id' => 1],
            ['blood_type_id' => 8, 'can_donate_to_id' => 2],
            ['blood_type_id' => 8, 'can_donate_to_id' => 3],
            ['blood_type_id' => 8, 'can_donate_to_id' => 4],
            ['blood_type_id' => 8, 'can_donate_to_id' => 5],
            ['blood_type_id' => 8, 'can_donate_to_id' => 6],
            ['blood_type_id' => 8, 'can_donate_to_id' => 7],
            ['blood_type_id' => 8, 'can_donate_to_id' => 8],
        ];

        DB::table('blood_type_donations')->insert(
            array_map(fn($d) => array_merge($d, ['created_at' => now()]), $donations)
        );
    }
}`,
    postgresql: `<?php
// Laravel Seeder (PostgreSQL)
// php artisan make:seeder BloodTypeSeeder

namespace Database\\Seeders;

use Illuminate\\Database\\Seeder;
use Illuminate\\Support\\Facades\\DB;

class BloodTypeSeeder extends Seeder
{
    public function run(): void
    {
        $bloodTypes = [
            ['code' => 'A+',  'name' => 'A Positive',  'rh_factor' => 'POSITIVE', 'population_percent' => 25.5],
            ['code' => 'A-',  'name' => 'A Negative',  'rh_factor' => 'NEGATIVE', 'population_percent' => 1.5],
            ['code' => 'B+',  'name' => 'B Positive',  'rh_factor' => 'POSITIVE', 'population_percent' => 30.5],
            ['code' => 'B-',  'name' => 'B Negative',  'rh_factor' => 'NEGATIVE', 'population_percent' => 1.0],
            ['code' => 'AB+', 'name' => 'AB Positive', 'rh_factor' => 'POSITIVE', 'population_percent' => 5.0],
            ['code' => 'AB-', 'name' => 'AB Negative', 'rh_factor' => 'NEGATIVE', 'population_percent' => 0.5],
            ['code' => 'O+',  'name' => 'O Positive',  'rh_factor' => 'POSITIVE', 'population_percent' => 33.0],
            ['code' => 'O-',  'name' => 'O Negative',  'rh_factor' => 'NEGATIVE', 'population_percent' => 3.0],
        ];

        foreach ($bloodTypes as $bt) {
            DB::table('blood_types')->insert(array_merge($bt, [
                'status'     => 'ACTIVE',
                'created_at' => now(),
                'updated_at' => now(),
            ]));
        }

        // Seed donation compatibility (same structure)
        $donations = [
            ['blood_type_id' => 1, 'can_donate_to_id' => 1],
            ['blood_type_id' => 1, 'can_donate_to_id' => 5],
            ['blood_type_id' => 2, 'can_donate_to_id' => 1],
            ['blood_type_id' => 2, 'can_donate_to_id' => 2],
            ['blood_type_id' => 2, 'can_donate_to_id' => 5],
            ['blood_type_id' => 2, 'can_donate_to_id' => 6],
            ['blood_type_id' => 8, 'can_donate_to_id' => 1],
            ['blood_type_id' => 8, 'can_donate_to_id' => 2],
            ['blood_type_id' => 8, 'can_donate_to_id' => 3],
            ['blood_type_id' => 8, 'can_donate_to_id' => 4],
            ['blood_type_id' => 8, 'can_donate_to_id' => 5],
            ['blood_type_id' => 8, 'can_donate_to_id' => 6],
            ['blood_type_id' => 8, 'can_donate_to_id' => 7],
            ['blood_type_id' => 8, 'can_donate_to_id' => 8],
        ];

        DB::table('blood_type_donations')->insert(
            array_map(fn($d) => array_merge($d, ['created_at' => now()]), $donations)
        );
    }
}`,
  },
];

export function BloodTypeLaravelMigrations() {
  return <BloodTypeMigrationPage lang={lang} migrations={migrations} />;
}
