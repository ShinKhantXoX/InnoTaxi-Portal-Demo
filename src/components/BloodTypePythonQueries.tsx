import { BloodTypeQueryPage, type QueryItem, type LangConfig } from "./BloodTypeQueryPage";

const lang: LangConfig = {
  key: "python",
  label: "Python",
  shortLabel: "Py",
  color: "#3776ab",
  bg: "#eff6ff",
  fileName: "blood_type_repository.py",
  subtitle: "mysql-connector-python & psycopg2 implementations",
};

const queries: QueryItem[] = [
  {
    label: "Get All Blood Types",
    tag: "SELECT",
    tagColor: "#1d4ed8",
    tagBg: "#eff6ff",
    category: "all",
    mysql: `# Python - MySQL (using mysql-connector-python)
# Get All Blood Types with Driver & Customer counts
import mysql.connector
from mysql.connector import pooling

def get_all_blood_types(pool):
    conn = pool.get_connection()
    cursor = conn.cursor(dictionary=True)

    sql = """
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               bt.created_at, bt.updated_at,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.deleted_at IS NULL
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status,
                 bt.created_at, bt.updated_at
        ORDER BY bt.code ASC
    """

    cursor.execute(sql)
    results = cursor.fetchall()
    cursor.close()
    conn.close()
    return results

# Usage:
# pool = pooling.MySQLConnectionPool(pool_name="mypool", pool_size=5,
#     host="localhost", user="root", database="innotaxi")
# blood_types = get_all_blood_types(pool)`,
    postgresql: `# Python - PostgreSQL (using psycopg2)
# Get All Blood Types with Driver & Customer counts
import psycopg2
from psycopg2.extras import RealDictCursor

def get_all_blood_types(conn_string):
    conn = psycopg2.connect(conn_string)
    cursor = conn.cursor(cursor_factory=RealDictCursor)

    sql = """
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               bt.created_at, bt.updated_at,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.deleted_at IS NULL
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status,
                 bt.created_at, bt.updated_at
        ORDER BY bt.code ASC
    """

    cursor.execute(sql)
    results = cursor.fetchall()
    cursor.close()
    conn.close()
    return results

# Usage:
# conn_string = "postgresql://user:pass@localhost/innotaxi"
# blood_types = get_all_blood_types(conn_string)`,
  },
  {
    label: "List with Filter by Rh Factor",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `# Python - MySQL - Filter Blood Types by Rh Factor
def get_blood_types_by_rh_factor(pool, rh_factor):
    conn = pool.get_connection()
    cursor = conn.cursor(dictionary=True)

    sql = """
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.deleted_at IS NULL
          AND bt.rh_factor = %s
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status
        ORDER BY bt.code ASC
    """

    cursor.execute(sql, (rh_factor,))
    results = cursor.fetchall()
    cursor.close()
    conn.close()
    return results

# Usage:
# positive_types = get_blood_types_by_rh_factor(pool, "Positive")
# negative_types = get_blood_types_by_rh_factor(pool, "Negative")`,
    postgresql: `# Python - PostgreSQL - Filter Blood Types by Rh Factor
def get_blood_types_by_rh_factor(conn_string, rh_factor):
    conn = psycopg2.connect(conn_string)
    cursor = conn.cursor(cursor_factory=RealDictCursor)

    sql = """
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.deleted_at IS NULL
          AND bt.rh_factor = %s
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status
        ORDER BY bt.code ASC
    """

    cursor.execute(sql, (rh_factor,))
    results = cursor.fetchall()
    cursor.close()
    conn.close()
    return results

# Usage:
# positive_types = get_blood_types_by_rh_factor(conn_string, "Positive")
# negative_types = get_blood_types_by_rh_factor(conn_string, "Negative")`,
  },
  {
    label: "List with Filter by Status",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `# Python - MySQL - Filter Blood Types by Status
def get_blood_types_by_status(pool, status):
    conn = pool.get_connection()
    cursor = conn.cursor(dictionary=True)

    sql = """
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.deleted_at IS NULL
          AND bt.status = %s
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status
        ORDER BY bt.code ASC
    """

    cursor.execute(sql, (status,))
    results = cursor.fetchall()
    cursor.close()
    conn.close()
    return results

# Usage:
# active_types = get_blood_types_by_status(pool, "Active")
# inactive_types = get_blood_types_by_status(pool, "Inactive")`,
    postgresql: `# Python - PostgreSQL - Filter Blood Types by Status
def get_blood_types_by_status(conn_string, status):
    conn = psycopg2.connect(conn_string)
    cursor = conn.cursor(cursor_factory=RealDictCursor)

    sql = """
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.deleted_at IS NULL
          AND bt.status = %s
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status
        ORDER BY bt.code ASC
    """

    cursor.execute(sql, (status,))
    results = cursor.fetchall()
    cursor.close()
    conn.close()
    return results

# Usage:
# active_types = get_blood_types_by_status(conn_string, "Active")`,
  },
  {
    label: "List with Multi-Filter (Rh Factor + Status + Search)",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `# Python - MySQL - Advanced Multi-Filter with Pagination
def get_blood_types_filtered(pool, rh_factor=None, status=None,
                              search_term=None, page=1, page_size=10,
                              sort_by="code", sort_order="ASC"):
    conn = pool.get_connection()
    cursor = conn.cursor(dictionary=True)

    conditions = ["bt.deleted_at IS NULL"]
    params = []

    if rh_factor:
        conditions.append("bt.rh_factor = %s")
        params.append(rh_factor)
    if status:
        conditions.append("bt.status = %s")
        params.append(status)
    if search_term:
        conditions.append("(bt.code LIKE %s OR bt.name LIKE %s)")
        params.extend([f"%{search_term}%", f"%{search_term}%"])

    where_clause = " AND ".join(conditions)
    offset = (page - 1) * page_size

    # Count query
    count_sql = f"""
        SELECT COUNT(DISTINCT bt.id) AS total
        FROM blood_types bt
        WHERE {where_clause}
    """
    cursor.execute(count_sql, tuple(params))
    total_count = cursor.fetchone()["total"]

    # Data query with pagination
    data_sql = f"""
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE {where_clause}
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status
        ORDER BY bt.{sort_by} {sort_order}
        LIMIT %s OFFSET %s
    """
    cursor.execute(data_sql, tuple(params + [page_size, offset]))
    items = cursor.fetchall()

    cursor.close()
    conn.close()
    return {"items": items, "total_count": total_count}

# Usage:
# result = get_blood_types_filtered(pool,
#     rh_factor="Positive", status="Active", search_term="A",
#     page=1, page_size=10, sort_by="code", sort_order="ASC")`,
    postgresql: `# Python - PostgreSQL - Advanced Multi-Filter with Pagination
def get_blood_types_filtered(conn_string, rh_factor=None, status=None,
                              search_term=None, page=1, page_size=10,
                              sort_by="code", sort_order="ASC"):
    conn = psycopg2.connect(conn_string)
    cursor = conn.cursor(cursor_factory=RealDictCursor)

    conditions = ["bt.deleted_at IS NULL"]
    params = []

    if rh_factor:
        conditions.append("bt.rh_factor = %s")
        params.append(rh_factor)
    if status:
        conditions.append("bt.status = %s")
        params.append(status)
    if search_term:
        conditions.append("(bt.code ILIKE %s OR bt.name ILIKE %s)")
        params.extend([f"%{search_term}%", f"%{search_term}%"])

    where_clause = " AND ".join(conditions)
    offset = (page - 1) * page_size

    # Count query
    count_sql = f"""
        SELECT COUNT(DISTINCT bt.id) AS total
        FROM blood_types bt
        WHERE {where_clause}
    """
    cursor.execute(count_sql, tuple(params))
    total_count = cursor.fetchone()["total"]

    # Data query with pagination
    data_sql = f"""
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE {where_clause}
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status
        ORDER BY bt.{sort_by} {sort_order}
        LIMIT %s OFFSET %s
    """
    cursor.execute(data_sql, tuple(params + [page_size, offset]))
    items = cursor.fetchall()

    cursor.close()
    conn.close()
    return {"items": items, "total_count": total_count}

# Note: psycopg2 uses %s placeholders (same as MySQL connector).
# PostgreSQL uses ILIKE for case-insensitive search.`,
  },
  {
    label: "List with Filter by Donation Compatibility",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `# Python - MySQL - Filter Blood Types by Donation Compatibility
def get_compatible_recipients(pool, donor_code):
    conn = pool.get_connection()
    cursor = conn.cursor(dictionary=True)

    sql = """
        SELECT bt_recv.id, bt_recv.code, bt_recv.name,
               bt_recv.rh_factor, bt_recv.population_percent,
               bt_recv.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt_donor
        INNER JOIN blood_type_compatibility bc
            ON bc.donor_blood_type_id = bt_donor.id
            AND bc.compatibility_type = 'donation'
        INNER JOIN blood_types bt_recv
            ON bt_recv.id = bc.receiver_blood_type_id
        LEFT JOIN drivers d ON d.blood_type_id = bt_recv.id
        LEFT JOIN customers c ON c.blood_type_id = bt_recv.id
        WHERE bt_donor.code = %s
          AND bt_recv.deleted_at IS NULL
        GROUP BY bt_recv.id, bt_recv.code, bt_recv.name,
                 bt_recv.rh_factor, bt_recv.population_percent,
                 bt_recv.status
        ORDER BY bt_recv.code ASC
    """

    cursor.execute(sql, (donor_code,))
    results = cursor.fetchall()
    cursor.close()
    conn.close()
    return results

# Usage:
# recipients = get_compatible_recipients(pool, "O-")`,
    postgresql: `# Python - PostgreSQL - Filter Blood Types by Donation Compatibility
def get_compatible_recipients(conn_string, donor_code):
    conn = psycopg2.connect(conn_string)
    cursor = conn.cursor(cursor_factory=RealDictCursor)

    sql = """
        SELECT bt_recv.id, bt_recv.code, bt_recv.name,
               bt_recv.rh_factor, bt_recv.population_percent,
               bt_recv.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt_donor
        INNER JOIN blood_type_compatibility bc
            ON bc.donor_blood_type_id = bt_donor.id
            AND bc.compatibility_type = 'donation'
        INNER JOIN blood_types bt_recv
            ON bt_recv.id = bc.receiver_blood_type_id
        LEFT JOIN drivers d ON d.blood_type_id = bt_recv.id
        LEFT JOIN customers c ON c.blood_type_id = bt_recv.id
        WHERE bt_donor.code = %s
          AND bt_recv.deleted_at IS NULL
        GROUP BY bt_recv.id, bt_recv.code, bt_recv.name,
                 bt_recv.rh_factor, bt_recv.population_percent,
                 bt_recv.status
        ORDER BY bt_recv.code ASC
    """

    cursor.execute(sql, (donor_code,))
    results = cursor.fetchall()
    cursor.close()
    conn.close()
    return results

# Usage:
# recipients = get_compatible_recipients(conn_string, "O-")`,
  },
  {
    label: "List with Filter by Population Percentage Range",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `# Python - MySQL - Filter Blood Types by Population Percentage Range
def get_blood_types_by_population_range(pool, min_percent, max_percent):
    conn = pool.get_connection()
    cursor = conn.cursor(dictionary=True)

    sql = """
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.deleted_at IS NULL
          AND bt.population_percent BETWEEN %s AND %s
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status
        ORDER BY bt.population_percent DESC
    """

    cursor.execute(sql, (min_percent, max_percent))
    results = cursor.fetchall()
    cursor.close()
    conn.close()
    return results

# Usage:
# common_types = get_blood_types_by_population_range(pool, 20.0, 40.0)
# rare_types = get_blood_types_by_population_range(pool, 0.0, 5.0)`,
    postgresql: `# Python - PostgreSQL - Filter Blood Types by Population Percentage Range
def get_blood_types_by_population_range(conn_string, min_percent, max_percent):
    conn = psycopg2.connect(conn_string)
    cursor = conn.cursor(cursor_factory=RealDictCursor)

    sql = """
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.deleted_at IS NULL
          AND bt.population_percent BETWEEN %s AND %s
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status
        ORDER BY bt.population_percent DESC
    """

    cursor.execute(sql, (min_percent, max_percent))
    results = cursor.fetchall()
    cursor.close()
    conn.close()
    return results

# Usage:
# common_types = get_blood_types_by_population_range(conn_string, 20.0, 40.0)
# rare_types = get_blood_types_by_population_range(conn_string, 0.0, 5.0)`,
  },
  {
    label: "Get Blood Type by Code",
    tag: "SELECT",
    tagColor: "#1d4ed8",
    tagBg: "#eff6ff",
    category: "crud",
    mysql: `# Python - MySQL - Get Single Blood Type by Code
def get_blood_type_by_code(pool, code):
    conn = pool.get_connection()
    cursor = conn.cursor(dictionary=True)

    sql = """
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               bt.created_at, bt.updated_at,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.code = %s
          AND bt.deleted_at IS NULL
        GROUP BY bt.id
    """

    cursor.execute(sql, (code,))
    result = cursor.fetchone()
    cursor.close()
    conn.close()
    return result

# Usage:
# blood_type = get_blood_type_by_code(pool, "A+")`,
    postgresql: `# Python - PostgreSQL - Get Single Blood Type by Code
def get_blood_type_by_code(conn_string, code):
    conn = psycopg2.connect(conn_string)
    cursor = conn.cursor(cursor_factory=RealDictCursor)

    sql = """
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               bt.created_at, bt.updated_at,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.code = %s
          AND bt.deleted_at IS NULL
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status,
                 bt.created_at, bt.updated_at
    """

    cursor.execute(sql, (code,))
    result = cursor.fetchone()
    cursor.close()
    conn.close()
    return result

# Usage:
# blood_type = get_blood_type_by_code(conn_string, "A+")`,
  },
  {
    label: "Insert New Blood Type",
    tag: "INSERT",
    tagColor: "#bb4d00",
    tagBg: "#fef3c6",
    category: "crud",
    mysql: `# Python - MySQL - Insert New Blood Type
def insert_blood_type(pool, code, name, rh_factor, population_percent, status="Active"):
    conn = pool.get_connection()
    cursor = conn.cursor(dictionary=True)

    try:
        # Validate unique code
        cursor.execute(
            "SELECT COUNT(*) AS cnt FROM blood_types WHERE code = %s AND deleted_at IS NULL",
            (code,)
        )
        if cursor.fetchone()["cnt"] > 0:
            raise ValueError(f"Blood type with code '{code}' already exists.")

        sql = """
            INSERT INTO blood_types
                (code, name, rh_factor, population_percent, status, created_at, updated_at)
            VALUES
                (%s, %s, %s, %s, %s, NOW(), NOW())
        """

        cursor.execute(sql, (code, name, rh_factor, population_percent, status))
        conn.commit()
        new_id = cursor.lastrowid
        return new_id
    except Exception:
        conn.rollback()
        raise
    finally:
        cursor.close()
        conn.close()

# Usage:
# new_id = insert_blood_type(pool, "A+", "A Positive", "Positive", 25.50, "Active")`,
    postgresql: `# Python - PostgreSQL - Insert New Blood Type
def insert_blood_type(conn_string, code, name, rh_factor, population_percent, status="Active"):
    conn = psycopg2.connect(conn_string)
    cursor = conn.cursor(cursor_factory=RealDictCursor)

    try:
        # Validate unique code
        cursor.execute(
            "SELECT COUNT(*) AS cnt FROM blood_types WHERE code = %s AND deleted_at IS NULL",
            (code,)
        )
        if cursor.fetchone()["cnt"] > 0:
            raise ValueError(f"Blood type with code '{code}' already exists.")

        sql = """
            INSERT INTO blood_types
                (code, name, rh_factor, population_percent, status, created_at, updated_at)
            VALUES
                (%s, %s, %s, %s, %s, NOW(), NOW())
            RETURNING id
        """

        cursor.execute(sql, (code, name, rh_factor, population_percent, status))
        new_id = cursor.fetchone()["id"]
        conn.commit()
        return new_id
    except Exception:
        conn.rollback()
        raise
    finally:
        cursor.close()
        conn.close()

# Usage:
# new_id = insert_blood_type(conn_string, "A+", "A Positive", "Positive", 25.50, "Active")`,
  },
  {
    label: "Update Blood Type",
    tag: "UPDATE",
    tagColor: "#7c3aed",
    tagBg: "#f5f3ff",
    category: "crud",
    mysql: `# Python - MySQL - Update Blood Type
def update_blood_type(pool, blood_type_id, **kwargs):
    conn = pool.get_connection()
    cursor = conn.cursor()

    allowed_fields = {"code", "name", "rh_factor", "population_percent", "status"}
    updates = {k: v for k, v in kwargs.items() if k in allowed_fields and v is not None}

    if not updates:
        return False

    updates["updated_at"] = "NOW()"
    set_clauses = []
    params = []

    for key, value in updates.items():
        if value == "NOW()":
            set_clauses.append(f"{key} = NOW()")
        else:
            set_clauses.append(f"{key} = %s")
            params.append(value)

    params.append(blood_type_id)

    sql = f"""
        UPDATE blood_types
        SET {", ".join(set_clauses)}
        WHERE id = %s AND deleted_at IS NULL
    """

    try:
        cursor.execute(sql, tuple(params))
        conn.commit()
        return cursor.rowcount > 0
    except Exception:
        conn.rollback()
        raise
    finally:
        cursor.close()
        conn.close()

# Usage:
# updated = update_blood_type(pool, 1, name="A Positive (Updated)", population_percent=26.00)`,
    postgresql: `# Python - PostgreSQL - Update Blood Type
def update_blood_type(conn_string, blood_type_id, **kwargs):
    conn = psycopg2.connect(conn_string)
    cursor = conn.cursor()

    allowed_fields = {"code", "name", "rh_factor", "population_percent", "status"}
    updates = {k: v for k, v in kwargs.items() if k in allowed_fields and v is not None}

    if not updates:
        return False

    set_clauses = []
    params = []

    for key, value in updates.items():
        set_clauses.append(f"{key} = %s")
        params.append(value)

    set_clauses.append("updated_at = NOW()")
    params.append(blood_type_id)

    sql = f"""
        UPDATE blood_types
        SET {", ".join(set_clauses)}
        WHERE id = %s AND deleted_at IS NULL
        RETURNING id
    """

    try:
        cursor.execute(sql, tuple(params))
        result = cursor.fetchone()
        conn.commit()
        return result is not None
    except Exception:
        conn.rollback()
        raise
    finally:
        cursor.close()
        conn.close()

# Usage:
# updated = update_blood_type(conn_string, 1, name="A Positive (Updated)", population_percent=26.00)`,
  },
  {
    label: "Delete Blood Type (Soft Delete)",
    tag: "DELETE",
    tagColor: "#e53935",
    tagBg: "#fef2f2",
    category: "crud",
    mysql: `# Python - MySQL - Soft Delete Blood Type
def soft_delete_blood_type(pool, blood_type_id):
    conn = pool.get_connection()
    cursor = conn.cursor(dictionary=True)

    try:
        # Check for linked drivers/customers
        cursor.execute("""
            SELECT
                (SELECT COUNT(*) FROM drivers WHERE blood_type_id = %s) AS driver_count,
                (SELECT COUNT(*) FROM customers WHERE blood_type_id = %s) AS customer_count
        """, (blood_type_id, blood_type_id))

        counts = cursor.fetchone()
        if counts["driver_count"] > 0 or counts["customer_count"] > 0:
            raise RuntimeError(
                f"Cannot delete: {counts['driver_count']} drivers and "
                f"{counts['customer_count']} customers are linked."
            )

        # Soft delete compatibility records
        cursor.execute("""
            UPDATE blood_type_compatibility SET deleted_at = NOW()
            WHERE donor_blood_type_id = %s OR receiver_blood_type_id = %s
        """, (blood_type_id, blood_type_id))

        # Soft delete the blood type
        cursor.execute("""
            UPDATE blood_types SET deleted_at = NOW(), updated_at = NOW()
            WHERE id = %s AND deleted_at IS NULL
        """, (blood_type_id,))

        affected = cursor.rowcount
        conn.commit()
        return affected > 0
    except Exception:
        conn.rollback()
        raise
    finally:
        cursor.close()
        conn.close()

# Usage:
# deleted = soft_delete_blood_type(pool, 1)`,
    postgresql: `# Python - PostgreSQL - Soft Delete Blood Type
def soft_delete_blood_type(conn_string, blood_type_id):
    conn = psycopg2.connect(conn_string)
    cursor = conn.cursor(cursor_factory=RealDictCursor)

    try:
        # Check for linked drivers/customers
        cursor.execute("""
            SELECT
                (SELECT COUNT(*) FROM drivers WHERE blood_type_id = %s) AS driver_count,
                (SELECT COUNT(*) FROM customers WHERE blood_type_id = %s) AS customer_count
        """, (blood_type_id, blood_type_id))

        counts = cursor.fetchone()
        if counts["driver_count"] > 0 or counts["customer_count"] > 0:
            raise RuntimeError(
                f"Cannot delete: {counts['driver_count']} drivers and "
                f"{counts['customer_count']} customers are linked."
            )

        # Soft delete compatibility records
        cursor.execute("""
            UPDATE blood_type_compatibility SET deleted_at = NOW()
            WHERE donor_blood_type_id = %s OR receiver_blood_type_id = %s
        """, (blood_type_id, blood_type_id))

        # Soft delete the blood type
        cursor.execute("""
            UPDATE blood_types SET deleted_at = NOW(), updated_at = NOW()
            WHERE id = %s AND deleted_at IS NULL
            RETURNING id
        """, (blood_type_id,))

        result = cursor.fetchone()
        conn.commit()
        return result is not None
    except Exception:
        conn.rollback()
        raise
    finally:
        cursor.close()
        conn.close()

# Usage:
# deleted = soft_delete_blood_type(conn_string, 1)`,
  },
  {
    label: "Delete Blood Type (Hard Delete)",
    tag: "DELETE",
    tagColor: "#e53935",
    tagBg: "#fef2f2",
    category: "crud",
    mysql: `# Python - MySQL - Hard Delete Blood Type (Permanent)
def hard_delete_blood_type(pool, blood_type_id):
    conn = pool.get_connection()
    cursor = conn.cursor()

    try:
        # Delete compatibility records first (FK constraint)
        cursor.execute(
            "DELETE FROM blood_type_compatibility WHERE donor_blood_type_id = %s OR receiver_blood_type_id = %s",
            (blood_type_id, blood_type_id)
        )

        # Delete donation records
        cursor.execute(
            "DELETE FROM blood_type_donations WHERE blood_type_id = %s OR can_donate_to_id = %s",
            (blood_type_id, blood_type_id)
        )

        # Delete acceptance records
        cursor.execute(
            "DELETE FROM blood_type_acceptances WHERE blood_type_id = %s OR can_accept_from_id = %s",
            (blood_type_id, blood_type_id)
        )

        # Nullify driver references
        cursor.execute("UPDATE drivers SET blood_type_id = NULL WHERE blood_type_id = %s", (blood_type_id,))

        # Nullify customer references
        cursor.execute("UPDATE customers SET blood_type_id = NULL WHERE blood_type_id = %s", (blood_type_id,))

        # Delete the blood type
        cursor.execute("DELETE FROM blood_types WHERE id = %s", (blood_type_id,))
        affected = cursor.rowcount

        conn.commit()
        return affected > 0
    except Exception:
        conn.rollback()
        raise
    finally:
        cursor.close()
        conn.close()

# Usage:
# deleted = hard_delete_blood_type(pool, 1)`,
    postgresql: `# Python - PostgreSQL - Hard Delete Blood Type (Permanent)
def hard_delete_blood_type(conn_string, blood_type_id):
    conn = psycopg2.connect(conn_string)
    cursor = conn.cursor()

    try:
        # Delete compatibility records first (FK constraint)
        cursor.execute(
            "DELETE FROM blood_type_compatibility WHERE donor_blood_type_id = %s OR receiver_blood_type_id = %s",
            (blood_type_id, blood_type_id)
        )

        # Delete donation records
        cursor.execute(
            "DELETE FROM blood_type_donations WHERE blood_type_id = %s OR can_donate_to_id = %s",
            (blood_type_id, blood_type_id)
        )

        # Delete acceptance records
        cursor.execute(
            "DELETE FROM blood_type_acceptances WHERE blood_type_id = %s OR can_accept_from_id = %s",
            (blood_type_id, blood_type_id)
        )

        # Nullify driver references
        cursor.execute("UPDATE drivers SET blood_type_id = NULL WHERE blood_type_id = %s", (blood_type_id,))

        # Nullify customer references
        cursor.execute("UPDATE customers SET blood_type_id = NULL WHERE blood_type_id = %s", (blood_type_id,))

        # Delete the blood type
        cursor.execute("DELETE FROM blood_types WHERE id = %s", (blood_type_id,))
        affected = cursor.rowcount

        conn.commit()
        return affected > 0
    except Exception:
        conn.rollback()
        raise
    finally:
        cursor.close()
        conn.close()

# Usage:
# deleted = hard_delete_blood_type(conn_string, 1)`,
  },
];

export function BloodTypePythonQueries() {
  return <BloodTypeQueryPage lang={lang} queries={queries} />;
}
