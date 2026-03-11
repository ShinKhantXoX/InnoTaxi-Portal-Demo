import { useState } from "react";
import { Copy, Check, Code2, Database } from "lucide-react";

type Lang = "csharp" | "laravel" | "nodejs";
type Db = "mysql" | "postgresql";

interface QuerySet {
  label: string;
  mysql: string;
  postgresql: string;
}

const langConfig: { key: Lang; label: string; icon: string; color: string; bg: string }[] = [
  { key: "csharp", label: "C#", icon: "C#", color: "#682876", bg: "#f3e8ff" },
  { key: "laravel", label: "Laravel", icon: "L", color: "#e74430", bg: "#fef2f2" },
  { key: "nodejs", label: "Node.js", icon: "N", color: "#3c873a", bg: "#f0fdf4" },
];

const dbConfig: { key: Db; label: string; color: string; bg: string }[] = [
  { key: "mysql", label: "MySQL", color: "#00758f", bg: "#eff6ff" },
  { key: "postgresql", label: "PostgreSQL", color: "#336791", bg: "#eef2ff" },
];

function getQueries(code: string, name: string): Record<Lang, QuerySet[]> {
  return {
    csharp: [
      {
        label: "Get All Blood Types",
        mysql: `// C# - MySQL (using MySqlConnector)
using MySqlConnector;

public async Task<List<BloodType>> GetAllBloodTypes()
{
    var bloodTypes = new List<BloodType>();
    
    await using var connection = new MySqlConnection(connectionString);
    await connection.OpenAsync();
    
    const string sql = @"
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        GROUP BY bt.id
        ORDER BY bt.code ASC;";
    
    await using var cmd = new MySqlCommand(sql, connection);
    await using var reader = await cmd.ExecuteReaderAsync();
    
    while (await reader.ReadAsync())
    {
        bloodTypes.Add(new BloodType
        {
            Id = reader.GetInt32("id"),
            Code = reader.GetString("code"),
            Name = reader.GetString("name"),
            RhFactor = reader.GetString("rh_factor"),
            DriverCount = reader.GetInt32("driver_count"),
            CustomerCount = reader.GetInt32("customer_count")
        });
    }
    
    return bloodTypes;
}`,
        postgresql: `// C# - PostgreSQL (using Npgsql)
using Npgsql;

public async Task<List<BloodType>> GetAllBloodTypes()
{
    var bloodTypes = new List<BloodType>();
    
    await using var connection = new NpgsqlConnection(connectionString);
    await connection.OpenAsync();
    
    const string sql = @"
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        GROUP BY bt.id
        ORDER BY bt.code ASC;";
    
    await using var cmd = new NpgsqlCommand(sql, connection);
    await using var reader = await cmd.ExecuteReaderAsync();
    
    while (await reader.ReadAsync())
    {
        bloodTypes.Add(new BloodType
        {
            Id = reader.GetInt32(0),
            Code = reader.GetString(1),
            Name = reader.GetString(2),
            RhFactor = reader.GetString(3),
            DriverCount = reader.GetInt32(6),
            CustomerCount = reader.GetInt32(7)
        });
    }
    
    return bloodTypes;
}`,
      },
      {
        label: `Get Blood Type by Code (${code})`,
        mysql: `// C# - MySQL - Get Blood Type "${code}"
using MySqlConnector;

public async Task<BloodType?> GetBloodTypeByCode(string code)
{
    await using var connection = new MySqlConnection(connectionString);
    await connection.OpenAsync();
    
    const string sql = @"
        SELECT bt.*, 
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.code = @code
        GROUP BY bt.id;";
    
    await using var cmd = new MySqlCommand(sql, connection);
    cmd.Parameters.AddWithValue("@code", code);
    await using var reader = await cmd.ExecuteReaderAsync();
    
    if (await reader.ReadAsync())
    {
        return new BloodType
        {
            Id = reader.GetInt32("id"),
            Code = reader.GetString("code"),
            Name = reader.GetString("name"),
            RhFactor = reader.GetString("rh_factor"),
            PopulationPercent = reader.GetDecimal("population_percent"),
            Status = reader.GetString("status")
        };
    }
    return null;
}`,
        postgresql: `// C# - PostgreSQL - Get Blood Type "${code}"
using Npgsql;

public async Task<BloodType?> GetBloodTypeByCode(string code)
{
    await using var connection = new NpgsqlConnection(connectionString);
    await connection.OpenAsync();
    
    const string sql = @"
        SELECT bt.*, 
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.code = $1
        GROUP BY bt.id;";
    
    await using var cmd = new NpgsqlCommand(sql, connection);
    cmd.Parameters.AddWithValue(code);
    await using var reader = await cmd.ExecuteReaderAsync();
    
    if (await reader.ReadAsync())
    {
        return new BloodType
        {
            Id = reader.GetInt32(0),
            Code = reader.GetString(1),
            Name = reader.GetString(2),
            RhFactor = reader.GetString(3),
            PopulationPercent = reader.GetDecimal(4),
            Status = reader.GetString(5)
        };
    }
    return null;
}`,
      },
      {
        label: "Get Donation Compatibility",
        mysql: `// C# - MySQL - Donation Compatibility
public async Task<List<string>> GetDonationCompatibility(int bloodTypeId)
{
    var compatible = new List<string>();
    
    await using var connection = new MySqlConnection(connectionString);
    await connection.OpenAsync();
    
    const string sql = @"
        SELECT bt_recv.code AS receiver_code
        FROM blood_type_compatibility bc
        INNER JOIN blood_types bt_recv ON bt_recv.id = bc.receiver_blood_type_id
        WHERE bc.donor_blood_type_id = @bloodTypeId
          AND bc.compatibility_type = 'donation'
        ORDER BY bt_recv.code;";
    
    await using var cmd = new MySqlCommand(sql, connection);
    cmd.Parameters.AddWithValue("@bloodTypeId", bloodTypeId);
    await using var reader = await cmd.ExecuteReaderAsync();
    
    while (await reader.ReadAsync())
        compatible.Add(reader.GetString("receiver_code"));
    
    return compatible;
}`,
        postgresql: `// C# - PostgreSQL - Donation Compatibility
public async Task<List<string>> GetDonationCompatibility(int bloodTypeId)
{
    var compatible = new List<string>();
    
    await using var connection = new NpgsqlConnection(connectionString);
    await connection.OpenAsync();
    
    const string sql = @"
        SELECT bt_recv.code AS receiver_code
        FROM blood_type_compatibility bc
        INNER JOIN blood_types bt_recv ON bt_recv.id = bc.receiver_blood_type_id
        WHERE bc.donor_blood_type_id = $1
          AND bc.compatibility_type = 'donation'
        ORDER BY bt_recv.code;";
    
    await using var cmd = new NpgsqlCommand(sql, connection);
    cmd.Parameters.AddWithValue(bloodTypeId);
    await using var reader = await cmd.ExecuteReaderAsync();
    
    while (await reader.ReadAsync())
        compatible.Add(reader.GetString(0));
    
    return compatible;
}`,
      },
      {
        label: "Insert New Blood Type",
        mysql: `// C# - MySQL - Insert Blood Type
public async Task<int> InsertBloodType(BloodType bt)
{
    await using var connection = new MySqlConnection(connectionString);
    await connection.OpenAsync();
    
    const string sql = @"
        INSERT INTO blood_types (code, name, rh_factor, population_percent, status)
        VALUES (@code, @name, @rhFactor, @populationPercent, @status);
        SELECT LAST_INSERT_ID();";
    
    await using var cmd = new MySqlCommand(sql, connection);
    cmd.Parameters.AddWithValue("@code", bt.Code);
    cmd.Parameters.AddWithValue("@name", bt.Name);
    cmd.Parameters.AddWithValue("@rhFactor", bt.RhFactor);
    cmd.Parameters.AddWithValue("@populationPercent", bt.PopulationPercent);
    cmd.Parameters.AddWithValue("@status", bt.Status);
    
    var result = await cmd.ExecuteScalarAsync();
    return Convert.ToInt32(result);
}`,
        postgresql: `// C# - PostgreSQL - Insert Blood Type
public async Task<int> InsertBloodType(BloodType bt)
{
    await using var connection = new NpgsqlConnection(connectionString);
    await connection.OpenAsync();
    
    const string sql = @"
        INSERT INTO blood_types (code, name, rh_factor, population_percent, status)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id;";
    
    await using var cmd = new NpgsqlCommand(sql, connection);
    cmd.Parameters.AddWithValue(bt.Code);
    cmd.Parameters.AddWithValue(bt.Name);
    cmd.Parameters.AddWithValue(bt.RhFactor);
    cmd.Parameters.AddWithValue(bt.PopulationPercent);
    cmd.Parameters.AddWithValue(bt.Status);
    
    var result = await cmd.ExecuteScalarAsync();
    return Convert.ToInt32(result);
}`,
      },
      {
        label: "Update Blood Type",
        mysql: `// C# - MySQL - Update Blood Type
public async Task<bool> UpdateBloodType(int id, BloodType bt)
{
    await using var connection = new MySqlConnection(connectionString);
    await connection.OpenAsync();
    
    const string sql = @"
        UPDATE blood_types
        SET code = @code,
            name = @name,
            rh_factor = @rhFactor,
            population_percent = @populationPercent,
            status = @status,
            updated_at = NOW()
        WHERE id = @id;";
    
    await using var cmd = new MySqlCommand(sql, connection);
    cmd.Parameters.AddWithValue("@id", id);
    cmd.Parameters.AddWithValue("@code", bt.Code);
    cmd.Parameters.AddWithValue("@name", bt.Name);
    cmd.Parameters.AddWithValue("@rhFactor", bt.RhFactor);
    cmd.Parameters.AddWithValue("@populationPercent", bt.PopulationPercent);
    cmd.Parameters.AddWithValue("@status", bt.Status);
    
    return await cmd.ExecuteNonQueryAsync() > 0;
}`,
        postgresql: `// C# - PostgreSQL - Update Blood Type
public async Task<bool> UpdateBloodType(int id, BloodType bt)
{
    await using var connection = new NpgsqlConnection(connectionString);
    await connection.OpenAsync();
    
    const string sql = @"
        UPDATE blood_types
        SET code = $2,
            name = $3,
            rh_factor = $4,
            population_percent = $5,
            status = $6,
            updated_at = NOW()
        WHERE id = $1;";
    
    await using var cmd = new NpgsqlCommand(sql, connection);
    cmd.Parameters.AddWithValue(id);
    cmd.Parameters.AddWithValue(bt.Code);
    cmd.Parameters.AddWithValue(bt.Name);
    cmd.Parameters.AddWithValue(bt.RhFactor);
    cmd.Parameters.AddWithValue(bt.PopulationPercent);
    cmd.Parameters.AddWithValue(bt.Status);
    
    return await cmd.ExecuteNonQueryAsync() > 0;
}`,
      },
      {
        label: "Delete Blood Type",
        mysql: `// C# - MySQL - Delete Blood Type
public async Task<bool> DeleteBloodType(int id)
{
    await using var connection = new MySqlConnection(connectionString);
    await connection.OpenAsync();
    
    // First delete compatibility records
    const string deletCompat = @"
        DELETE FROM blood_type_compatibility
        WHERE donor_blood_type_id = @id 
           OR receiver_blood_type_id = @id;";
    
    await using var cmd1 = new MySqlCommand(deletCompat, connection);
    cmd1.Parameters.AddWithValue("@id", id);
    await cmd1.ExecuteNonQueryAsync();
    
    // Then delete the blood type
    const string sql = "DELETE FROM blood_types WHERE id = @id;";
    await using var cmd2 = new MySqlCommand(sql, connection);
    cmd2.Parameters.AddWithValue("@id", id);
    
    return await cmd2.ExecuteNonQueryAsync() > 0;
}`,
        postgresql: `// C# - PostgreSQL - Delete Blood Type
public async Task<bool> DeleteBloodType(int id)
{
    await using var connection = new NpgsqlConnection(connectionString);
    await connection.OpenAsync();
    
    // First delete compatibility records
    const string deleteCompat = @"
        DELETE FROM blood_type_compatibility
        WHERE donor_blood_type_id = $1 
           OR receiver_blood_type_id = $1;";
    
    await using var cmd1 = new NpgsqlCommand(deleteCompat, connection);
    cmd1.Parameters.AddWithValue(id);
    await cmd1.ExecuteNonQueryAsync();
    
    // Then delete the blood type
    const string sql = "DELETE FROM blood_types WHERE id = $1;";
    await using var cmd2 = new NpgsqlCommand(sql, connection);
    cmd2.Parameters.AddWithValue(id);
    
    return await cmd2.ExecuteNonQueryAsync() > 0;
}`,
      },
    ],
    laravel: [
      {
        label: "Get All Blood Types",
        mysql: `// Laravel - MySQL - Get All Blood Types
// app/Models/BloodType.php
class BloodType extends Model
{
    protected $fillable = [
        'code', 'name', 'rh_factor', 
        'population_percent', 'status'
    ];

    public function drivers()
    {
        return $this->hasMany(Driver::class);
    }

    public function customers()
    {
        return $this->hasMany(Customer::class);
    }

    public function donationCompatibility()
    {
        return $this->belongsToMany(
            BloodType::class,
            'blood_type_compatibility',
            'donor_blood_type_id',
            'receiver_blood_type_id'
        )->wherePivot('compatibility_type', 'donation');
    }
}

// app/Http/Controllers/BloodTypeController.php
public function index()
{
    $bloodTypes = BloodType::withCount(['drivers', 'customers'])
        ->orderBy('code')
        ->get();

    return response()->json($bloodTypes);
}`,
        postgresql: `// Laravel - PostgreSQL - Get All Blood Types
// config/database.php - ensure 'default' => 'pgsql'
// .env: DB_CONNECTION=pgsql

// app/Models/BloodType.php  
class BloodType extends Model
{
    protected $fillable = [
        'code', 'name', 'rh_factor',
        'population_percent', 'status'
    ];

    public function drivers()
    {
        return $this->hasMany(Driver::class);
    }

    public function customers()
    {
        return $this->hasMany(Customer::class);
    }

    public function donationCompatibility()
    {
        return $this->belongsToMany(
            BloodType::class,
            'blood_type_compatibility',
            'donor_blood_type_id',
            'receiver_blood_type_id'
        )->wherePivot('compatibility_type', 'donation');
    }
}

// app/Http/Controllers/BloodTypeController.php
public function index()
{
    $bloodTypes = BloodType::withCount(['drivers', 'customers'])
        ->orderBy('code')
        ->get();

    return response()->json($bloodTypes);
}`,
      },
      {
        label: `Get Blood Type by Code (${code})`,
        mysql: `// Laravel - MySQL - Get Blood Type "${code}"
public function show(string $code)
{
    $bloodType = BloodType::where('code', $code)
        ->withCount(['drivers', 'customers'])
        ->with(['donationCompatibility:id,code,name'])
        ->firstOrFail();

    return response()->json($bloodType);
}

// Using Query Builder:
$bloodType = DB::table('blood_types')
    ->select('blood_types.*',
        DB::raw('COUNT(DISTINCT drivers.id) as driver_count'),
        DB::raw('COUNT(DISTINCT customers.id) as customer_count'))
    ->leftJoin('drivers', 'drivers.blood_type_id', '=', 'blood_types.id')
    ->leftJoin('customers', 'customers.blood_type_id', '=', 'blood_types.id')
    ->where('blood_types.code', '${code}')
    ->groupBy('blood_types.id')
    ->first();`,
        postgresql: `// Laravel - PostgreSQL - Get Blood Type "${code}"
public function show(string $code)
{
    $bloodType = BloodType::where('code', $code)
        ->withCount(['drivers', 'customers'])
        ->with(['donationCompatibility:id,code,name'])
        ->firstOrFail();

    return response()->json($bloodType);
}

// Using Query Builder:
$bloodType = DB::table('blood_types')
    ->select('blood_types.*',
        DB::raw('COUNT(DISTINCT drivers.id) as driver_count'),
        DB::raw('COUNT(DISTINCT customers.id) as customer_count'))
    ->leftJoin('drivers', 'drivers.blood_type_id', '=', 'blood_types.id')
    ->leftJoin('customers', 'customers.blood_type_id', '=', 'blood_types.id')
    ->where('blood_types.code', '${code}')
    ->groupBy('blood_types.id')
    ->first();`,
      },
      {
        label: "Get Donation Compatibility",
        mysql: `// Laravel - MySQL - Donation Compatibility
public function getDonationCompatibility(BloodType $bloodType)
{
    $compatible = $bloodType->donationCompatibility()
        ->select('blood_types.id', 'blood_types.code', 'blood_types.name')
        ->get();

    return response()->json($compatible);
}

// Raw Query approach:
$compatible = DB::select("
    SELECT bt.code, bt.name
    FROM blood_type_compatibility bc
    INNER JOIN blood_types bt ON bt.id = bc.receiver_blood_type_id
    WHERE bc.donor_blood_type_id = ?
      AND bc.compatibility_type = 'donation'
    ORDER BY bt.code
", [$bloodType->id]);`,
        postgresql: `// Laravel - PostgreSQL - Donation Compatibility
public function getDonationCompatibility(BloodType $bloodType)
{
    $compatible = $bloodType->donationCompatibility()
        ->select('blood_types.id', 'blood_types.code', 'blood_types.name')
        ->get();

    return response()->json($compatible);
}

// Raw Query approach:
$compatible = DB::select("
    SELECT bt.code, bt.name
    FROM blood_type_compatibility bc
    INNER JOIN blood_types bt ON bt.id = bc.receiver_blood_type_id
    WHERE bc.donor_blood_type_id = $1
      AND bc.compatibility_type = 'donation'
    ORDER BY bt.code
", [$bloodType->id]);`,
      },
      {
        label: "Insert New Blood Type",
        mysql: `// Laravel - MySQL - Insert Blood Type
public function store(Request $request)
{
    $validated = $request->validate([
        'code'               => 'required|string|max:5|unique:blood_types',
        'name'               => 'required|string|max:50',
        'rh_factor'          => 'required|in:Positive,Negative',
        'population_percent' => 'required|numeric|min:0|max:100',
        'status'             => 'required|in:Active,Inactive',
    ]);

    $bloodType = BloodType::create($validated);

    return response()->json($bloodType, 201);
}

// Using Query Builder:
$id = DB::table('blood_types')->insertGetId([
    'code'               => $request->code,
    'name'               => $request->name,
    'rh_factor'          => $request->rh_factor,
    'population_percent' => $request->population_percent,
    'status'             => $request->status,
    'created_at'         => now(),
    'updated_at'         => now(),
]);`,
        postgresql: `// Laravel - PostgreSQL - Insert Blood Type
public function store(Request $request)
{
    $validated = $request->validate([
        'code'               => 'required|string|max:5|unique:blood_types',
        'name'               => 'required|string|max:50',
        'rh_factor'          => 'required|in:Positive,Negative',
        'population_percent' => 'required|numeric|min:0|max:100',
        'status'             => 'required|in:Active,Inactive',
    ]);

    $bloodType = BloodType::create($validated);

    return response()->json($bloodType, 201);
}

// Using Query Builder:
$id = DB::table('blood_types')->insertGetId([
    'code'               => $request->code,
    'name'               => $request->name,
    'rh_factor'          => $request->rh_factor,
    'population_percent' => $request->population_percent,
    'status'             => $request->status,
    'created_at'         => now(),
    'updated_at'         => now(),
]);`,
      },
      {
        label: "Update Blood Type",
        mysql: `// Laravel - MySQL - Update Blood Type
public function update(Request $request, BloodType $bloodType)
{
    $validated = $request->validate([
        'code'               => 'sometimes|string|max:5|unique:blood_types,code,' . $bloodType->id,
        'name'               => 'sometimes|string|max:50',
        'rh_factor'          => 'sometimes|in:Positive,Negative',
        'population_percent' => 'sometimes|numeric|min:0|max:100',
        'status'             => 'sometimes|in:Active,Inactive',
    ]);

    $bloodType->update($validated);

    return response()->json($bloodType);
}`,
        postgresql: `// Laravel - PostgreSQL - Update Blood Type
public function update(Request $request, BloodType $bloodType)
{
    $validated = $request->validate([
        'code'               => 'sometimes|string|max:5|unique:blood_types,code,' . $bloodType->id,
        'name'               => 'sometimes|string|max:50',
        'rh_factor'          => 'sometimes|in:Positive,Negative',
        'population_percent' => 'sometimes|numeric|min:0|max:100',
        'status'             => 'sometimes|in:Active,Inactive',
    ]);

    $bloodType->update($validated);

    return response()->json($bloodType);
}`,
      },
      {
        label: "Delete Blood Type",
        mysql: `// Laravel - MySQL - Delete Blood Type
public function destroy(BloodType $bloodType)
{
    // Delete compatibility records first
    DB::table('blood_type_compatibility')
        ->where('donor_blood_type_id', $bloodType->id)
        ->orWhere('receiver_blood_type_id', $bloodType->id)
        ->delete();
    
    $bloodType->delete();

    return response()->json(['message' => 'Blood type deleted'], 200);
}

// With soft deletes (recommended):
// Add SoftDeletes trait to model
use Illuminate\\Database\\Eloquent\\SoftDeletes;

class BloodType extends Model
{
    use SoftDeletes;
}`,
        postgresql: `// Laravel - PostgreSQL - Delete Blood Type
public function destroy(BloodType $bloodType)
{
    // Delete compatibility records first
    DB::table('blood_type_compatibility')
        ->where('donor_blood_type_id', $bloodType->id)
        ->orWhere('receiver_blood_type_id', $bloodType->id)
        ->delete();
    
    $bloodType->delete();

    return response()->json(['message' => 'Blood type deleted'], 200);
}

// With soft deletes (recommended):
// Add SoftDeletes trait to model
use Illuminate\\Database\\Eloquent\\SoftDeletes;

class BloodType extends Model
{
    use SoftDeletes;
}`,
      },
    ],
    nodejs: [
      {
        label: "Get All Blood Types",
        mysql: `// Node.js - MySQL (using mysql2/promise)
import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

export async function getAllBloodTypes() {
  const sql = \`
    SELECT bt.id, bt.code, bt.name, bt.rh_factor,
           bt.population_percent, bt.status,
           COUNT(DISTINCT d.id) AS driver_count,
           COUNT(DISTINCT c.id) AS customer_count
    FROM blood_types bt
    LEFT JOIN drivers d ON d.blood_type_id = bt.id
    LEFT JOIN customers c ON c.blood_type_id = bt.id
    GROUP BY bt.id
    ORDER BY bt.code ASC\`;

  const [rows] = await pool.execute(sql);
  return rows;
}`,
        postgresql: `// Node.js - PostgreSQL (using pg)
import pg from 'pg';
const { Pool } = pg;

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: 5432,
});

export async function getAllBloodTypes() {
  const sql = \`
    SELECT bt.id, bt.code, bt.name, bt.rh_factor,
           bt.population_percent, bt.status,
           COUNT(DISTINCT d.id) AS driver_count,
           COUNT(DISTINCT c.id) AS customer_count
    FROM blood_types bt
    LEFT JOIN drivers d ON d.blood_type_id = bt.id
    LEFT JOIN customers c ON c.blood_type_id = bt.id
    GROUP BY bt.id
    ORDER BY bt.code ASC\`;

  const { rows } = await pool.query(sql);
  return rows;
}`,
      },
      {
        label: `Get Blood Type by Code (${code})`,
        mysql: `// Node.js - MySQL - Get Blood Type "${code}"
export async function getBloodTypeByCode(code) {
  const sql = \`
    SELECT bt.*,
           COUNT(DISTINCT d.id) AS driver_count,
           COUNT(DISTINCT c.id) AS customer_count
    FROM blood_types bt
    LEFT JOIN drivers d ON d.blood_type_id = bt.id
    LEFT JOIN customers c ON c.blood_type_id = bt.id
    WHERE bt.code = ?
    GROUP BY bt.id\`;

  const [rows] = await pool.execute(sql, [code]);
  return rows[0] || null;
}

// Usage:
const bloodType = await getBloodTypeByCode('${code}');
console.log(bloodType);`,
        postgresql: `// Node.js - PostgreSQL - Get Blood Type "${code}"
export async function getBloodTypeByCode(code) {
  const sql = \`
    SELECT bt.*,
           COUNT(DISTINCT d.id) AS driver_count,
           COUNT(DISTINCT c.id) AS customer_count
    FROM blood_types bt
    LEFT JOIN drivers d ON d.blood_type_id = bt.id
    LEFT JOIN customers c ON c.blood_type_id = bt.id
    WHERE bt.code = $1
    GROUP BY bt.id\`;

  const { rows } = await pool.query(sql, [code]);
  return rows[0] || null;
}

// Usage:
const bloodType = await getBloodTypeByCode('${code}');
console.log(bloodType);`,
      },
      {
        label: "Get Donation Compatibility",
        mysql: `// Node.js - MySQL - Donation Compatibility
export async function getDonationCompatibility(bloodTypeId) {
  const sql = \`
    SELECT bt.code, bt.name
    FROM blood_type_compatibility bc
    INNER JOIN blood_types bt ON bt.id = bc.receiver_blood_type_id
    WHERE bc.donor_blood_type_id = ?
      AND bc.compatibility_type = 'donation'
    ORDER BY bt.code\`;

  const [rows] = await pool.execute(sql, [bloodTypeId]);
  return rows;
}`,
        postgresql: `// Node.js - PostgreSQL - Donation Compatibility
export async function getDonationCompatibility(bloodTypeId) {
  const sql = \`
    SELECT bt.code, bt.name
    FROM blood_type_compatibility bc
    INNER JOIN blood_types bt ON bt.id = bc.receiver_blood_type_id
    WHERE bc.donor_blood_type_id = $1
      AND bc.compatibility_type = 'donation'
    ORDER BY bt.code\`;

  const { rows } = await pool.query(sql, [bloodTypeId]);
  return rows;
}`,
      },
      {
        label: "Insert New Blood Type",
        mysql: `// Node.js - MySQL - Insert Blood Type
export async function insertBloodType(data) {
  const sql = \`
    INSERT INTO blood_types (code, name, rh_factor, population_percent, status)
    VALUES (?, ?, ?, ?, ?)\`;

  const [result] = await pool.execute(sql, [
    data.code,
    data.name,
    data.rh_factor,
    data.population_percent,
    data.status,
  ]);

  return { id: result.insertId, ...data };
}

// Usage:
const newType = await insertBloodType({
  code: '${code}',
  name: '${name}',
  rh_factor: 'Positive',
  population_percent: 25.5,
  status: 'Active',
});`,
        postgresql: `// Node.js - PostgreSQL - Insert Blood Type
export async function insertBloodType(data) {
  const sql = \`
    INSERT INTO blood_types (code, name, rh_factor, population_percent, status)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *\`;

  const { rows } = await pool.query(sql, [
    data.code,
    data.name,
    data.rh_factor,
    data.population_percent,
    data.status,
  ]);

  return rows[0];
}

// Usage:
const newType = await insertBloodType({
  code: '${code}',
  name: '${name}',
  rh_factor: 'Positive',
  population_percent: 25.5,
  status: 'Active',
});`,
      },
      {
        label: "Update Blood Type",
        mysql: `// Node.js - MySQL - Update Blood Type
export async function updateBloodType(id, data) {
  const sql = \`
    UPDATE blood_types
    SET code = ?,
        name = ?,
        rh_factor = ?,
        population_percent = ?,
        status = ?,
        updated_at = NOW()
    WHERE id = ?\`;

  const [result] = await pool.execute(sql, [
    data.code,
    data.name,
    data.rh_factor,
    data.population_percent,
    data.status,
    id,
  ]);

  return result.affectedRows > 0;
}`,
        postgresql: `// Node.js - PostgreSQL - Update Blood Type
export async function updateBloodType(id, data) {
  const sql = \`
    UPDATE blood_types
    SET code = $1,
        name = $2,
        rh_factor = $3,
        population_percent = $4,
        status = $5,
        updated_at = NOW()
    WHERE id = $6
    RETURNING *\`;

  const { rows } = await pool.query(sql, [
    data.code,
    data.name,
    data.rh_factor,
    data.population_percent,
    data.status,
    id,
  ]);

  return rows[0] || null;
}`,
      },
      {
        label: "Delete Blood Type",
        mysql: `// Node.js - MySQL - Delete Blood Type
export async function deleteBloodType(id) {
  const conn = await pool.getConnection();
  
  try {
    await conn.beginTransaction();
    
    // Delete compatibility records
    await conn.execute(
      \`DELETE FROM blood_type_compatibility
       WHERE donor_blood_type_id = ? OR receiver_blood_type_id = ?\`,
      [id, id]
    );
    
    // Delete blood type
    const [result] = await conn.execute(
      'DELETE FROM blood_types WHERE id = ?',
      [id]
    );
    
    await conn.commit();
    return result.affectedRows > 0;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}`,
        postgresql: `// Node.js - PostgreSQL - Delete Blood Type
export async function deleteBloodType(id) {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    // Delete compatibility records
    await client.query(
      \`DELETE FROM blood_type_compatibility
       WHERE donor_blood_type_id = $1 OR receiver_blood_type_id = $1\`,
      [id]
    );
    
    // Delete blood type
    const { rowCount } = await client.query(
      'DELETE FROM blood_types WHERE id = $1',
      [id]
    );
    
    await client.query('COMMIT');
    return rowCount > 0;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}`,
      },
    ],
  };
}

interface Props {
  bloodCode: string;
  bloodName: string;
}

export function BloodTypeQueryStatements({ bloodCode, bloodName }: Props) {
  const [activeLang, setActiveLang] = useState<Lang>("csharp");
  const [activeDb, setActiveDb] = useState<Db>("mysql");
  const [expandedQuery, setExpandedQuery] = useState<number>(0);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const queries = getQueries(bloodCode, bloodName);
  const currentQueries = queries[activeLang];

  const handleCopyCode = (idx: number, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-black/[0.06] overflow-hidden">
      {/* Header */}
      <div className="px-6 pt-5 pb-4 border-b border-[#f0f0f0]">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-[#f5f3ff] flex items-center justify-center">
            <Code2 className="w-4 h-4 text-[#7c3aed]" />
          </div>
          <div>
            <p className="text-[15px] font-medium text-[#0a0a0a] tracking-[-0.31px]">Query Statements</p>
            <p className="text-[12px] text-[#717182] tracking-[-0.08px]">CRUD operations for {bloodCode} — {bloodName}</p>
          </div>
        </div>

        {/* Language Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {langConfig.map((lang) => (
            <button
              key={lang.key}
              onClick={() => { setActiveLang(lang.key); setExpandedQuery(0); }}
              className={`inline-flex items-center gap-2 h-9 px-4 rounded-xl text-[13px] font-medium transition-all cursor-pointer border ${
                activeLang === lang.key
                  ? "border-current shadow-sm"
                  : "border-transparent bg-[#f5f5f5] text-[#717182] hover:bg-[#ebebeb]"
              }`}
              style={activeLang === lang.key ? { color: lang.color, backgroundColor: lang.bg, borderColor: lang.color + "30" } : {}}
            >
              <span className={`w-5 h-5 rounded text-[10px] font-bold flex items-center justify-center text-white`}
                style={{ backgroundColor: lang.color }}>
                {lang.icon.charAt(0)}
              </span>
              {lang.label}
            </button>
          ))}

          <div className="w-px h-6 bg-[#e5e5e5] mx-1 hidden sm:block" />

          {/* Database Toggle */}
          <div className="flex items-center bg-[#f5f5f5] rounded-xl p-0.5">
            {dbConfig.map((db) => (
              <button
                key={db.key}
                onClick={() => setActiveDb(db.key)}
                className={`inline-flex items-center gap-1.5 h-8 px-3.5 rounded-[10px] text-[12px] font-medium transition-all cursor-pointer ${
                  activeDb === db.key
                    ? "bg-white text-[#0a0a0a] shadow-sm"
                    : "text-[#717182] hover:text-[#0a0a0a]"
                }`}
              >
                <Database className="w-3.5 h-3.5" />
                {db.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Query List */}
      <div className="divide-y divide-[#f5f5f5]">
        {currentQueries.map((query, idx) => {
          const code = activeDb === "mysql" ? query.mysql : query.postgresql;
          const isExpanded = expandedQuery === idx;

          return (
            <div key={`${activeLang}-${idx}`}>
              {/* Query Header */}
              <button
                onClick={() => setExpandedQuery(isExpanded ? -1 : idx)}
                className="w-full flex items-center justify-between px-6 py-3.5 hover:bg-[#fafafa] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-md text-[10px] font-bold flex items-center justify-center ${
                    isExpanded ? "bg-[#7c3aed] text-white" : "bg-[#f5f5f5] text-[#717182]"
                  }`}>
                    {idx + 1}
                  </span>
                  <span className={`text-[13px] tracking-[-0.08px] ${isExpanded ? "text-[#0a0a0a] font-medium" : "text-[#717182]"}`}>
                    {query.label}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-medium uppercase tracking-[0.5px] px-2 py-0.5 rounded ${
                    idx <= 1 ? "bg-[#eff6ff] text-[#1d4ed8]" : idx <= 2 ? "bg-[#f0fdf4] text-[#15803d]" : idx <= 3 ? "bg-[#fef3c6] text-[#bb4d00]" : idx === 4 ? "bg-[#f5f3ff] text-[#7c3aed]" : "bg-[#fef2f2] text-[#e53935]"
                  }`}>
                    {idx === 0 ? "SELECT" : idx === 1 ? "SELECT" : idx === 2 ? "SELECT" : idx === 3 ? "INSERT" : idx === 4 ? "UPDATE" : "DELETE"}
                  </span>
                  <svg
                    className={`w-4 h-4 text-[#717182] transition-transform ${isExpanded ? "rotate-180" : ""}`}
                    viewBox="0 0 16 16" fill="none"
                  >
                    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </button>

              {/* Code Block */}
              {isExpanded && (
                <div className="px-6 pb-5">
                  <div className="relative rounded-xl border border-[#e5e7eb] overflow-hidden bg-[#1e1e2e]">
                    {/* Code Header */}
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#181825] border-b border-[#313244]">
                      <div className="flex items-center gap-2">
                        <div className="flex gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-[#f38ba8]/60" />
                          <div className="w-2.5 h-2.5 rounded-full bg-[#f9e2af]/60" />
                          <div className="w-2.5 h-2.5 rounded-full bg-[#a6e3a1]/60" />
                        </div>
                        <span className="text-[11px] text-[#6c7086] ml-2">
                          {activeLang === "csharp" ? "BloodTypeRepository.cs" : activeLang === "laravel" ? "BloodTypeController.php" : "bloodTypeService.js"}
                          {" — "}{activeDb === "mysql" ? "MySQL" : "PostgreSQL"}
                        </span>
                      </div>
                      <button
                        onClick={() => handleCopyCode(idx, code)}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] text-[#cdd6f4] hover:bg-[#313244] transition-colors cursor-pointer"
                      >
                        {copiedIdx === idx ? (
                          <>
                            <Check className="w-3 h-3 text-[#a6e3a1]" />
                            <span className="text-[#a6e3a1]">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>

                    {/* Code Content */}
                    <div className="overflow-x-auto">
                      <pre className="p-4 text-[12.5px] leading-[1.7]">
                        <code className="text-[#cdd6f4] font-mono whitespace-pre">{code}</code>
                      </pre>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
