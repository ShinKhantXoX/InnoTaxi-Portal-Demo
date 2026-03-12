import { BloodTypeMigrationPage, type MigrationItem, type MigLangConfig } from "./BloodTypeMigrationPage";

const lang: MigLangConfig = {
  key: "python",
  label: "Python",
  shortLabel: "Py",
  color: "#3776ab",
  bg: "#eff6ff",
  fileName: "migrations/versions/*.py",
  subtitle: "SQLAlchemy models & Alembic migration scripts",
};

const migrations: MigrationItem[] = [
  {
    label: "Create blood_types Table",
    tag: "SCHEMA",
    tagColor: "#e53935",
    tagBg: "#fef2f2",
    category: "schema",
    mysql: `# Python - Alembic Migration (MySQL)
# alembic revision --autogenerate -m "create_blood_types_table"

from alembic import op
import sqlalchemy as sa

revision = '001_create_blood_types'
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        'blood_types',
        sa.Column('id', sa.Integer(), autoincrement=True, nullable=False),
        sa.Column('code', sa.String(5), nullable=False),
        sa.Column('name', sa.String(50), nullable=False),
        sa.Column('rh_factor', sa.Enum('POSITIVE', 'NEGATIVE',
                  name='rh_factor_enum'), nullable=False),
        sa.Column('population_percent', sa.Numeric(5, 2),
                  server_default='0', nullable=False),
        sa.Column('status', sa.Enum('ACTIVE', 'INACTIVE',
                  name='status_enum'), server_default='ACTIVE', nullable=False),
        sa.Column('created_at', sa.TIMESTAMP(),
                  server_default=sa.text('CURRENT_TIMESTAMP'), nullable=False),
        sa.Column('updated_at', sa.TIMESTAMP(),
                  server_default=sa.text(
                      'CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'),
                  nullable=False),
        sa.Column('deleted_at', sa.TIMESTAMP(), nullable=True),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('code'),
    )


def downgrade() -> None:
    op.drop_table('blood_types')`,
    postgresql: `# Python - Alembic Migration (PostgreSQL)
# alembic revision --autogenerate -m "create_blood_types_table"

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

revision = '001_create_blood_types'
down_revision = None
branch_labels = None
depends_on = None

# Create ENUM types
rh_factor_enum = postgresql.ENUM('POSITIVE', 'NEGATIVE',
                                  name='rh_factor_enum', create_type=False)
status_enum = postgresql.ENUM('ACTIVE', 'INACTIVE',
                               name='status_enum', create_type=False)


def upgrade() -> None:
    # Create ENUM types first
    rh_factor_enum.create(op.get_bind(), checkfirst=True)
    status_enum.create(op.get_bind(), checkfirst=True)

    op.create_table(
        'blood_types',
        sa.Column('id', sa.Integer(), autoincrement=True, nullable=False),
        sa.Column('code', sa.String(5), nullable=False),
        sa.Column('name', sa.String(50), nullable=False),
        sa.Column('rh_factor', rh_factor_enum, nullable=False),
        sa.Column('population_percent', sa.Numeric(5, 2),
                  server_default='0', nullable=False),
        sa.Column('status', status_enum,
                  server_default='ACTIVE', nullable=False),
        sa.Column('created_at', sa.TIMESTAMP(),
                  server_default=sa.text('NOW()'), nullable=False),
        sa.Column('updated_at', sa.TIMESTAMP(),
                  server_default=sa.text('NOW()'), nullable=False),
        sa.Column('deleted_at', sa.TIMESTAMP(), nullable=True),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('code'),
    )


def downgrade() -> None:
    op.drop_table('blood_types')
    rh_factor_enum.drop(op.get_bind(), checkfirst=True)
    status_enum.drop(op.get_bind(), checkfirst=True)`,
  },
  {
    label: "Create blood_type_donations Table",
    tag: "SCHEMA",
    tagColor: "#1d4ed8",
    tagBg: "#eff6ff",
    category: "schema",
    mysql: `# Python - Alembic Migration (MySQL)
# alembic revision --autogenerate -m "create_blood_type_donations_table"

from alembic import op
import sqlalchemy as sa

revision = '002_create_blood_type_donations'
down_revision = '001_create_blood_types'


def upgrade() -> None:
    op.create_table(
        'blood_type_donations',
        sa.Column('id', sa.Integer(), autoincrement=True, nullable=False),
        sa.Column('blood_type_id', sa.Integer(), nullable=False),
        sa.Column('can_donate_to_id', sa.Integer(), nullable=False),
        sa.Column('created_at', sa.TIMESTAMP(),
                  server_default=sa.text('CURRENT_TIMESTAMP'), nullable=False),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['blood_type_id'], ['blood_types.id'],
                                 ondelete='CASCADE'),
        sa.ForeignKeyConstraint(['can_donate_to_id'], ['blood_types.id'],
                                 ondelete='CASCADE'),
    )
    op.create_index('ix_donations_blood_type_id',
                     'blood_type_donations', ['blood_type_id'])
    op.create_index('ix_donations_can_donate_to_id',
                     'blood_type_donations', ['can_donate_to_id'])


def downgrade() -> None:
    op.drop_table('blood_type_donations')`,
    postgresql: `# Python - Alembic Migration (PostgreSQL)
# alembic revision --autogenerate -m "create_blood_type_donations_table"

from alembic import op
import sqlalchemy as sa

revision = '002_create_blood_type_donations'
down_revision = '001_create_blood_types'


def upgrade() -> None:
    op.create_table(
        'blood_type_donations',
        sa.Column('id', sa.Integer(), autoincrement=True, nullable=False),
        sa.Column('blood_type_id', sa.Integer(), nullable=False),
        sa.Column('can_donate_to_id', sa.Integer(), nullable=False),
        sa.Column('created_at', sa.TIMESTAMP(),
                  server_default=sa.text('NOW()'), nullable=False),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['blood_type_id'], ['blood_types.id'],
                                 ondelete='CASCADE'),
        sa.ForeignKeyConstraint(['can_donate_to_id'], ['blood_types.id'],
                                 ondelete='CASCADE'),
    )
    op.create_index('ix_donations_blood_type_id',
                     'blood_type_donations', ['blood_type_id'])
    op.create_index('ix_donations_can_donate_to_id',
                     'blood_type_donations', ['can_donate_to_id'])


def downgrade() -> None:
    op.drop_table('blood_type_donations')`,
  },
  {
    label: "Create blood_type_acceptances Table",
    tag: "SCHEMA",
    tagColor: "#15803d",
    tagBg: "#f0fdf4",
    category: "schema",
    mysql: `# Python - Alembic Migration (MySQL)
# alembic revision --autogenerate -m "create_blood_type_acceptances_table"

from alembic import op
import sqlalchemy as sa

revision = '003_create_blood_type_acceptances'
down_revision = '002_create_blood_type_donations'


def upgrade() -> None:
    op.create_table(
        'blood_type_acceptances',
        sa.Column('id', sa.Integer(), autoincrement=True, nullable=False),
        sa.Column('blood_type_id', sa.Integer(), nullable=False),
        sa.Column('can_accept_from_id', sa.Integer(), nullable=False),
        sa.Column('created_at', sa.TIMESTAMP(),
                  server_default=sa.text('CURRENT_TIMESTAMP'), nullable=False),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['blood_type_id'], ['blood_types.id'],
                                 ondelete='CASCADE'),
        sa.ForeignKeyConstraint(['can_accept_from_id'], ['blood_types.id'],
                                 ondelete='CASCADE'),
    )
    op.create_index('ix_acceptances_blood_type_id',
                     'blood_type_acceptances', ['blood_type_id'])
    op.create_index('ix_acceptances_can_accept_from_id',
                     'blood_type_acceptances', ['can_accept_from_id'])


def downgrade() -> None:
    op.drop_table('blood_type_acceptances')`,
    postgresql: `# Python - Alembic Migration (PostgreSQL)
# alembic revision --autogenerate -m "create_blood_type_acceptances_table"

from alembic import op
import sqlalchemy as sa

revision = '003_create_blood_type_acceptances'
down_revision = '002_create_blood_type_donations'


def upgrade() -> None:
    op.create_table(
        'blood_type_acceptances',
        sa.Column('id', sa.Integer(), autoincrement=True, nullable=False),
        sa.Column('blood_type_id', sa.Integer(), nullable=False),
        sa.Column('can_accept_from_id', sa.Integer(), nullable=False),
        sa.Column('created_at', sa.TIMESTAMP(),
                  server_default=sa.text('NOW()'), nullable=False),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['blood_type_id'], ['blood_types.id'],
                                 ondelete='CASCADE'),
        sa.ForeignKeyConstraint(['can_accept_from_id'], ['blood_types.id'],
                                 ondelete='CASCADE'),
    )
    op.create_index('ix_acceptances_blood_type_id',
                     'blood_type_acceptances', ['blood_type_id'])
    op.create_index('ix_acceptances_can_accept_from_id',
                     'blood_type_acceptances', ['can_accept_from_id'])


def downgrade() -> None:
    op.drop_table('blood_type_acceptances')`,
  },
  {
    label: "Create drivers Table",
    tag: "SCHEMA",
    tagColor: "#9333ea",
    tagBg: "#faf5ff",
    category: "schema",
    mysql: `# Python - Alembic Migration (MySQL)
# alembic revision --autogenerate -m "create_drivers_table"

from alembic import op
import sqlalchemy as sa

revision = '004_create_drivers'
down_revision = '003_create_blood_type_acceptances'


def upgrade() -> None:
    op.create_table(
        'drivers',
        sa.Column('id', sa.Integer(), autoincrement=True, nullable=False),
        sa.Column('name', sa.String(100), nullable=False),
        sa.Column('phone', sa.String(20), nullable=True),
        sa.Column('blood_type_id', sa.Integer(), nullable=True),
        sa.Column('license_number', sa.String(50), nullable=True),
        sa.Column('status', sa.Enum('ACTIVE', 'INACTIVE',
                  name='status_enum'), server_default='ACTIVE', nullable=False),
        sa.Column('created_at', sa.TIMESTAMP(),
                  server_default=sa.text('CURRENT_TIMESTAMP'), nullable=False),
        sa.Column('updated_at', sa.TIMESTAMP(),
                  server_default=sa.text(
                      'CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'),
                  nullable=False),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('phone'),
        sa.UniqueConstraint('license_number'),
        sa.ForeignKeyConstraint(['blood_type_id'], ['blood_types.id'],
                                 ondelete='SET NULL'),
    )
    op.create_index('ix_drivers_blood_type_id', 'drivers', ['blood_type_id'])


def downgrade() -> None:
    op.drop_table('drivers')`,
    postgresql: `# Python - Alembic Migration (PostgreSQL)
# alembic revision --autogenerate -m "create_drivers_table"

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

revision = '004_create_drivers'
down_revision = '003_create_blood_type_acceptances'

status_enum = postgresql.ENUM('ACTIVE', 'INACTIVE',
                               name='status_enum', create_type=False)


def upgrade() -> None:
    op.create_table(
        'drivers',
        sa.Column('id', sa.Integer(), autoincrement=True, nullable=False),
        sa.Column('name', sa.String(100), nullable=False),
        sa.Column('phone', sa.String(20), nullable=True),
        sa.Column('blood_type_id', sa.Integer(), nullable=True),
        sa.Column('license_number', sa.String(50), nullable=True),
        sa.Column('status', status_enum,
                  server_default='ACTIVE', nullable=False),
        sa.Column('created_at', sa.TIMESTAMP(),
                  server_default=sa.text('NOW()'), nullable=False),
        sa.Column('updated_at', sa.TIMESTAMP(),
                  server_default=sa.text('NOW()'), nullable=False),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('phone'),
        sa.UniqueConstraint('license_number'),
        sa.ForeignKeyConstraint(['blood_type_id'], ['blood_types.id'],
                                 ondelete='SET NULL'),
    )
    op.create_index('ix_drivers_blood_type_id', 'drivers', ['blood_type_id'])


def downgrade() -> None:
    op.drop_table('drivers')`,
  },
  {
    label: "Create customers Table",
    tag: "SCHEMA",
    tagColor: "#ea580c",
    tagBg: "#fff7ed",
    category: "schema",
    mysql: `# Python - Alembic Migration (MySQL)
# alembic revision --autogenerate -m "create_customers_table"

from alembic import op
import sqlalchemy as sa

revision = '005_create_customers'
down_revision = '004_create_drivers'


def upgrade() -> None:
    op.create_table(
        'customers',
        sa.Column('id', sa.Integer(), autoincrement=True, nullable=False),
        sa.Column('name', sa.String(100), nullable=False),
        sa.Column('phone', sa.String(20), nullable=True),
        sa.Column('email', sa.String(100), nullable=True),
        sa.Column('blood_type_id', sa.Integer(), nullable=True),
        sa.Column('status', sa.Enum('ACTIVE', 'INACTIVE',
                  name='status_enum'), server_default='ACTIVE', nullable=False),
        sa.Column('created_at', sa.TIMESTAMP(),
                  server_default=sa.text('CURRENT_TIMESTAMP'), nullable=False),
        sa.Column('updated_at', sa.TIMESTAMP(),
                  server_default=sa.text(
                      'CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'),
                  nullable=False),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('phone'),
        sa.ForeignKeyConstraint(['blood_type_id'], ['blood_types.id'],
                                 ondelete='SET NULL'),
    )
    op.create_index('ix_customers_blood_type_id',
                     'customers', ['blood_type_id'])


def downgrade() -> None:
    op.drop_table('customers')`,
    postgresql: `# Python - Alembic Migration (PostgreSQL)
# alembic revision --autogenerate -m "create_customers_table"

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

revision = '005_create_customers'
down_revision = '004_create_drivers'

status_enum = postgresql.ENUM('ACTIVE', 'INACTIVE',
                               name='status_enum', create_type=False)


def upgrade() -> None:
    op.create_table(
        'customers',
        sa.Column('id', sa.Integer(), autoincrement=True, nullable=False),
        sa.Column('name', sa.String(100), nullable=False),
        sa.Column('phone', sa.String(20), nullable=True),
        sa.Column('email', sa.String(100), nullable=True),
        sa.Column('blood_type_id', sa.Integer(), nullable=True),
        sa.Column('status', status_enum,
                  server_default='ACTIVE', nullable=False),
        sa.Column('created_at', sa.TIMESTAMP(),
                  server_default=sa.text('NOW()'), nullable=False),
        sa.Column('updated_at', sa.TIMESTAMP(),
                  server_default=sa.text('NOW()'), nullable=False),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('phone'),
        sa.ForeignKeyConstraint(['blood_type_id'], ['blood_types.id'],
                                 ondelete='SET NULL'),
    )
    op.create_index('ix_customers_blood_type_id',
                     'customers', ['blood_type_id'])


def downgrade() -> None:
    op.drop_table('customers')`,
  },
  {
    label: "Seed Blood Types Data",
    tag: "SEEDER",
    tagColor: "#0891b2",
    tagBg: "#ecfeff",
    category: "seed",
    mysql: `# Python - SQLAlchemy Seeder (MySQL)
# python seeds/blood_type_seeder.py

from sqlalchemy import create_engine, text
from datetime import datetime

engine = create_engine('mysql+pymysql://user:pass@localhost/innotaxi')

blood_types = [
    {'id': 1, 'code': 'A+',  'name': 'A Positive',  'rh_factor': 'POSITIVE', 'population_percent': 25.5},
    {'id': 2, 'code': 'A-',  'name': 'A Negative',  'rh_factor': 'NEGATIVE', 'population_percent': 1.5},
    {'id': 3, 'code': 'B+',  'name': 'B Positive',  'rh_factor': 'POSITIVE', 'population_percent': 30.5},
    {'id': 4, 'code': 'B-',  'name': 'B Negative',  'rh_factor': 'NEGATIVE', 'population_percent': 1.0},
    {'id': 5, 'code': 'AB+', 'name': 'AB Positive', 'rh_factor': 'POSITIVE', 'population_percent': 5.0},
    {'id': 6, 'code': 'AB-', 'name': 'AB Negative', 'rh_factor': 'NEGATIVE', 'population_percent': 0.5},
    {'id': 7, 'code': 'O+',  'name': 'O Positive',  'rh_factor': 'POSITIVE', 'population_percent': 33.0},
    {'id': 8, 'code': 'O-',  'name': 'O Negative',  'rh_factor': 'NEGATIVE', 'population_percent': 3.0},
]

donations = [
    {'blood_type_id': 1, 'can_donate_to_id': 1},  # A+ -> A+
    {'blood_type_id': 1, 'can_donate_to_id': 5},  # A+ -> AB+
    {'blood_type_id': 2, 'can_donate_to_id': 1},  # A- -> A+
    {'blood_type_id': 2, 'can_donate_to_id': 2},  # A- -> A-
    {'blood_type_id': 2, 'can_donate_to_id': 5},  # A- -> AB+
    {'blood_type_id': 2, 'can_donate_to_id': 6},  # A- -> AB-
    # O- Universal Donor
    {'blood_type_id': 8, 'can_donate_to_id': 1},
    {'blood_type_id': 8, 'can_donate_to_id': 2},
    {'blood_type_id': 8, 'can_donate_to_id': 3},
    {'blood_type_id': 8, 'can_donate_to_id': 4},
    {'blood_type_id': 8, 'can_donate_to_id': 5},
    {'blood_type_id': 8, 'can_donate_to_id': 6},
    {'blood_type_id': 8, 'can_donate_to_id': 7},
    {'blood_type_id': 8, 'can_donate_to_id': 8},
]

with engine.begin() as conn:
    for bt in blood_types:
        conn.execute(text("""
            INSERT INTO blood_types (id, code, name, rh_factor, population_percent, status)
            VALUES (:id, :code, :name, :rh_factor, :population_percent, 'ACTIVE')
        """), bt)

    for d in donations:
        conn.execute(text("""
            INSERT INTO blood_type_donations (blood_type_id, can_donate_to_id)
            VALUES (:blood_type_id, :can_donate_to_id)
        """), d)

    print("Seeded 8 blood types and donation compatibility data.")`,
    postgresql: `# Python - SQLAlchemy Seeder (PostgreSQL)
# python seeds/blood_type_seeder.py

from sqlalchemy import create_engine, text

engine = create_engine('postgresql+psycopg2://user:pass@localhost/innotaxi')

blood_types = [
    {'id': 1, 'code': 'A+',  'name': 'A Positive',  'rh_factor': 'POSITIVE', 'population_percent': 25.5},
    {'id': 2, 'code': 'A-',  'name': 'A Negative',  'rh_factor': 'NEGATIVE', 'population_percent': 1.5},
    {'id': 3, 'code': 'B+',  'name': 'B Positive',  'rh_factor': 'POSITIVE', 'population_percent': 30.5},
    {'id': 4, 'code': 'B-',  'name': 'B Negative',  'rh_factor': 'NEGATIVE', 'population_percent': 1.0},
    {'id': 5, 'code': 'AB+', 'name': 'AB Positive', 'rh_factor': 'POSITIVE', 'population_percent': 5.0},
    {'id': 6, 'code': 'AB-', 'name': 'AB Negative', 'rh_factor': 'NEGATIVE', 'population_percent': 0.5},
    {'id': 7, 'code': 'O+',  'name': 'O Positive',  'rh_factor': 'POSITIVE', 'population_percent': 33.0},
    {'id': 8, 'code': 'O-',  'name': 'O Negative',  'rh_factor': 'NEGATIVE', 'population_percent': 3.0},
]

donations = [
    {'blood_type_id': 1, 'can_donate_to_id': 1},
    {'blood_type_id': 1, 'can_donate_to_id': 5},
    {'blood_type_id': 2, 'can_donate_to_id': 1},
    {'blood_type_id': 2, 'can_donate_to_id': 2},
    {'blood_type_id': 2, 'can_donate_to_id': 5},
    {'blood_type_id': 2, 'can_donate_to_id': 6},
    {'blood_type_id': 8, 'can_donate_to_id': 1},
    {'blood_type_id': 8, 'can_donate_to_id': 2},
    {'blood_type_id': 8, 'can_donate_to_id': 3},
    {'blood_type_id': 8, 'can_donate_to_id': 4},
    {'blood_type_id': 8, 'can_donate_to_id': 5},
    {'blood_type_id': 8, 'can_donate_to_id': 6},
    {'blood_type_id': 8, 'can_donate_to_id': 7},
    {'blood_type_id': 8, 'can_donate_to_id': 8},
]

with engine.begin() as conn:
    for bt in blood_types:
        conn.execute(text("""
            INSERT INTO blood_types (id, code, name, rh_factor, population_percent, status)
            VALUES (:id, :code, :name, :rh_factor, :population_percent, 'ACTIVE')
        """), bt)

    # Reset sequence
    conn.execute(text("SELECT setval('blood_types_id_seq', 8)"))

    for d in donations:
        conn.execute(text("""
            INSERT INTO blood_type_donations (blood_type_id, can_donate_to_id)
            VALUES (:blood_type_id, :can_donate_to_id)
        """), d)

    print("Seeded 8 blood types and donation compatibility data.")`,
  },
];

export function BloodTypePythonMigrations() {
  return <BloodTypeMigrationPage lang={lang} migrations={migrations} />;
}
