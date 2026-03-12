import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Copy, Check, Code2, Database, ChevronDown } from "lucide-react";

type Lang = "csharp" | "laravel" | "nodejs" | "python" | "java" | "golang";
type Db = "mysql" | "postgresql";

interface QuerySet { label: string; mysql: string; postgresql: string; }

const langConfig: { key: Lang; label: string; icon: string; color: string; bg: string }[] = [
  { key: "csharp", label: "C#", icon: "C#", color: "#682876", bg: "#f3e8ff" },
  { key: "laravel", label: "Laravel", icon: "L", color: "#e74430", bg: "#fef2f2" },
  { key: "nodejs", label: "Node.js", icon: "N", color: "#3c873a", bg: "#f0fdf4" },
  { key: "python", label: "Python", icon: "Py", color: "#3776ab", bg: "#eff6ff" },
  { key: "java", label: "Java", icon: "J", color: "#f89820", bg: "#fffbeb" },
  { key: "golang", label: "Golang", icon: "Go", color: "#00add8", bg: "#ecfeff" },
];

const dbConfig: { key: Db; label: string; color: string; bg: string }[] = [
  { key: "mysql", label: "MySQL", color: "#00758f", bg: "#eff6ff" },
  { key: "postgresql", label: "PostgreSQL", color: "#336791", bg: "#eef2ff" },
];

function getQueries(): Record<Lang, QuerySet[]> {
  return {
    csharp: [
      {
        label: "Get All License Types",
        mysql: `// C# - MySQL (using MySqlConnector)
using MySqlConnector;

public async Task<List<LicenseType>> GetAllLicenseTypes()
{
    var types = new List<LicenseType>();
    await using var connection = new MySqlConnection(connectionString);
    await connection.OpenAsync();

    const string sql = @"
        SELECT lt.id, lt.code, lt.label, lt.purpose_for,
               lt.age_requirement, lt.description, lt.status,
               COUNT(DISTINCT dl.id) AS active_licenses
        FROM license_types lt
        LEFT JOIN driver_licenses dl ON dl.license_type_id = lt.id
            AND dl.status = 'VALID'
        WHERE lt.deleted_at IS NULL
        GROUP BY lt.id
        ORDER BY lt.code ASC;";

    await using var cmd = new MySqlCommand(sql, connection);
    await using var reader = await cmd.ExecuteReaderAsync();

    while (await reader.ReadAsync())
    {
        types.Add(new LicenseType
        {
            Id = reader.GetInt32("id"),
            Code = reader.GetString("code"),
            Label = reader.GetString("label"),
            PurposeFor = reader.GetString("purpose_for"),
            AgeRequirement = reader.GetString("age_requirement"),
            Status = reader.GetString("status"),
        });
    }
    return types;
}`,
        postgresql: `// C# - PostgreSQL (using Npgsql)
using Npgsql;

public async Task<List<LicenseType>> GetAllLicenseTypes()
{
    var types = new List<LicenseType>();
    await using var connection = new NpgsqlConnection(connectionString);
    await connection.OpenAsync();

    const string sql = @"
        SELECT lt.id, lt.code, lt.label, lt.purpose_for,
               lt.age_requirement, lt.description, lt.status,
               COUNT(DISTINCT dl.id) AS active_licenses
        FROM license_types lt
        LEFT JOIN driver_licenses dl ON dl.license_type_id = lt.id
            AND dl.status = 'VALID'
        WHERE lt.deleted_at IS NULL
        GROUP BY lt.id
        ORDER BY lt.code ASC;";

    await using var cmd = new NpgsqlCommand(sql, connection);
    await using var reader = await cmd.ExecuteReaderAsync();

    while (await reader.ReadAsync())
    {
        types.Add(new LicenseType
        {
            Id = reader.GetInt32(0),
            Code = reader.GetString(1),
            Label = reader.GetString(2),
        });
    }
    return types;
}`,
      },
      {
        label: "Get License Type by ID",
        mysql: `// C# - MySQL - Get by ID
const string sql = @"
    SELECT lt.*, COUNT(dl.id) AS total_issued
    FROM license_types lt
    LEFT JOIN driver_licenses dl ON dl.license_type_id = lt.id
    WHERE lt.id = @id AND lt.deleted_at IS NULL
    GROUP BY lt.id;";

cmd.Parameters.AddWithValue("@id", id);`,
        postgresql: `// C# - PostgreSQL - Get by ID
const string sql = @"
    SELECT lt.*, COUNT(dl.id) AS total_issued
    FROM license_types lt
    LEFT JOIN driver_licenses dl ON dl.license_type_id = lt.id
    WHERE lt.id = @id AND lt.deleted_at IS NULL
    GROUP BY lt.id;";

cmd.Parameters.AddWithValue("@id", id);`,
      },
      {
        label: "Create License Type",
        mysql: `// C# - MySQL - Insert
const string sql = @"
    INSERT INTO license_types (code, label, purpose_for, age_requirement, description, status)
    VALUES (@code, @label, @purposeFor, @ageReq, @desc, @status);
    SELECT LAST_INSERT_ID();";`,
        postgresql: `// C# - PostgreSQL - Insert
const string sql = @"
    INSERT INTO license_types (code, label, purpose_for, age_requirement, description, status)
    VALUES (@code, @label, @purposeFor, @ageReq, @desc, @status)
    RETURNING id;";`,
      },
      {
        label: "Update License Type",
        mysql: `// C# - MySQL - Update
const string sql = @"
    UPDATE license_types
    SET label = @label, purpose_for = @purposeFor,
        age_requirement = @ageReq, description = @desc,
        status = @status, updated_at = NOW()
    WHERE id = @id AND deleted_at IS NULL;";`,
        postgresql: `// C# - PostgreSQL - Update
const string sql = @"
    UPDATE license_types
    SET label = @label, purpose_for = @purposeFor,
        age_requirement = @ageReq, description = @desc,
        status = @status, updated_at = NOW()
    WHERE id = @id AND deleted_at IS NULL;";`,
      },
      {
        label: "Soft Delete License Type",
        mysql: `// C# - MySQL - Soft Delete
const string sql = @"
    UPDATE license_types
    SET deleted_at = NOW(), status = 'INACTIVE'
    WHERE id = @id AND deleted_at IS NULL;";`,
        postgresql: `// C# - PostgreSQL - Soft Delete
const string sql = @"
    UPDATE license_types
    SET deleted_at = NOW(), status = 'INACTIVE'
    WHERE id = @id AND deleted_at IS NULL;";`,
      },
      {
        label: "Filter by Status",
        mysql: `// C# - MySQL - Filter by Status
const string sql = @"
    SELECT * FROM license_types
    WHERE status = @status AND deleted_at IS NULL
    ORDER BY label ASC;";

cmd.Parameters.AddWithValue("@status", "ACTIVE");`,
        postgresql: `// C# - PostgreSQL - Filter by Status
const string sql = @"
    SELECT * FROM license_types
    WHERE status = @status AND deleted_at IS NULL
    ORDER BY label ASC;";

cmd.Parameters.AddWithValue("@status", "ACTIVE");`,
      },
    ],
    laravel: [
      {
        label: "Get All License Types",
        mysql: `// Laravel - MySQL - Get All
$licenseTypes = DB::table('license_types')
    ->leftJoin('driver_licenses', 'driver_licenses.license_type_id', '=', 'license_types.id')
    ->select('license_types.*', DB::raw('COUNT(driver_licenses.id) as active_licenses'))
    ->whereNull('license_types.deleted_at')
    ->groupBy('license_types.id')
    ->orderBy('code', 'asc')
    ->get();`,
        postgresql: `// Laravel - PostgreSQL - Get All
$licenseTypes = DB::table('license_types')
    ->leftJoin('driver_licenses', 'driver_licenses.license_type_id', '=', 'license_types.id')
    ->select('license_types.*', DB::raw('COUNT(driver_licenses.id) as active_licenses'))
    ->whereNull('license_types.deleted_at')
    ->groupBy('license_types.id')
    ->orderBy('code', 'asc')
    ->get();`,
      },
      {
        label: "Get License Type by ID",
        mysql: `// Laravel - Get by ID with Eloquent
$licenseType = LicenseType::with(['vehicleTypes', 'requirements'])
    ->withCount('driverLicenses')
    ->findOrFail($id);`,
        postgresql: `// Laravel - Get by ID with Eloquent (PostgreSQL)
$licenseType = LicenseType::with(['vehicleTypes', 'requirements'])
    ->withCount('driverLicenses')
    ->findOrFail($id);`,
      },
      {
        label: "Create License Type",
        mysql: `// Laravel - Create
$licenseType = LicenseType::create([
    'code' => $request->code,
    'label' => $request->label,
    'purpose_for' => $request->purpose_for,
    'age_requirement' => $request->age_requirement,
    'description' => $request->description,
    'status' => 'ACTIVE',
]);`,
        postgresql: `// Laravel - Create (PostgreSQL)
$licenseType = LicenseType::create([
    'code' => $request->code,
    'label' => $request->label,
    'purpose_for' => $request->purpose_for,
    'age_requirement' => $request->age_requirement,
    'description' => $request->description,
    'status' => 'ACTIVE',
]);`,
      },
    ],
    nodejs: [
      {
        label: "Get All License Types",
        mysql: `// Node.js - MySQL (mysql2)
const [rows] = await pool.execute(\`
  SELECT lt.*, COUNT(dl.id) AS active_licenses
  FROM license_types lt
  LEFT JOIN driver_licenses dl ON dl.license_type_id = lt.id
    AND dl.status = 'VALID'
  WHERE lt.deleted_at IS NULL
  GROUP BY lt.id
  ORDER BY lt.code ASC
\`);`,
        postgresql: `// Node.js - PostgreSQL (pg)
const { rows } = await pool.query(\`
  SELECT lt.*, COUNT(dl.id) AS active_licenses
  FROM license_types lt
  LEFT JOIN driver_licenses dl ON dl.license_type_id = lt.id
    AND dl.status = 'VALID'
  WHERE lt.deleted_at IS NULL
  GROUP BY lt.id
  ORDER BY lt.code ASC
\`);`,
      },
      {
        label: "Create License Type",
        mysql: `// Node.js - MySQL - Insert
const [result] = await pool.execute(
  'INSERT INTO license_types (code, label, purpose_for, age_requirement, description, status) VALUES (?, ?, ?, ?, ?, ?)',
  [code, label, purposeFor, ageReq, description, 'ACTIVE']
);`,
        postgresql: `// Node.js - PostgreSQL - Insert
const { rows } = await pool.query(
  'INSERT INTO license_types (code, label, purpose_for, age_requirement, description, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
  [code, label, purposeFor, ageReq, description, 'ACTIVE']
);`,
      },
    ],
    python: [
      {
        label: "Get All License Types",
        mysql: `# Python - MySQL (mysql-connector)
cursor.execute("""
    SELECT lt.*, COUNT(dl.id) AS active_licenses
    FROM license_types lt
    LEFT JOIN driver_licenses dl ON dl.license_type_id = lt.id
        AND dl.status = 'VALID'
    WHERE lt.deleted_at IS NULL
    GROUP BY lt.id
    ORDER BY lt.code ASC
""")
license_types = cursor.fetchall()`,
        postgresql: `# Python - PostgreSQL (psycopg2)
cursor.execute("""
    SELECT lt.*, COUNT(dl.id) AS active_licenses
    FROM license_types lt
    LEFT JOIN driver_licenses dl ON dl.license_type_id = lt.id
        AND dl.status = 'VALID'
    WHERE lt.deleted_at IS NULL
    GROUP BY lt.id
    ORDER BY lt.code ASC
""")
license_types = cursor.fetchall()`,
      },
      {
        label: "Create License Type",
        mysql: `# Python - MySQL - Insert
cursor.execute(
    "INSERT INTO license_types (code, label, purpose_for, age_requirement, description, status) VALUES (%s, %s, %s, %s, %s, %s)",
    (code, label, purpose_for, age_req, description, "ACTIVE")
)
conn.commit()`,
        postgresql: `# Python - PostgreSQL - Insert
cursor.execute(
    "INSERT INTO license_types (code, label, purpose_for, age_requirement, description, status) VALUES (%s, %s, %s, %s, %s, %s) RETURNING id",
    (code, label, purpose_for, age_req, description, "ACTIVE")
)
conn.commit()`,
      },
    ],
    java: [
      {
        label: "Get All License Types",
        mysql: `// Java - MySQL (JDBC)
String sql = "SELECT lt.*, COUNT(dl.id) AS active_licenses " +
    "FROM license_types lt " +
    "LEFT JOIN driver_licenses dl ON dl.license_type_id = lt.id AND dl.status = 'VALID' " +
    "WHERE lt.deleted_at IS NULL " +
    "GROUP BY lt.id ORDER BY lt.code ASC";

PreparedStatement stmt = connection.prepareStatement(sql);
ResultSet rs = stmt.executeQuery();`,
        postgresql: `// Java - PostgreSQL (JDBC)
String sql = "SELECT lt.*, COUNT(dl.id) AS active_licenses " +
    "FROM license_types lt " +
    "LEFT JOIN driver_licenses dl ON dl.license_type_id = lt.id AND dl.status = 'VALID' " +
    "WHERE lt.deleted_at IS NULL " +
    "GROUP BY lt.id ORDER BY lt.code ASC";

PreparedStatement stmt = connection.prepareStatement(sql);
ResultSet rs = stmt.executeQuery();`,
      },
    ],
    golang: [
      {
        label: "Get All License Types",
        mysql: `// Golang - MySQL (database/sql)
rows, err := db.Query(\`
    SELECT lt.id, lt.code, lt.label, lt.purpose_for,
           lt.age_requirement, lt.status
    FROM license_types lt
    WHERE lt.deleted_at IS NULL
    ORDER BY lt.code ASC\`)
if err != nil {
    return nil, err
}
defer rows.Close()`,
        postgresql: `// Golang - PostgreSQL (pgx)
rows, err := pool.Query(ctx, \`
    SELECT lt.id, lt.code, lt.label, lt.purpose_for,
           lt.age_requirement, lt.status
    FROM license_types lt
    WHERE lt.deleted_at IS NULL
    ORDER BY lt.code ASC\`)
if err != nil {
    return nil, err
}
defer rows.Close()`,
      },
    ],
  };
}

export function LicenseTypeQueryStatements() {
  const navigate = useNavigate();
  const [lang, setLang] = useState<Lang>("csharp");
  const [db, setDb] = useState<Db>("mysql");
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const queries = getQueries();
  const currentQueries = queries[lang];

  const handleCopy = (idx: number, text: string) => {
    try { navigator.clipboard.writeText(text); } catch {}
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-5 space-y-5 font-['Inter',sans-serif]">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={() => navigate("/dashboard/license-types")} className="w-9 h-9 rounded-xl border border-[#e5e7eb] flex items-center justify-center hover:bg-[#f5f5f5] transition-all cursor-pointer">
          <ArrowLeft className="w-4 h-4 text-[#717182]" />
        </button>
        <div>
          <h2 className="text-[20px] font-medium text-[#0a0a0a] tracking-[-0.45px] flex items-center gap-2">
            <Code2 className="w-5 h-5 text-[#e53935]" /> Query Statements
          </h2>
          <p className="text-[13px] text-[#717182] tracking-[-0.08px] mt-0.5">License type CRUD queries across 6 programming languages</p>
        </div>
      </div>

      {/* Language Tabs */}
      <div className="flex flex-wrap gap-2">
        {langConfig.map((l) => (
          <button key={l.key} onClick={() => { setLang(l.key); setExpandedIdx(0); }}
            className={`h-9 px-4 rounded-lg text-[13px] font-medium tracking-[-0.08px] flex items-center gap-2 transition-all cursor-pointer ${
              lang === l.key ? "text-white shadow-sm" : "bg-white border border-black/10 text-[#717182] hover:bg-[#f5f5f5]"
            }`}
            style={lang === l.key ? { backgroundColor: l.color } : {}}
          >
            <span className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold ${lang === l.key ? "bg-white/20 text-white" : ""}`}
              style={lang !== l.key ? { backgroundColor: l.bg, color: l.color } : {}}>{l.icon}</span>
            {l.label}
          </button>
        ))}
      </div>

      {/* DB Toggle */}
      <div className="flex items-center gap-2">
        <Database className="w-4 h-4 text-[#717182]" />
        <span className="text-[13px] text-[#717182] mr-1">Database:</span>
        {dbConfig.map((d) => (
          <button key={d.key} onClick={() => setDb(d.key)}
            className={`h-8 px-3 rounded-lg text-[12px] font-medium tracking-[-0.08px] transition-all cursor-pointer ${
              db === d.key ? "text-white" : "bg-white border border-black/10 text-[#717182] hover:bg-[#f5f5f5]"
            }`}
            style={db === d.key ? { backgroundColor: d.color } : {}}>{d.label}</button>
        ))}
      </div>

      {/* Query Accordions */}
      <div className="space-y-3">
        {currentQueries.map((q, i) => {
          const code = db === "mysql" ? q.mysql : q.postgresql;
          const isOpen = expandedIdx === i;
          return (
            <div key={`${lang}-${db}-${i}`} className="bg-white rounded-xl border border-black/10 overflow-hidden">
              <button onClick={() => setExpandedIdx(isOpen ? null : i)}
                className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-[#fafafa] transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-[#f5f5f5] flex items-center justify-center text-[11px] font-medium text-[#717182]">{i + 1}</span>
                  <span className="text-[14px] font-medium text-[#0a0a0a] tracking-[-0.15px]">{q.label}</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-[#717182] transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && (
                <div className="border-t border-black/10">
                  <div className="flex items-center justify-end px-4 py-2 bg-[#1e1e2e]">
                    <button onClick={() => handleCopy(i, code)}
                      className="flex items-center gap-1.5 text-[11px] text-white/60 hover:text-white/90 transition-colors cursor-pointer">
                      {copiedIdx === i ? <><Check className="w-3 h-3 text-[#4ade80]" /> Copied!</> : <><Copy className="w-3 h-3" /> Copy</>}
                    </button>
                  </div>
                  <pre className="bg-[#1e1e2e] text-[#d4d4d8] text-[12px] leading-[1.7] px-5 py-4 overflow-x-auto font-mono">
                    <code>{code}</code>
                  </pre>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
