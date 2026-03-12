import { BloodTypeMigrationPage, type MigrationItem, type MigLangConfig } from "./BloodTypeMigrationPage";

const lang: MigLangConfig = {
  key: "nodejs",
  label: "Node.js",
  shortLabel: "N",
  color: "#3c873a",
  bg: "#f0fdf4",
  fileName: "migrations/*.js",
  subtitle: "Knex.js schema builder migrations & seed files",
};

const migrations: MigrationItem[] = [
  {
    label: "Create blood_types Table",
    tag: "SCHEMA",
    tagColor: "#e53935",
    tagBg: "#fef2f2",
    category: "schema",
    mysql: `// Node.js - Knex.js Migration (MySQL)
// npx knex migrate:make create_blood_types_table

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('blood_types', (table) => {
    table.increments('id').primary();
    table.string('code', 5).notNullable().unique();
    table.string('name', 50).notNullable();
    table.enum('rh_factor', ['POSITIVE', 'NEGATIVE']).notNullable();
    table.decimal('population_percent', 5, 2).notNullable().defaultTo(0);
    table.enum('status', ['ACTIVE', 'INACTIVE']).notNullable().defaultTo('ACTIVE');
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(
      knex.raw('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
    );
    table.timestamp('deleted_at').nullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('blood_types');
};`,
    postgresql: `// Node.js - Knex.js Migration (PostgreSQL)
// npx knex migrate:make create_blood_types_table

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  // Create custom ENUM types
  await knex.raw(\`
    DO $$ BEGIN
      CREATE TYPE rh_factor_enum AS ENUM ('POSITIVE', 'NEGATIVE');
    EXCEPTION
      WHEN duplicate_object THEN null;
    END $$;
  \`);

  await knex.raw(\`
    DO $$ BEGIN
      CREATE TYPE status_enum AS ENUM ('ACTIVE', 'INACTIVE');
    EXCEPTION
      WHEN duplicate_object THEN null;
    END $$;
  \`);

  return knex.schema.createTable('blood_types', (table) => {
    table.increments('id').primary();
    table.string('code', 5).notNullable().unique();
    table.string('name', 50).notNullable();
    table.specificType('rh_factor', 'rh_factor_enum').notNullable();
    table.decimal('population_percent', 5, 2).notNullable().defaultTo(0);
    table.specificType('status', 'status_enum').notNullable().defaultTo('ACTIVE');
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(knex.fn.now());
    table.timestamp('deleted_at').nullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
  await knex.schema.dropTableIfExists('blood_types');
  await knex.raw('DROP TYPE IF EXISTS rh_factor_enum');
  await knex.raw('DROP TYPE IF EXISTS status_enum');
};`,
  },
  {
    label: "Create blood_type_donations Table",
    tag: "SCHEMA",
    tagColor: "#1d4ed8",
    tagBg: "#eff6ff",
    category: "schema",
    mysql: `// Node.js - Knex.js Migration (MySQL)
// npx knex migrate:make create_blood_type_donations_table

exports.up = function(knex) {
  return knex.schema.createTable('blood_type_donations', (table) => {
    table.increments('id').primary();
    table.integer('blood_type_id').unsigned().notNullable()
      .references('id').inTable('blood_types')
      .onDelete('CASCADE');
    table.integer('can_donate_to_id').unsigned().notNullable()
      .references('id').inTable('blood_types')
      .onDelete('CASCADE');
    table.timestamp('created_at').defaultTo(knex.fn.now());

    table.index('blood_type_id');
    table.index('can_donate_to_id');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('blood_type_donations');
};`,
    postgresql: `// Node.js - Knex.js Migration (PostgreSQL)
// npx knex migrate:make create_blood_type_donations_table

exports.up = function(knex) {
  return knex.schema.createTable('blood_type_donations', (table) => {
    table.increments('id').primary();
    table.integer('blood_type_id').notNullable()
      .references('id').inTable('blood_types')
      .onDelete('CASCADE');
    table.integer('can_donate_to_id').notNullable()
      .references('id').inTable('blood_types')
      .onDelete('CASCADE');
    table.timestamp('created_at').defaultTo(knex.fn.now());

    table.index('blood_type_id');
    table.index('can_donate_to_id');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('blood_type_donations');
};`,
  },
  {
    label: "Create blood_type_acceptances Table",
    tag: "SCHEMA",
    tagColor: "#15803d",
    tagBg: "#f0fdf4",
    category: "schema",
    mysql: `// Node.js - Knex.js Migration (MySQL)
// npx knex migrate:make create_blood_type_acceptances_table

exports.up = function(knex) {
  return knex.schema.createTable('blood_type_acceptances', (table) => {
    table.increments('id').primary();
    table.integer('blood_type_id').unsigned().notNullable()
      .references('id').inTable('blood_types')
      .onDelete('CASCADE');
    table.integer('can_accept_from_id').unsigned().notNullable()
      .references('id').inTable('blood_types')
      .onDelete('CASCADE');
    table.timestamp('created_at').defaultTo(knex.fn.now());

    table.index('blood_type_id');
    table.index('can_accept_from_id');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('blood_type_acceptances');
};`,
    postgresql: `// Node.js - Knex.js Migration (PostgreSQL)
// npx knex migrate:make create_blood_type_acceptances_table

exports.up = function(knex) {
  return knex.schema.createTable('blood_type_acceptances', (table) => {
    table.increments('id').primary();
    table.integer('blood_type_id').notNullable()
      .references('id').inTable('blood_types')
      .onDelete('CASCADE');
    table.integer('can_accept_from_id').notNullable()
      .references('id').inTable('blood_types')
      .onDelete('CASCADE');
    table.timestamp('created_at').defaultTo(knex.fn.now());

    table.index('blood_type_id');
    table.index('can_accept_from_id');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('blood_type_acceptances');
};`,
  },
  {
    label: "Create drivers Table",
    tag: "SCHEMA",
    tagColor: "#9333ea",
    tagBg: "#faf5ff",
    category: "schema",
    mysql: `// Node.js - Knex.js Migration (MySQL)
// npx knex migrate:make create_drivers_table

exports.up = function(knex) {
  return knex.schema.createTable('drivers', (table) => {
    table.increments('id').primary();
    table.string('name', 100).notNullable();
    table.string('phone', 20).unique().nullable();
    table.integer('blood_type_id').unsigned().nullable()
      .references('id').inTable('blood_types')
      .onDelete('SET NULL');
    table.string('license_number', 50).unique().nullable();
    table.enum('status', ['ACTIVE', 'INACTIVE']).notNullable().defaultTo('ACTIVE');
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(
      knex.raw('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
    );
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('drivers');
};`,
    postgresql: `// Node.js - Knex.js Migration (PostgreSQL)
// npx knex migrate:make create_drivers_table

exports.up = function(knex) {
  return knex.schema.createTable('drivers', (table) => {
    table.increments('id').primary();
    table.string('name', 100).notNullable();
    table.string('phone', 20).unique().nullable();
    table.integer('blood_type_id').nullable()
      .references('id').inTable('blood_types')
      .onDelete('SET NULL');
    table.string('license_number', 50).unique().nullable();
    table.specificType('status', 'status_enum').notNullable().defaultTo('ACTIVE');
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(knex.fn.now());
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('drivers');
};`,
  },
  {
    label: "Create customers Table",
    tag: "SCHEMA",
    tagColor: "#ea580c",
    tagBg: "#fff7ed",
    category: "schema",
    mysql: `// Node.js - Knex.js Migration (MySQL)
// npx knex migrate:make create_customers_table

exports.up = function(knex) {
  return knex.schema.createTable('customers', (table) => {
    table.increments('id').primary();
    table.string('name', 100).notNullable();
    table.string('phone', 20).unique().nullable();
    table.string('email', 100).nullable();
    table.integer('blood_type_id').unsigned().nullable()
      .references('id').inTable('blood_types')
      .onDelete('SET NULL');
    table.enum('status', ['ACTIVE', 'INACTIVE']).notNullable().defaultTo('ACTIVE');
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(
      knex.raw('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
    );
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('customers');
};`,
    postgresql: `// Node.js - Knex.js Migration (PostgreSQL)
// npx knex migrate:make create_customers_table

exports.up = function(knex) {
  return knex.schema.createTable('customers', (table) => {
    table.increments('id').primary();
    table.string('name', 100).notNullable();
    table.string('phone', 20).unique().nullable();
    table.string('email', 100).nullable();
    table.integer('blood_type_id').nullable()
      .references('id').inTable('blood_types')
      .onDelete('SET NULL');
    table.specificType('status', 'status_enum').notNullable().defaultTo('ACTIVE');
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(knex.fn.now());
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('customers');
};`,
  },
  {
    label: "Seed Blood Types Data",
    tag: "SEEDER",
    tagColor: "#0891b2",
    tagBg: "#ecfeff",
    category: "seed",
    mysql: `// Node.js - Knex.js Seed (MySQL)
// npx knex seed:make blood_types

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function(knex) {
  // Clear existing data
  await knex('blood_type_donations').del();
  await knex('blood_type_acceptances').del();
  await knex('blood_types').del();

  // Insert blood types
  await knex('blood_types').insert([
    { id: 1, code: 'A+',  name: 'A Positive',  rh_factor: 'POSITIVE', population_percent: 25.5, status: 'ACTIVE' },
    { id: 2, code: 'A-',  name: 'A Negative',  rh_factor: 'NEGATIVE', population_percent: 1.5,  status: 'ACTIVE' },
    { id: 3, code: 'B+',  name: 'B Positive',  rh_factor: 'POSITIVE', population_percent: 30.5, status: 'ACTIVE' },
    { id: 4, code: 'B-',  name: 'B Negative',  rh_factor: 'NEGATIVE', population_percent: 1.0,  status: 'ACTIVE' },
    { id: 5, code: 'AB+', name: 'AB Positive', rh_factor: 'POSITIVE', population_percent: 5.0,  status: 'ACTIVE' },
    { id: 6, code: 'AB-', name: 'AB Negative', rh_factor: 'NEGATIVE', population_percent: 0.5,  status: 'ACTIVE' },
    { id: 7, code: 'O+',  name: 'O Positive',  rh_factor: 'POSITIVE', population_percent: 33.0, status: 'ACTIVE' },
    { id: 8, code: 'O-',  name: 'O Negative',  rh_factor: 'NEGATIVE', population_percent: 3.0,  status: 'ACTIVE' },
  ]);

  // Insert donation compatibility
  await knex('blood_type_donations').insert([
    { blood_type_id: 1, can_donate_to_id: 1 }, // A+ -> A+
    { blood_type_id: 1, can_donate_to_id: 5 }, // A+ -> AB+
    { blood_type_id: 2, can_donate_to_id: 1 }, // A- -> A+
    { blood_type_id: 2, can_donate_to_id: 2 }, // A- -> A-
    { blood_type_id: 2, can_donate_to_id: 5 }, // A- -> AB+
    { blood_type_id: 2, can_donate_to_id: 6 }, // A- -> AB-
    // O- Universal Donor
    { blood_type_id: 8, can_donate_to_id: 1 },
    { blood_type_id: 8, can_donate_to_id: 2 },
    { blood_type_id: 8, can_donate_to_id: 3 },
    { blood_type_id: 8, can_donate_to_id: 4 },
    { blood_type_id: 8, can_donate_to_id: 5 },
    { blood_type_id: 8, can_donate_to_id: 6 },
    { blood_type_id: 8, can_donate_to_id: 7 },
    { blood_type_id: 8, can_donate_to_id: 8 },
  ]);
};`,
    postgresql: `// Node.js - Knex.js Seed (PostgreSQL)
// npx knex seed:make blood_types

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function(knex) {
  // Clear existing data (cascade)
  await knex('blood_type_donations').del();
  await knex('blood_type_acceptances').del();
  await knex('blood_types').del();

  // Reset sequence
  await knex.raw("ALTER SEQUENCE blood_types_id_seq RESTART WITH 1");

  // Insert blood types
  await knex('blood_types').insert([
    { id: 1, code: 'A+',  name: 'A Positive',  rh_factor: 'POSITIVE', population_percent: 25.5, status: 'ACTIVE' },
    { id: 2, code: 'A-',  name: 'A Negative',  rh_factor: 'NEGATIVE', population_percent: 1.5,  status: 'ACTIVE' },
    { id: 3, code: 'B+',  name: 'B Positive',  rh_factor: 'POSITIVE', population_percent: 30.5, status: 'ACTIVE' },
    { id: 4, code: 'B-',  name: 'B Negative',  rh_factor: 'NEGATIVE', population_percent: 1.0,  status: 'ACTIVE' },
    { id: 5, code: 'AB+', name: 'AB Positive', rh_factor: 'POSITIVE', population_percent: 5.0,  status: 'ACTIVE' },
    { id: 6, code: 'AB-', name: 'AB Negative', rh_factor: 'NEGATIVE', population_percent: 0.5,  status: 'ACTIVE' },
    { id: 7, code: 'O+',  name: 'O Positive',  rh_factor: 'POSITIVE', population_percent: 33.0, status: 'ACTIVE' },
    { id: 8, code: 'O-',  name: 'O Negative',  rh_factor: 'NEGATIVE', population_percent: 3.0,  status: 'ACTIVE' },
  ]);

  // Update sequence to next value
  await knex.raw("SELECT setval('blood_types_id_seq', 8)");

  // Insert donation compatibility
  await knex('blood_type_donations').insert([
    { blood_type_id: 1, can_donate_to_id: 1 },
    { blood_type_id: 1, can_donate_to_id: 5 },
    { blood_type_id: 2, can_donate_to_id: 1 },
    { blood_type_id: 2, can_donate_to_id: 2 },
    { blood_type_id: 2, can_donate_to_id: 5 },
    { blood_type_id: 2, can_donate_to_id: 6 },
    { blood_type_id: 8, can_donate_to_id: 1 },
    { blood_type_id: 8, can_donate_to_id: 2 },
    { blood_type_id: 8, can_donate_to_id: 3 },
    { blood_type_id: 8, can_donate_to_id: 4 },
    { blood_type_id: 8, can_donate_to_id: 5 },
    { blood_type_id: 8, can_donate_to_id: 6 },
    { blood_type_id: 8, can_donate_to_id: 7 },
    { blood_type_id: 8, can_donate_to_id: 8 },
  ]);
};`,
  },
];

export function BloodTypeNodejsMigrations() {
  return <BloodTypeMigrationPage lang={lang} migrations={migrations} />;
}
