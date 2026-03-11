import { BloodTypeQueryPage, type QueryItem, type LangConfig } from "./BloodTypeQueryPage";

const lang: LangConfig = {
  key: "nodejs",
  label: "Node.js",
  shortLabel: "N",
  color: "#3c873a",
  bg: "#f0fdf4",
  fileName: "bloodTypeRepository.js",
  subtitle: "mysql2 & pg (node-postgres) implementations",
};

const queries: QueryItem[] = [
  {
    label: "Get All Blood Types",
    tag: "SELECT",
    tagColor: "#1d4ed8",
    tagBg: "#eff6ff",
    category: "all",
    mysql: `// Node.js - MySQL (using mysql2/promise)
// Get All Blood Types with Driver & Customer counts
const mysql = require('mysql2/promise');

async function getAllBloodTypes(pool) {
  const sql = \`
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
    ORDER BY bt.code ASC\`;

  const [rows] = await pool.execute(sql);
  return rows;
}

// Usage:
// const pool = mysql.createPool({ host: 'localhost', user: 'root', database: 'innotaxi' });
// const bloodTypes = await getAllBloodTypes(pool);`,
    postgresql: `// Node.js - PostgreSQL (using pg)
// Get All Blood Types with Driver & Customer counts
const { Pool } = require('pg');

async function getAllBloodTypes(pool) {
  const sql = \`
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
    ORDER BY bt.code ASC\`;

  const { rows } = await pool.query(sql);
  return rows;
}

// Usage:
// const pool = new Pool({ connectionString: 'postgresql://user:pass@localhost/innotaxi' });
// const bloodTypes = await getAllBloodTypes(pool);`,
  },
  {
    label: "List with Filter by Rh Factor",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Node.js - MySQL - Filter Blood Types by Rh Factor
async function getBloodTypesByRhFactor(pool, rhFactor) {
  const sql = \`
    SELECT bt.id, bt.code, bt.name, bt.rh_factor,
           bt.population_percent, bt.status,
           COUNT(DISTINCT d.id) AS driver_count,
           COUNT(DISTINCT c.id) AS customer_count
    FROM blood_types bt
    LEFT JOIN drivers d ON d.blood_type_id = bt.id
    LEFT JOIN customers c ON c.blood_type_id = bt.id
    WHERE bt.deleted_at IS NULL
      AND bt.rh_factor = ?
    GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
             bt.population_percent, bt.status
    ORDER BY bt.code ASC\`;

  const [rows] = await pool.execute(sql, [rhFactor]);
  return rows;
}

// Usage:
// const positiveTypes = await getBloodTypesByRhFactor(pool, 'Positive');
// const negativeTypes = await getBloodTypesByRhFactor(pool, 'Negative');`,
    postgresql: `// Node.js - PostgreSQL - Filter Blood Types by Rh Factor
async function getBloodTypesByRhFactor(pool, rhFactor) {
  const sql = \`
    SELECT bt.id, bt.code, bt.name, bt.rh_factor,
           bt.population_percent, bt.status,
           COUNT(DISTINCT d.id) AS driver_count,
           COUNT(DISTINCT c.id) AS customer_count
    FROM blood_types bt
    LEFT JOIN drivers d ON d.blood_type_id = bt.id
    LEFT JOIN customers c ON c.blood_type_id = bt.id
    WHERE bt.deleted_at IS NULL
      AND bt.rh_factor = $1
    GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
             bt.population_percent, bt.status
    ORDER BY bt.code ASC\`;

  const { rows } = await pool.query(sql, [rhFactor]);
  return rows;
}

// Usage:
// const positiveTypes = await getBloodTypesByRhFactor(pool, 'Positive');
// const negativeTypes = await getBloodTypesByRhFactor(pool, 'Negative');`,
  },
  {
    label: "List with Filter by Status",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Node.js - MySQL - Filter Blood Types by Status
async function getBloodTypesByStatus(pool, status) {
  const sql = \`
    SELECT bt.id, bt.code, bt.name, bt.rh_factor,
           bt.population_percent, bt.status,
           COUNT(DISTINCT d.id) AS driver_count,
           COUNT(DISTINCT c.id) AS customer_count
    FROM blood_types bt
    LEFT JOIN drivers d ON d.blood_type_id = bt.id
    LEFT JOIN customers c ON c.blood_type_id = bt.id
    WHERE bt.deleted_at IS NULL
      AND bt.status = ?
    GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
             bt.population_percent, bt.status
    ORDER BY bt.code ASC\`;

  const [rows] = await pool.execute(sql, [status]);
  return rows;
}

// Usage:
// const activeTypes = await getBloodTypesByStatus(pool, 'Active');
// const inactiveTypes = await getBloodTypesByStatus(pool, 'Inactive');`,
    postgresql: `// Node.js - PostgreSQL - Filter Blood Types by Status
async function getBloodTypesByStatus(pool, status) {
  const sql = \`
    SELECT bt.id, bt.code, bt.name, bt.rh_factor,
           bt.population_percent, bt.status,
           COUNT(DISTINCT d.id) AS driver_count,
           COUNT(DISTINCT c.id) AS customer_count
    FROM blood_types bt
    LEFT JOIN drivers d ON d.blood_type_id = bt.id
    LEFT JOIN customers c ON c.blood_type_id = bt.id
    WHERE bt.deleted_at IS NULL
      AND bt.status = $1
    GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
             bt.population_percent, bt.status
    ORDER BY bt.code ASC\`;

  const { rows } = await pool.query(sql, [status]);
  return rows;
}

// Usage:
// const activeTypes = await getBloodTypesByStatus(pool, 'Active');
// const inactiveTypes = await getBloodTypesByStatus(pool, 'Inactive');`,
  },
  {
    label: "List with Multi-Filter (Rh Factor + Status + Search)",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Node.js - MySQL - Advanced Multi-Filter with Pagination
async function getBloodTypesFiltered(pool, { rhFactor, status, searchTerm, page = 1, pageSize = 10, sortBy = 'code', sortOrder = 'ASC' }) {
  const conditions = ['bt.deleted_at IS NULL'];
  const params = [];

  if (rhFactor) {
    conditions.push('bt.rh_factor = ?');
    params.push(rhFactor);
  }
  if (status) {
    conditions.push('bt.status = ?');
    params.push(status);
  }
  if (searchTerm) {
    conditions.push('(bt.code LIKE ? OR bt.name LIKE ?)');
    params.push(\`%\${searchTerm}%\`, \`%\${searchTerm}%\`);
  }

  const whereClause = conditions.join(' AND ');
  const offset = (page - 1) * pageSize;

  // Count query
  const countSql = \`SELECT COUNT(DISTINCT bt.id) AS total FROM blood_types bt WHERE \${whereClause}\`;
  const [countRows] = await pool.execute(countSql, params);
  const totalCount = countRows[0].total;

  // Data query with pagination
  const dataSql = \`
    SELECT bt.id, bt.code, bt.name, bt.rh_factor,
           bt.population_percent, bt.status,
           COUNT(DISTINCT d.id) AS driver_count,
           COUNT(DISTINCT c.id) AS customer_count
    FROM blood_types bt
    LEFT JOIN drivers d ON d.blood_type_id = bt.id
    LEFT JOIN customers c ON c.blood_type_id = bt.id
    WHERE \${whereClause}
    GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
             bt.population_percent, bt.status
    ORDER BY bt.\${sortBy} \${sortOrder}
    LIMIT ? OFFSET ?\`;

  const [rows] = await pool.execute(dataSql, [...params, pageSize, offset]);
  return { items: rows, totalCount };
}

// Usage:
// const { items, totalCount } = await getBloodTypesFiltered(pool, {
//   rhFactor: 'Positive', status: 'Active', searchTerm: 'A',
//   page: 1, pageSize: 10, sortBy: 'code', sortOrder: 'ASC'
// });`,
    postgresql: `// Node.js - PostgreSQL - Advanced Multi-Filter with Pagination
async function getBloodTypesFiltered(pool, { rhFactor, status, searchTerm, page = 1, pageSize = 10, sortBy = 'code', sortOrder = 'ASC' }) {
  const conditions = ['bt.deleted_at IS NULL'];
  const params = [];
  let paramIdx = 1;

  if (rhFactor) {
    conditions.push(\`bt.rh_factor = $\${paramIdx++}\`);
    params.push(rhFactor);
  }
  if (status) {
    conditions.push(\`bt.status = $\${paramIdx++}\`);
    params.push(status);
  }
  if (searchTerm) {
    conditions.push(\`(bt.code ILIKE $\${paramIdx} OR bt.name ILIKE $\${paramIdx})\`);
    params.push(\`%\${searchTerm}%\`);
    paramIdx++;
  }

  const whereClause = conditions.join(' AND ');
  const offset = (page - 1) * pageSize;

  // Count query
  const countSql = \`SELECT COUNT(DISTINCT bt.id) AS total FROM blood_types bt WHERE \${whereClause}\`;
  const countResult = await pool.query(countSql, params);
  const totalCount = parseInt(countResult.rows[0].total);

  // Data query with pagination
  const dataSql = \`
    SELECT bt.id, bt.code, bt.name, bt.rh_factor,
           bt.population_percent, bt.status,
           COUNT(DISTINCT d.id) AS driver_count,
           COUNT(DISTINCT c.id) AS customer_count
    FROM blood_types bt
    LEFT JOIN drivers d ON d.blood_type_id = bt.id
    LEFT JOIN customers c ON c.blood_type_id = bt.id
    WHERE \${whereClause}
    GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
             bt.population_percent, bt.status
    ORDER BY bt.\${sortBy} \${sortOrder}
    LIMIT $\${paramIdx++} OFFSET $\${paramIdx++}\`;

  const { rows } = await pool.query(dataSql, [...params, pageSize, offset]);
  return { items: rows, totalCount };
}

// Usage:
// const { items, totalCount } = await getBloodTypesFiltered(pool, {
//   rhFactor: 'Positive', status: 'Active', searchTerm: 'A',
//   page: 1, pageSize: 10, sortBy: 'code', sortOrder: 'ASC'
// });`,
  },
  {
    label: "List with Filter by Donation Compatibility",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Node.js - MySQL - Filter Blood Types by Donation Compatibility
// Find all blood types that a specific blood type can donate to
async function getCompatibleRecipients(pool, donorCode) {
  const sql = \`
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
    WHERE bt_donor.code = ?
      AND bt_recv.deleted_at IS NULL
    GROUP BY bt_recv.id, bt_recv.code, bt_recv.name,
             bt_recv.rh_factor, bt_recv.population_percent,
             bt_recv.status
    ORDER BY bt_recv.code ASC\`;

  const [rows] = await pool.execute(sql, [donorCode]);
  return rows;
}

// Usage:
// const recipients = await getCompatibleRecipients(pool, 'O-');
// // Returns: A+, A-, B+, B-, AB+, AB-, O+, O- (universal donor)`,
    postgresql: `// Node.js - PostgreSQL - Filter Blood Types by Donation Compatibility
// Find all blood types that a specific blood type can donate to
async function getCompatibleRecipients(pool, donorCode) {
  const sql = \`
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
    WHERE bt_donor.code = $1
      AND bt_recv.deleted_at IS NULL
    GROUP BY bt_recv.id, bt_recv.code, bt_recv.name,
             bt_recv.rh_factor, bt_recv.population_percent,
             bt_recv.status
    ORDER BY bt_recv.code ASC\`;

  const { rows } = await pool.query(sql, [donorCode]);
  return rows;
}

// Usage:
// const recipients = await getCompatibleRecipients(pool, 'O-');
// // Returns: A+, A-, B+, B-, AB+, AB-, O+, O- (universal donor)`,
  },
  {
    label: "List with Filter by Population Percentage Range",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Node.js - MySQL - Filter Blood Types by Population Percentage Range
async function getBloodTypesByPopulationRange(pool, minPercent, maxPercent) {
  const sql = \`
    SELECT bt.id, bt.code, bt.name, bt.rh_factor,
           bt.population_percent, bt.status,
           COUNT(DISTINCT d.id) AS driver_count,
           COUNT(DISTINCT c.id) AS customer_count
    FROM blood_types bt
    LEFT JOIN drivers d ON d.blood_type_id = bt.id
    LEFT JOIN customers c ON c.blood_type_id = bt.id
    WHERE bt.deleted_at IS NULL
      AND bt.population_percent BETWEEN ? AND ?
    GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
             bt.population_percent, bt.status
    ORDER BY bt.population_percent DESC\`;

  const [rows] = await pool.execute(sql, [minPercent, maxPercent]);
  return rows;
}

// Usage:
// const commonTypes = await getBloodTypesByPopulationRange(pool, 20.0, 40.0);
// const rareTypes = await getBloodTypesByPopulationRange(pool, 0.0, 5.0);`,
    postgresql: `// Node.js - PostgreSQL - Filter Blood Types by Population Percentage Range
async function getBloodTypesByPopulationRange(pool, minPercent, maxPercent) {
  const sql = \`
    SELECT bt.id, bt.code, bt.name, bt.rh_factor,
           bt.population_percent, bt.status,
           COUNT(DISTINCT d.id) AS driver_count,
           COUNT(DISTINCT c.id) AS customer_count
    FROM blood_types bt
    LEFT JOIN drivers d ON d.blood_type_id = bt.id
    LEFT JOIN customers c ON c.blood_type_id = bt.id
    WHERE bt.deleted_at IS NULL
      AND bt.population_percent BETWEEN $1 AND $2
    GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
             bt.population_percent, bt.status
    ORDER BY bt.population_percent DESC\`;

  const { rows } = await pool.query(sql, [minPercent, maxPercent]);
  return rows;
}

// Usage:
// const commonTypes = await getBloodTypesByPopulationRange(pool, 20.0, 40.0);
// const rareTypes = await getBloodTypesByPopulationRange(pool, 0.0, 5.0);`,
  },
  {
    label: "Get Blood Type by Code",
    tag: "SELECT",
    tagColor: "#1d4ed8",
    tagBg: "#eff6ff",
    category: "crud",
    mysql: `// Node.js - MySQL - Get Single Blood Type by Code
async function getBloodTypeByCode(pool, code) {
  const sql = \`
    SELECT bt.id, bt.code, bt.name, bt.rh_factor,
           bt.population_percent, bt.status,
           bt.created_at, bt.updated_at,
           COUNT(DISTINCT d.id) AS driver_count,
           COUNT(DISTINCT c.id) AS customer_count
    FROM blood_types bt
    LEFT JOIN drivers d ON d.blood_type_id = bt.id
    LEFT JOIN customers c ON c.blood_type_id = bt.id
    WHERE bt.code = ?
      AND bt.deleted_at IS NULL
    GROUP BY bt.id\`;

  const [rows] = await pool.execute(sql, [code]);
  return rows[0] || null;
}

// Usage:
// const bloodType = await getBloodTypeByCode(pool, 'A+');`,
    postgresql: `// Node.js - PostgreSQL - Get Single Blood Type by Code
async function getBloodTypeByCode(pool, code) {
  const sql = \`
    SELECT bt.id, bt.code, bt.name, bt.rh_factor,
           bt.population_percent, bt.status,
           bt.created_at, bt.updated_at,
           COUNT(DISTINCT d.id) AS driver_count,
           COUNT(DISTINCT c.id) AS customer_count
    FROM blood_types bt
    LEFT JOIN drivers d ON d.blood_type_id = bt.id
    LEFT JOIN customers c ON c.blood_type_id = bt.id
    WHERE bt.code = $1
      AND bt.deleted_at IS NULL
    GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
             bt.population_percent, bt.status,
             bt.created_at, bt.updated_at\`;

  const { rows } = await pool.query(sql, [code]);
  return rows[0] || null;
}

// Usage:
// const bloodType = await getBloodTypeByCode(pool, 'A+');`,
  },
  {
    label: "Insert New Blood Type",
    tag: "INSERT",
    tagColor: "#bb4d00",
    tagBg: "#fef3c6",
    category: "crud",
    mysql: `// Node.js - MySQL - Insert New Blood Type
async function insertBloodType(pool, { code, name, rhFactor, populationPercent, status = 'Active' }) {
  // Validate unique code
  const [existing] = await pool.execute(
    'SELECT COUNT(*) AS cnt FROM blood_types WHERE code = ? AND deleted_at IS NULL',
    [code]
  );
  if (existing[0].cnt > 0) {
    throw new Error(\`Blood type with code '\${code}' already exists.\`);
  }

  const sql = \`
    INSERT INTO blood_types
        (code, name, rh_factor, population_percent, status, created_at, updated_at)
    VALUES
        (?, ?, ?, ?, ?, NOW(), NOW())\`;

  const [result] = await pool.execute(sql, [code, name, rhFactor, populationPercent, status]);
  return result.insertId;
}

// Usage:
// const newId = await insertBloodType(pool, {
//   code: 'A+', name: 'A Positive', rhFactor: 'Positive',
//   populationPercent: 25.50, status: 'Active'
// });`,
    postgresql: `// Node.js - PostgreSQL - Insert New Blood Type
async function insertBloodType(pool, { code, name, rhFactor, populationPercent, status = 'Active' }) {
  // Validate unique code
  const checkResult = await pool.query(
    'SELECT COUNT(*) AS cnt FROM blood_types WHERE code = $1 AND deleted_at IS NULL',
    [code]
  );
  if (parseInt(checkResult.rows[0].cnt) > 0) {
    throw new Error(\`Blood type with code '\${code}' already exists.\`);
  }

  const sql = \`
    INSERT INTO blood_types
        (code, name, rh_factor, population_percent, status, created_at, updated_at)
    VALUES
        ($1, $2, $3, $4, $5, NOW(), NOW())
    RETURNING id\`;

  const { rows } = await pool.query(sql, [code, name, rhFactor, populationPercent, status]);
  return rows[0].id;
}

// Usage:
// const newId = await insertBloodType(pool, {
//   code: 'A+', name: 'A Positive', rhFactor: 'Positive',
//   populationPercent: 25.50, status: 'Active'
// });`,
  },
  {
    label: "Update Blood Type",
    tag: "UPDATE",
    tagColor: "#7c3aed",
    tagBg: "#f5f3ff",
    category: "crud",
    mysql: `// Node.js - MySQL - Update Blood Type
async function updateBloodType(pool, id, updates) {
  const setClauses = [];
  const params = [];

  if (updates.code !== undefined) { setClauses.push('code = ?'); params.push(updates.code); }
  if (updates.name !== undefined) { setClauses.push('name = ?'); params.push(updates.name); }
  if (updates.rhFactor !== undefined) { setClauses.push('rh_factor = ?'); params.push(updates.rhFactor); }
  if (updates.populationPercent !== undefined) { setClauses.push('population_percent = ?'); params.push(updates.populationPercent); }
  if (updates.status !== undefined) { setClauses.push('status = ?'); params.push(updates.status); }

  if (setClauses.length === 0) return false;
  setClauses.push('updated_at = NOW()');
  params.push(id);

  const sql = \`
    UPDATE blood_types
    SET \${setClauses.join(', ')}
    WHERE id = ? AND deleted_at IS NULL\`;

  const [result] = await pool.execute(sql, params);
  return result.affectedRows > 0;
}

// Usage:
// const updated = await updateBloodType(pool, 1, {
//   name: 'A Positive (Updated)', populationPercent: 26.00, status: 'Active'
// });`,
    postgresql: `// Node.js - PostgreSQL - Update Blood Type
async function updateBloodType(pool, id, updates) {
  const setClauses = [];
  const params = [id]; // $1 = id
  let paramIdx = 2;

  if (updates.code !== undefined) { setClauses.push(\`code = $\${paramIdx++}\`); params.push(updates.code); }
  if (updates.name !== undefined) { setClauses.push(\`name = $\${paramIdx++}\`); params.push(updates.name); }
  if (updates.rhFactor !== undefined) { setClauses.push(\`rh_factor = $\${paramIdx++}\`); params.push(updates.rhFactor); }
  if (updates.populationPercent !== undefined) { setClauses.push(\`population_percent = $\${paramIdx++}\`); params.push(updates.populationPercent); }
  if (updates.status !== undefined) { setClauses.push(\`status = $\${paramIdx++}\`); params.push(updates.status); }

  if (setClauses.length === 0) return false;
  setClauses.push('updated_at = NOW()');

  const sql = \`
    UPDATE blood_types
    SET \${setClauses.join(', ')}
    WHERE id = $1 AND deleted_at IS NULL
    RETURNING id\`;

  const { rows } = await pool.query(sql, params);
  return rows.length > 0;
}

// Usage:
// const updated = await updateBloodType(pool, 1, {
//   name: 'A Positive (Updated)', populationPercent: 26.00, status: 'Active'
// });`,
  },
  {
    label: "Delete Blood Type (Soft Delete)",
    tag: "DELETE",
    tagColor: "#e53935",
    tagBg: "#fef2f2",
    category: "crud",
    mysql: `// Node.js - MySQL - Soft Delete Blood Type
async function softDeleteBloodType(pool, id) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    // Check for linked drivers/customers
    const [checks] = await connection.execute(\`
      SELECT
        (SELECT COUNT(*) FROM drivers WHERE blood_type_id = ?) AS driver_count,
        (SELECT COUNT(*) FROM customers WHERE blood_type_id = ?) AS customer_count\`,
      [id, id]
    );

    const { driver_count, customer_count } = checks[0];
    if (driver_count > 0 || customer_count > 0) {
      throw new Error(\`Cannot delete: \${driver_count} drivers and \${customer_count} customers are linked.\`);
    }

    // Soft delete compatibility records
    await connection.execute(\`
      UPDATE blood_type_compatibility SET deleted_at = NOW()
      WHERE donor_blood_type_id = ? OR receiver_blood_type_id = ?\`,
      [id, id]
    );

    // Soft delete the blood type
    const [result] = await connection.execute(\`
      UPDATE blood_types SET deleted_at = NOW(), updated_at = NOW()
      WHERE id = ? AND deleted_at IS NULL\`,
      [id]
    );

    await connection.commit();
    return result.affectedRows > 0;
  } catch (err) {
    await connection.rollback();
    throw err;
  } finally {
    connection.release();
  }
}

// Usage:
// const deleted = await softDeleteBloodType(pool, 1);`,
    postgresql: `// Node.js - PostgreSQL - Soft Delete Blood Type
async function softDeleteBloodType(pool, id) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Check for linked drivers/customers
    const checks = await client.query(\`
      SELECT
        (SELECT COUNT(*) FROM drivers WHERE blood_type_id = $1) AS driver_count,
        (SELECT COUNT(*) FROM customers WHERE blood_type_id = $1) AS customer_count\`,
      [id]
    );

    const { driver_count, customer_count } = checks.rows[0];
    if (parseInt(driver_count) > 0 || parseInt(customer_count) > 0) {
      throw new Error(\`Cannot delete: \${driver_count} drivers and \${customer_count} customers are linked.\`);
    }

    // Soft delete compatibility records
    await client.query(\`
      UPDATE blood_type_compatibility SET deleted_at = NOW()
      WHERE donor_blood_type_id = $1 OR receiver_blood_type_id = $1\`,
      [id]
    );

    // Soft delete the blood type
    const result = await client.query(\`
      UPDATE blood_types SET deleted_at = NOW(), updated_at = NOW()
      WHERE id = $1 AND deleted_at IS NULL RETURNING id\`,
      [id]
    );

    await client.query('COMMIT');
    return result.rows.length > 0;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

// Usage:
// const deleted = await softDeleteBloodType(pool, 1);`,
  },
  {
    label: "Delete Blood Type (Hard Delete)",
    tag: "DELETE",
    tagColor: "#e53935",
    tagBg: "#fef2f2",
    category: "crud",
    mysql: `// Node.js - MySQL - Hard Delete Blood Type (Permanent)
async function hardDeleteBloodType(pool, id) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    // Delete compatibility records first (FK constraint)
    await connection.execute(
      'DELETE FROM blood_type_compatibility WHERE donor_blood_type_id = ? OR receiver_blood_type_id = ?',
      [id, id]
    );

    // Delete donation records
    await connection.execute(
      'DELETE FROM blood_type_donations WHERE blood_type_id = ? OR can_donate_to_id = ?',
      [id, id]
    );

    // Delete acceptance records
    await connection.execute(
      'DELETE FROM blood_type_acceptances WHERE blood_type_id = ? OR can_accept_from_id = ?',
      [id, id]
    );

    // Nullify driver references
    await connection.execute('UPDATE drivers SET blood_type_id = NULL WHERE blood_type_id = ?', [id]);

    // Nullify customer references
    await connection.execute('UPDATE customers SET blood_type_id = NULL WHERE blood_type_id = ?', [id]);

    // Delete the blood type
    const [result] = await connection.execute('DELETE FROM blood_types WHERE id = ?', [id]);

    await connection.commit();
    return result.affectedRows > 0;
  } catch (err) {
    await connection.rollback();
    throw err;
  } finally {
    connection.release();
  }
}

// Usage:
// const deleted = await hardDeleteBloodType(pool, 1);`,
    postgresql: `// Node.js - PostgreSQL - Hard Delete Blood Type (Permanent)
async function hardDeleteBloodType(pool, id) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Delete compatibility records first (FK constraint)
    await client.query(
      'DELETE FROM blood_type_compatibility WHERE donor_blood_type_id = $1 OR receiver_blood_type_id = $1',
      [id]
    );

    // Delete donation records
    await client.query(
      'DELETE FROM blood_type_donations WHERE blood_type_id = $1 OR can_donate_to_id = $1',
      [id]
    );

    // Delete acceptance records
    await client.query(
      'DELETE FROM blood_type_acceptances WHERE blood_type_id = $1 OR can_accept_from_id = $1',
      [id]
    );

    // Nullify driver references
    await client.query('UPDATE drivers SET blood_type_id = NULL WHERE blood_type_id = $1', [id]);

    // Nullify customer references
    await client.query('UPDATE customers SET blood_type_id = NULL WHERE blood_type_id = $1', [id]);

    // Delete the blood type
    const result = await client.query('DELETE FROM blood_types WHERE id = $1', [id]);

    await client.query('COMMIT');
    return result.rowCount > 0;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

// Usage:
// const deleted = await hardDeleteBloodType(pool, 1);`,
  },
];

export function BloodTypeNodejsQueries() {
  return <BloodTypeQueryPage lang={lang} queries={queries} />;
}
