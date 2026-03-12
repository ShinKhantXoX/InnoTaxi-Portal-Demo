import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Copy, Check, Code2, Database, Filter, Search } from "lucide-react";

type Db = "mysql" | "postgresql";
type Category = "all" | "crud" | "filter";

interface QueryItem {
  label: string;
  tag: string;
  tagColor: string;
  tagBg: string;
  category: Category;
  mysql: string;
  postgresql: string;
}

const queries: QueryItem[] = [
  {
    label: "Get All Blood Types",
    tag: "SELECT",
    tagColor: "#1d4ed8",
    tagBg: "#eff6ff",
    category: "all",
    mysql: `// C# - MySQL (using MySqlConnector)
// Get All Blood Types with Driver & Customer counts
using MySqlConnector;

public async Task<List<BloodTypeDto>> GetAllBloodTypes()
{
    var bloodTypes = new List<BloodTypeDto>();

    await using var connection = new MySqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = @"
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
        ORDER BY bt.code ASC;";

    await using var cmd = new MySqlCommand(sql, connection);
    await using var reader = await cmd.ExecuteReaderAsync();

    while (await reader.ReadAsync())
    {
        bloodTypes.Add(new BloodTypeDto
        {
            Id = reader.GetInt32("id"),
            Code = reader.GetString("code"),
            Name = reader.GetString("name"),
            RhFactor = reader.GetString("rh_factor"),
            PopulationPercent = reader.GetDecimal("population_percent"),
            Status = reader.GetString("status"),
            CreatedAt = reader.GetDateTime("created_at"),
            UpdatedAt = reader.GetDateTime("updated_at"),
            DriverCount = reader.GetInt32("driver_count"),
            CustomerCount = reader.GetInt32("customer_count")
        });
    }

    return bloodTypes;
}`,
    postgresql: `// C# - PostgreSQL (using Npgsql)
// Get All Blood Types with Driver & Customer counts
using Npgsql;

public async Task<List<BloodTypeDto>> GetAllBloodTypes()
{
    var bloodTypes = new List<BloodTypeDto>();

    await using var connection = new NpgsqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = @"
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
        ORDER BY bt.code ASC;";

    await using var cmd = new NpgsqlCommand(sql, connection);
    await using var reader = await cmd.ExecuteReaderAsync();

    while (await reader.ReadAsync())
    {
        bloodTypes.Add(new BloodTypeDto
        {
            Id = reader.GetInt32(0),
            Code = reader.GetString(1),
            Name = reader.GetString(2),
            RhFactor = reader.GetString(3),
            PopulationPercent = reader.GetDecimal(4),
            Status = reader.GetString(5),
            CreatedAt = reader.GetDateTime(6),
            UpdatedAt = reader.GetDateTime(7),
            DriverCount = reader.GetInt32(8),
            CustomerCount = reader.GetInt32(9)
        });
    }

    return bloodTypes;
}`,
  },
  {
    label: "List with Filter by Rh Factor",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// C# - MySQL - Filter Blood Types by Rh Factor
using MySqlConnector;

public async Task<List<BloodTypeDto>> GetBloodTypesByRhFactor(string rhFactor)
{
    var bloodTypes = new List<BloodTypeDto>();

    await using var connection = new MySqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = @"
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.deleted_at IS NULL
          AND bt.rh_factor = @rhFactor
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status
        ORDER BY bt.code ASC;";

    await using var cmd = new MySqlCommand(sql, connection);
    cmd.Parameters.AddWithValue("@rhFactor", rhFactor);
    await using var reader = await cmd.ExecuteReaderAsync();

    while (await reader.ReadAsync())
    {
        bloodTypes.Add(MapBloodType(reader));
    }

    return bloodTypes;
}

// Usage:
// var positiveTypes = await GetBloodTypesByRhFactor("Positive");
// var negativeTypes = await GetBloodTypesByRhFactor("Negative");`,
    postgresql: `// C# - PostgreSQL - Filter Blood Types by Rh Factor
using Npgsql;

public async Task<List<BloodTypeDto>> GetBloodTypesByRhFactor(string rhFactor)
{
    var bloodTypes = new List<BloodTypeDto>();

    await using var connection = new NpgsqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = @"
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
        ORDER BY bt.code ASC;";

    await using var cmd = new NpgsqlCommand(sql, connection);
    cmd.Parameters.AddWithValue(rhFactor);
    await using var reader = await cmd.ExecuteReaderAsync();

    while (await reader.ReadAsync())
    {
        bloodTypes.Add(MapBloodType(reader));
    }

    return bloodTypes;
}

// Usage:
// var positiveTypes = await GetBloodTypesByRhFactor("Positive");
// var negativeTypes = await GetBloodTypesByRhFactor("Negative");`,
  },
  {
    label: "List with Filter by Status",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// C# - MySQL - Filter Blood Types by Status
using MySqlConnector;

public async Task<List<BloodTypeDto>> GetBloodTypesByStatus(string status)
{
    var bloodTypes = new List<BloodTypeDto>();

    await using var connection = new MySqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = @"
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.deleted_at IS NULL
          AND bt.status = @status
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status
        ORDER BY bt.code ASC;";

    await using var cmd = new MySqlCommand(sql, connection);
    cmd.Parameters.AddWithValue("@status", status);
    await using var reader = await cmd.ExecuteReaderAsync();

    while (await reader.ReadAsync())
    {
        bloodTypes.Add(MapBloodType(reader));
    }

    return bloodTypes;
}

// Usage:
// var activeTypes = await GetBloodTypesByStatus("Active");
// var inactiveTypes = await GetBloodTypesByStatus("Inactive");`,
    postgresql: `// C# - PostgreSQL - Filter Blood Types by Status
using Npgsql;

public async Task<List<BloodTypeDto>> GetBloodTypesByStatus(string status)
{
    var bloodTypes = new List<BloodTypeDto>();

    await using var connection = new NpgsqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = @"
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
        ORDER BY bt.code ASC;";

    await using var cmd = new NpgsqlCommand(sql, connection);
    cmd.Parameters.AddWithValue(status);
    await using var reader = await cmd.ExecuteReaderAsync();

    while (await reader.ReadAsync())
    {
        bloodTypes.Add(MapBloodType(reader));
    }

    return bloodTypes;
}

// Usage:
// var activeTypes = await GetBloodTypesByStatus("Active");
// var inactiveTypes = await GetBloodTypesByStatus("Inactive");`,
  },
  {
    label: "List with Multi-Filter (Rh Factor + Status + Search)",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// C# - MySQL - Advanced Multi-Filter with Pagination
using MySqlConnector;

public class BloodTypeFilter
{
    public string? RhFactor { get; set; }
    public string? Status { get; set; }
    public string? SearchTerm { get; set; }
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 10;
    public string SortBy { get; set; } = "code";
    public string SortOrder { get; set; } = "ASC";
}

public async Task<(List<BloodTypeDto> Items, int TotalCount)> GetBloodTypesFiltered(
    BloodTypeFilter filter)
{
    await using var connection = new MySqlConnection(_connectionString);
    await connection.OpenAsync();

    var conditions = new List<string> { "bt.deleted_at IS NULL" };
    var parameters = new List<MySqlParameter>();

    if (!string.IsNullOrEmpty(filter.RhFactor))
    {
        conditions.Add("bt.rh_factor = @rhFactor");
        parameters.Add(new MySqlParameter("@rhFactor", filter.RhFactor));
    }

    if (!string.IsNullOrEmpty(filter.Status))
    {
        conditions.Add("bt.status = @status");
        parameters.Add(new MySqlParameter("@status", filter.Status));
    }

    if (!string.IsNullOrEmpty(filter.SearchTerm))
    {
        conditions.Add("(bt.code LIKE @search OR bt.name LIKE @search)");
        parameters.Add(new MySqlParameter("@search", $"%{filter.SearchTerm}%"));
    }

    var whereClause = string.Join(" AND ", conditions);
    var offset = (filter.Page - 1) * filter.PageSize;

    // Count query
    var countSql = $@"
        SELECT COUNT(DISTINCT bt.id)
        FROM blood_types bt
        WHERE {whereClause};";

    await using var countCmd = new MySqlCommand(countSql, connection);
    countCmd.Parameters.AddRange(parameters.ToArray());
    var totalCount = Convert.ToInt32(await countCmd.ExecuteScalarAsync());

    // Data query with pagination
    var dataSql = $@"
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE {whereClause}
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status
        ORDER BY bt.{filter.SortBy} {filter.SortOrder}
        LIMIT @pageSize OFFSET @offset;";

    await using var dataCmd = new MySqlCommand(dataSql, connection);
    dataCmd.Parameters.AddRange(parameters.ToArray());
    dataCmd.Parameters.AddWithValue("@pageSize", filter.PageSize);
    dataCmd.Parameters.AddWithValue("@offset", offset);

    var items = new List<BloodTypeDto>();
    await using var reader = await dataCmd.ExecuteReaderAsync();

    while (await reader.ReadAsync())
    {
        items.Add(MapBloodType(reader));
    }

    return (items, totalCount);
}

// Usage:
// var (items, total) = await GetBloodTypesFiltered(new BloodTypeFilter
// {
//     RhFactor = "Positive",
//     Status = "Active",
//     SearchTerm = "A",
//     Page = 1,
//     PageSize = 10,
//     SortBy = "code",
//     SortOrder = "ASC"
// });`,
    postgresql: `// C# - PostgreSQL - Advanced Multi-Filter with Pagination
using Npgsql;

public class BloodTypeFilter
{
    public string? RhFactor { get; set; }
    public string? Status { get; set; }
    public string? SearchTerm { get; set; }
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 10;
    public string SortBy { get; set; } = "code";
    public string SortOrder { get; set; } = "ASC";
}

public async Task<(List<BloodTypeDto> Items, int TotalCount)> GetBloodTypesFiltered(
    BloodTypeFilter filter)
{
    await using var connection = new NpgsqlConnection(_connectionString);
    await connection.OpenAsync();

    var conditions = new List<string> { "bt.deleted_at IS NULL" };
    var parameters = new List<NpgsqlParameter>();
    var paramIndex = 1;

    if (!string.IsNullOrEmpty(filter.RhFactor))
    {
        conditions.Add(\$"bt.rh_factor = \${paramIndex}");
        parameters.Add(new NpgsqlParameter { Value = filter.RhFactor });
        paramIndex++;
    }

    if (!string.IsNullOrEmpty(filter.Status))
    {
        conditions.Add(\$"bt.status = \${paramIndex}");
        parameters.Add(new NpgsqlParameter { Value = filter.Status });
        paramIndex++;
    }

    if (!string.IsNullOrEmpty(filter.SearchTerm))
    {
        conditions.Add(\$"(bt.code ILIKE \${paramIndex} OR bt.name ILIKE \${paramIndex})");
        parameters.Add(new NpgsqlParameter { Value = \$"%{filter.SearchTerm}%" });
        paramIndex++;
    }

    var whereClause = string.Join(" AND ", conditions);
    var offset = (filter.Page - 1) * filter.PageSize;

    // Count query
    var countSql = $@"
        SELECT COUNT(DISTINCT bt.id)
        FROM blood_types bt
        WHERE {whereClause};";

    await using var countCmd = new NpgsqlCommand(countSql, connection);
    countCmd.Parameters.AddRange(parameters.ToArray());
    var totalCount = Convert.ToInt32(await countCmd.ExecuteScalarAsync());

    // Data query with pagination
    var dataSql = $@"
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE {whereClause}
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status
        ORDER BY bt.{filter.SortBy} {filter.SortOrder}
        LIMIT \${paramIndex} OFFSET \${paramIndex + 1};";

    await using var dataCmd = new NpgsqlCommand(dataSql, connection);
    dataCmd.Parameters.AddRange(parameters.ToArray());
    dataCmd.Parameters.Add(new NpgsqlParameter { Value = filter.PageSize });
    dataCmd.Parameters.Add(new NpgsqlParameter { Value = offset });

    var items = new List<BloodTypeDto>();
    await using var reader = await dataCmd.ExecuteReaderAsync();

    while (await reader.ReadAsync())
    {
        items.Add(MapBloodType(reader));
    }

    return (items, totalCount);
}

// Usage:
// var (items, total) = await GetBloodTypesFiltered(new BloodTypeFilter
// {
//     RhFactor = "Positive",
//     Status = "Active",
//     SearchTerm = "A",
//     Page = 1,
//     PageSize = 10,
//     SortBy = "code",
//     SortOrder = "ASC"
// });`,
  },
  {
    label: "List with Filter by Donation Compatibility",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// C# - MySQL - Filter Blood Types by Donation Compatibility
// Find all blood types that a specific blood type can donate to
using MySqlConnector;

public async Task<List<BloodTypeDto>> GetCompatibleRecipients(string donorCode)
{
    var bloodTypes = new List<BloodTypeDto>();

    await using var connection = new MySqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = @"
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
        WHERE bt_donor.code = @donorCode
          AND bt_recv.deleted_at IS NULL
        GROUP BY bt_recv.id, bt_recv.code, bt_recv.name,
                 bt_recv.rh_factor, bt_recv.population_percent,
                 bt_recv.status
        ORDER BY bt_recv.code ASC;";

    await using var cmd = new MySqlCommand(sql, connection);
    cmd.Parameters.AddWithValue("@donorCode", donorCode);
    await using var reader = await cmd.ExecuteReaderAsync();

    while (await reader.ReadAsync())
    {
        bloodTypes.Add(MapBloodType(reader));
    }

    return bloodTypes;
}

// Usage:
// var recipients = await GetCompatibleRecipients("O-");
// // Returns: A+, A-, B+, B-, AB+, AB-, O+, O- (universal donor)`,
    postgresql: `// C# - PostgreSQL - Filter Blood Types by Donation Compatibility
// Find all blood types that a specific blood type can donate to
using Npgsql;

public async Task<List<BloodTypeDto>> GetCompatibleRecipients(string donorCode)
{
    var bloodTypes = new List<BloodTypeDto>();

    await using var connection = new NpgsqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = @"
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
        ORDER BY bt_recv.code ASC;";

    await using var cmd = new NpgsqlCommand(sql, connection);
    cmd.Parameters.AddWithValue(donorCode);
    await using var reader = await cmd.ExecuteReaderAsync();

    while (await reader.ReadAsync())
    {
        bloodTypes.Add(MapBloodType(reader));
    }

    return bloodTypes;
}

// Usage:
// var recipients = await GetCompatibleRecipients("O-");
// // Returns: A+, A-, B+, B-, AB+, AB-, O+, O- (universal donor)`,
  },
  {
    label: "List with Filter by Population Percentage Range",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// C# - MySQL - Filter Blood Types by Population Percentage Range
using MySqlConnector;

public async Task<List<BloodTypeDto>> GetBloodTypesByPopulationRange(
    decimal minPercent, decimal maxPercent)
{
    var bloodTypes = new List<BloodTypeDto>();

    await using var connection = new MySqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = @"
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.deleted_at IS NULL
          AND bt.population_percent BETWEEN @minPercent AND @maxPercent
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status
        ORDER BY bt.population_percent DESC;";

    await using var cmd = new MySqlCommand(sql, connection);
    cmd.Parameters.AddWithValue("@minPercent", minPercent);
    cmd.Parameters.AddWithValue("@maxPercent", maxPercent);
    await using var reader = await cmd.ExecuteReaderAsync();

    while (await reader.ReadAsync())
    {
        bloodTypes.Add(MapBloodType(reader));
    }

    return bloodTypes;
}

// Usage:
// var commonTypes = await GetBloodTypesByPopulationRange(20.0m, 40.0m);
// var rareTypes = await GetBloodTypesByPopulationRange(0.0m, 5.0m);`,
    postgresql: `// C# - PostgreSQL - Filter Blood Types by Population Percentage Range
using Npgsql;

public async Task<List<BloodTypeDto>> GetBloodTypesByPopulationRange(
    decimal minPercent, decimal maxPercent)
{
    var bloodTypes = new List<BloodTypeDto>();

    await using var connection = new NpgsqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = @"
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
        ORDER BY bt.population_percent DESC;";

    await using var cmd = new NpgsqlCommand(sql, connection);
    cmd.Parameters.AddWithValue(minPercent);
    cmd.Parameters.AddWithValue(maxPercent);
    await using var reader = await cmd.ExecuteReaderAsync();

    while (await reader.ReadAsync())
    {
        bloodTypes.Add(MapBloodType(reader));
    }

    return bloodTypes;
}

// Usage:
// var commonTypes = await GetBloodTypesByPopulationRange(20.0m, 40.0m);
// var rareTypes = await GetBloodTypesByPopulationRange(0.0m, 5.0m);`,
  },
  {
    label: "Get Blood Type by Code",
    tag: "SELECT",
    tagColor: "#1d4ed8",
    tagBg: "#eff6ff",
    category: "crud",
    mysql: `// C# - MySQL - Get Single Blood Type by Code
using MySqlConnector;

public async Task<BloodTypeDto?> GetBloodTypeByCode(string code)
{
    await using var connection = new MySqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = @"
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               bt.created_at, bt.updated_at,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.code = @code
          AND bt.deleted_at IS NULL
        GROUP BY bt.id;";

    await using var cmd = new MySqlCommand(sql, connection);
    cmd.Parameters.AddWithValue("@code", code);
    await using var reader = await cmd.ExecuteReaderAsync();

    if (await reader.ReadAsync())
    {
        return new BloodTypeDto
        {
            Id = reader.GetInt32("id"),
            Code = reader.GetString("code"),
            Name = reader.GetString("name"),
            RhFactor = reader.GetString("rh_factor"),
            PopulationPercent = reader.GetDecimal("population_percent"),
            Status = reader.GetString("status"),
            DriverCount = reader.GetInt32("driver_count"),
            CustomerCount = reader.GetInt32("customer_count")
        };
    }

    return null;
}

// Usage:
// var bloodType = await GetBloodTypeByCode("A+");`,
    postgresql: `// C# - PostgreSQL - Get Single Blood Type by Code
using Npgsql;

public async Task<BloodTypeDto?> GetBloodTypeByCode(string code)
{
    await using var connection = new NpgsqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = @"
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
                 bt.created_at, bt.updated_at;";

    await using var cmd = new NpgsqlCommand(sql, connection);
    cmd.Parameters.AddWithValue(code);
    await using var reader = await cmd.ExecuteReaderAsync();

    if (await reader.ReadAsync())
    {
        return new BloodTypeDto
        {
            Id = reader.GetInt32(0),
            Code = reader.GetString(1),
            Name = reader.GetString(2),
            RhFactor = reader.GetString(3),
            PopulationPercent = reader.GetDecimal(4),
            Status = reader.GetString(5),
            DriverCount = reader.GetInt32(8),
            CustomerCount = reader.GetInt32(9)
        };
    }

    return null;
}

// Usage:
// var bloodType = await GetBloodTypeByCode("A+");`,
  },
  {
    label: "Insert New Blood Type",
    tag: "INSERT",
    tagColor: "#bb4d00",
    tagBg: "#fef3c6",
    category: "crud",
    mysql: `// C# - MySQL - Insert New Blood Type
using MySqlConnector;

public class CreateBloodTypeRequest
{
    public string Code { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string RhFactor { get; set; } = "Positive";
    public decimal PopulationPercent { get; set; }
    public string Status { get; set; } = "Active";
}

public async Task<int> InsertBloodType(CreateBloodTypeRequest request)
{
    await using var connection = new MySqlConnection(_connectionString);
    await connection.OpenAsync();

    // Validate unique code
    const string checkSql = @"
        SELECT COUNT(*) FROM blood_types
        WHERE code = @code AND deleted_at IS NULL;";

    await using var checkCmd = new MySqlCommand(checkSql, connection);
    checkCmd.Parameters.AddWithValue("@code", request.Code);
    var exists = Convert.ToInt32(await checkCmd.ExecuteScalarAsync()) > 0;

    if (exists)
        throw new InvalidOperationException(
            $"Blood type with code '{request.Code}' already exists.");

    const string sql = @"
        INSERT INTO blood_types
            (code, name, rh_factor, population_percent, status, created_at, updated_at)
        VALUES
            (@code, @name, @rhFactor, @populationPercent, @status, NOW(), NOW());
        SELECT LAST_INSERT_ID();";

    await using var cmd = new MySqlCommand(sql, connection);
    cmd.Parameters.AddWithValue("@code", request.Code);
    cmd.Parameters.AddWithValue("@name", request.Name);
    cmd.Parameters.AddWithValue("@rhFactor", request.RhFactor);
    cmd.Parameters.AddWithValue("@populationPercent", request.PopulationPercent);
    cmd.Parameters.AddWithValue("@status", request.Status);

    var result = await cmd.ExecuteScalarAsync();
    return Convert.ToInt32(result);
}

// Usage:
// var newId = await InsertBloodType(new CreateBloodTypeRequest
// {
//     Code = "A+",
//     Name = "A Positive",
//     RhFactor = "Positive",
//     PopulationPercent = 25.50m,
//     Status = "Active"
// });`,
    postgresql: `// C# - PostgreSQL - Insert New Blood Type
using Npgsql;

public class CreateBloodTypeRequest
{
    public string Code { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string RhFactor { get; set; } = "Positive";
    public decimal PopulationPercent { get; set; }
    public string Status { get; set; } = "Active";
}

public async Task<int> InsertBloodType(CreateBloodTypeRequest request)
{
    await using var connection = new NpgsqlConnection(_connectionString);
    await connection.OpenAsync();

    // Validate unique code
    const string checkSql = @"
        SELECT COUNT(*) FROM blood_types
        WHERE code = $1 AND deleted_at IS NULL;";

    await using var checkCmd = new NpgsqlCommand(checkSql, connection);
    checkCmd.Parameters.AddWithValue(request.Code);
    var exists = Convert.ToInt32(await checkCmd.ExecuteScalarAsync()) > 0;

    if (exists)
        throw new InvalidOperationException(
            $"Blood type with code '{request.Code}' already exists.");

    const string sql = @"
        INSERT INTO blood_types
            (code, name, rh_factor, population_percent, status, created_at, updated_at)
        VALUES
            ($1, $2, $3, $4, $5, NOW(), NOW())
        RETURNING id;";

    await using var cmd = new NpgsqlCommand(sql, connection);
    cmd.Parameters.AddWithValue(request.Code);
    cmd.Parameters.AddWithValue(request.Name);
    cmd.Parameters.AddWithValue(request.RhFactor);
    cmd.Parameters.AddWithValue(request.PopulationPercent);
    cmd.Parameters.AddWithValue(request.Status);

    var result = await cmd.ExecuteScalarAsync();
    return Convert.ToInt32(result);
}

// Usage:
// var newId = await InsertBloodType(new CreateBloodTypeRequest
// {
//     Code = "A+",
//     Name = "A Positive",
//     RhFactor = "Positive",
//     PopulationPercent = 25.50m,
//     Status = "Active"
// });`,
  },
  {
    label: "Update Blood Type",
    tag: "UPDATE",
    tagColor: "#7c3aed",
    tagBg: "#f5f3ff",
    category: "crud",
    mysql: `// C# - MySQL - Update Blood Type
using MySqlConnector;

public class UpdateBloodTypeRequest
{
    public string? Code { get; set; }
    public string? Name { get; set; }
    public string? RhFactor { get; set; }
    public decimal? PopulationPercent { get; set; }
    public string? Status { get; set; }
}

public async Task<bool> UpdateBloodType(int id, UpdateBloodTypeRequest request)
{
    await using var connection = new MySqlConnection(_connectionString);
    await connection.OpenAsync();

    var setClauses = new List<string>();
    var parameters = new List<MySqlParameter>
    {
        new("@id", id)
    };

    if (request.Code != null)
    {
        setClauses.Add("code = @code");
        parameters.Add(new MySqlParameter("@code", request.Code));
    }
    if (request.Name != null)
    {
        setClauses.Add("name = @name");
        parameters.Add(new MySqlParameter("@name", request.Name));
    }
    if (request.RhFactor != null)
    {
        setClauses.Add("rh_factor = @rhFactor");
        parameters.Add(new MySqlParameter("@rhFactor", request.RhFactor));
    }
    if (request.PopulationPercent.HasValue)
    {
        setClauses.Add("population_percent = @populationPercent");
        parameters.Add(new MySqlParameter("@populationPercent", request.PopulationPercent.Value));
    }
    if (request.Status != null)
    {
        setClauses.Add("status = @status");
        parameters.Add(new MySqlParameter("@status", request.Status));
    }

    if (setClauses.Count == 0)
        return false;

    setClauses.Add("updated_at = NOW()");

    var sql = $@"
        UPDATE blood_types
        SET {string.Join(", ", setClauses)}
        WHERE id = @id AND deleted_at IS NULL;";

    await using var cmd = new MySqlCommand(sql, connection);
    cmd.Parameters.AddRange(parameters.ToArray());

    return await cmd.ExecuteNonQueryAsync() > 0;
}

// Usage:
// var updated = await UpdateBloodType(1, new UpdateBloodTypeRequest
// {
//     Name = "A Positive (Updated)",
//     PopulationPercent = 26.00m,
//     Status = "Active"
// });`,
    postgresql: `// C# - PostgreSQL - Update Blood Type
using Npgsql;

public class UpdateBloodTypeRequest
{
    public string? Code { get; set; }
    public string? Name { get; set; }
    public string? RhFactor { get; set; }
    public decimal? PopulationPercent { get; set; }
    public string? Status { get; set; }
}

public async Task<bool> UpdateBloodType(int id, UpdateBloodTypeRequest request)
{
    await using var connection = new NpgsqlConnection(_connectionString);
    await connection.OpenAsync();

    var setClauses = new List<string>();
    var parameters = new List<NpgsqlParameter>();
    var paramIndex = 1;

    // $1 is reserved for id
    parameters.Add(new NpgsqlParameter { Value = id });
    paramIndex++;

    if (request.Code != null)
    {
        setClauses.Add(\$"code = \${paramIndex}");
        parameters.Add(new NpgsqlParameter { Value = request.Code });
        paramIndex++;
    }
    if (request.Name != null)
    {
        setClauses.Add(\$"name = \${paramIndex}");
        parameters.Add(new NpgsqlParameter { Value = request.Name });
        paramIndex++;
    }
    if (request.RhFactor != null)
    {
        setClauses.Add(\$"rh_factor = \${paramIndex}");
        parameters.Add(new NpgsqlParameter { Value = request.RhFactor });
        paramIndex++;
    }
    if (request.PopulationPercent.HasValue)
    {
        setClauses.Add(\$"population_percent = \${paramIndex}");
        parameters.Add(new NpgsqlParameter { Value = request.PopulationPercent.Value });
        paramIndex++;
    }
    if (request.Status != null)
    {
        setClauses.Add(\$"status = \${paramIndex}");
        parameters.Add(new NpgsqlParameter { Value = request.Status });
        paramIndex++;
    }

    if (setClauses.Count == 0)
        return false;

    setClauses.Add("updated_at = NOW()");

    var sql = $@"
        UPDATE blood_types
        SET {string.Join(", ", setClauses)}
        WHERE id = $1 AND deleted_at IS NULL
        RETURNING id;";

    await using var cmd = new NpgsqlCommand(sql, connection);
    cmd.Parameters.AddRange(parameters.ToArray());

    var result = await cmd.ExecuteScalarAsync();
    return result != null;
}

// Usage:
// var updated = await UpdateBloodType(1, new UpdateBloodTypeRequest
// {
//     Name = "A Positive (Updated)",
//     PopulationPercent = 26.00m,
//     Status = "Active"
// });`,
  },
  {
    label: "Delete Blood Type (Soft Delete)",
    tag: "DELETE",
    tagColor: "#e53935",
    tagBg: "#fef2f2",
    category: "crud",
    mysql: `// C# - MySQL - Soft Delete Blood Type
using MySqlConnector;

public async Task<bool> SoftDeleteBloodType(int id)
{
    await using var connection = new MySqlConnection(_connectionString);
    await connection.OpenAsync();
    await using var transaction = await connection.BeginTransactionAsync();

    try
    {
        // Check if blood type has active drivers or customers
        const string checkSql = @"
            SELECT
                (SELECT COUNT(*) FROM drivers WHERE blood_type_id = @id) AS driver_count,
                (SELECT COUNT(*) FROM customers WHERE blood_type_id = @id) AS customer_count;";

        await using var checkCmd = new MySqlCommand(checkSql, connection, transaction);
        checkCmd.Parameters.AddWithValue("@id", id);
        await using var reader = await checkCmd.ExecuteReaderAsync();

        if (await reader.ReadAsync())
        {
            var driverCount = reader.GetInt32("driver_count");
            var customerCount = reader.GetInt32("customer_count");

            if (driverCount > 0 || customerCount > 0)
                throw new InvalidOperationException(
                    $"Cannot delete: {driverCount} drivers and {customerCount} customers are linked.");
        }
        await reader.CloseAsync();

        // Soft delete compatibility records
        const string deleteCompatSql = @"
            UPDATE blood_type_compatibility
            SET deleted_at = NOW()
            WHERE donor_blood_type_id = @id
               OR receiver_blood_type_id = @id;";

        await using var compatCmd = new MySqlCommand(deleteCompatSql, connection, transaction);
        compatCmd.Parameters.AddWithValue("@id", id);
        await compatCmd.ExecuteNonQueryAsync();

        // Soft delete the blood type
        const string deleteSql = @"
            UPDATE blood_types
            SET deleted_at = NOW(), updated_at = NOW()
            WHERE id = @id AND deleted_at IS NULL;";

        await using var deleteCmd = new MySqlCommand(deleteSql, connection, transaction);
        deleteCmd.Parameters.AddWithValue("@id", id);
        var affected = await deleteCmd.ExecuteNonQueryAsync();

        await transaction.CommitAsync();
        return affected > 0;
    }
    catch
    {
        await transaction.RollbackAsync();
        throw;
    }
}

// Usage:
// var deleted = await SoftDeleteBloodType(1);`,
    postgresql: `// C# - PostgreSQL - Soft Delete Blood Type
using Npgsql;

public async Task<bool> SoftDeleteBloodType(int id)
{
    await using var connection = new NpgsqlConnection(_connectionString);
    await connection.OpenAsync();
    await using var transaction = await connection.BeginTransactionAsync();

    try
    {
        // Check if blood type has active drivers or customers
        const string checkSql = @"
            SELECT
                (SELECT COUNT(*) FROM drivers WHERE blood_type_id = $1) AS driver_count,
                (SELECT COUNT(*) FROM customers WHERE blood_type_id = $1) AS customer_count;";

        await using var checkCmd = new NpgsqlCommand(checkSql, connection, transaction);
        checkCmd.Parameters.AddWithValue(id);
        await using var reader = await checkCmd.ExecuteReaderAsync();

        if (await reader.ReadAsync())
        {
            var driverCount = reader.GetInt32(0);
            var customerCount = reader.GetInt32(1);

            if (driverCount > 0 || customerCount > 0)
                throw new InvalidOperationException(
                    $"Cannot delete: {driverCount} drivers and {customerCount} customers are linked.");
        }
        await reader.CloseAsync();

        // Soft delete compatibility records
        const string deleteCompatSql = @"
            UPDATE blood_type_compatibility
            SET deleted_at = NOW()
            WHERE donor_blood_type_id = $1
               OR receiver_blood_type_id = $1;";

        await using var compatCmd = new NpgsqlCommand(deleteCompatSql, connection, transaction);
        compatCmd.Parameters.AddWithValue(id);
        await compatCmd.ExecuteNonQueryAsync();

        // Soft delete the blood type
        const string deleteSql = @"
            UPDATE blood_types
            SET deleted_at = NOW(), updated_at = NOW()
            WHERE id = $1 AND deleted_at IS NULL
            RETURNING id;";

        await using var deleteCmd = new NpgsqlCommand(deleteSql, connection, transaction);
        deleteCmd.Parameters.AddWithValue(id);
        var result = await deleteCmd.ExecuteScalarAsync();

        await transaction.CommitAsync();
        return result != null;
    }
    catch
    {
        await transaction.RollbackAsync();
        throw;
    }
}

// Usage:
// var deleted = await SoftDeleteBloodType(1);`,
  },
  {
    label: "Delete Blood Type (Hard Delete)",
    tag: "DELETE",
    tagColor: "#e53935",
    tagBg: "#fef2f2",
    category: "crud",
    mysql: `// C# - MySQL - Hard Delete Blood Type (Permanent)
using MySqlConnector;

public async Task<bool> HardDeleteBloodType(int id)
{
    await using var connection = new MySqlConnection(_connectionString);
    await connection.OpenAsync();
    await using var transaction = await connection.BeginTransactionAsync();

    try
    {
        // Delete compatibility records first (FK constraint)
        const string deleteCompatSql = @"
            DELETE FROM blood_type_compatibility
            WHERE donor_blood_type_id = @id
               OR receiver_blood_type_id = @id;";

        await using var compatCmd = new MySqlCommand(deleteCompatSql, connection, transaction);
        compatCmd.Parameters.AddWithValue("@id", id);
        await compatCmd.ExecuteNonQueryAsync();

        // Delete donation records
        const string deleteDonationsSql = @"
            DELETE FROM blood_type_donations
            WHERE blood_type_id = @id OR can_donate_to_id = @id;";

        await using var donCmd = new MySqlCommand(deleteDonationsSql, connection, transaction);
        donCmd.Parameters.AddWithValue("@id", id);
        await donCmd.ExecuteNonQueryAsync();

        // Delete acceptance records
        const string deleteAcceptSql = @"
            DELETE FROM blood_type_acceptances
            WHERE blood_type_id = @id OR can_accept_from_id = @id;";

        await using var accCmd = new MySqlCommand(deleteAcceptSql, connection, transaction);
        accCmd.Parameters.AddWithValue("@id", id);
        await accCmd.ExecuteNonQueryAsync();

        // Nullify driver references
        const string nullifyDriversSql = @"
            UPDATE drivers SET blood_type_id = NULL
            WHERE blood_type_id = @id;";

        await using var drvCmd = new MySqlCommand(nullifyDriversSql, connection, transaction);
        drvCmd.Parameters.AddWithValue("@id", id);
        await drvCmd.ExecuteNonQueryAsync();

        // Nullify customer references
        const string nullifyCustSql = @"
            UPDATE customers SET blood_type_id = NULL
            WHERE blood_type_id = @id;";

        await using var custCmd = new MySqlCommand(nullifyCustSql, connection, transaction);
        custCmd.Parameters.AddWithValue("@id", id);
        await custCmd.ExecuteNonQueryAsync();

        // Delete the blood type
        const string deleteSql = "DELETE FROM blood_types WHERE id = @id;";
        await using var deleteCmd = new MySqlCommand(deleteSql, connection, transaction);
        deleteCmd.Parameters.AddWithValue("@id", id);
        var affected = await deleteCmd.ExecuteNonQueryAsync();

        await transaction.CommitAsync();
        return affected > 0;
    }
    catch
    {
        await transaction.RollbackAsync();
        throw;
    }
}`,
    postgresql: `// C# - PostgreSQL - Hard Delete Blood Type (Permanent)
using Npgsql;

public async Task<bool> HardDeleteBloodType(int id)
{
    await using var connection = new NpgsqlConnection(_connectionString);
    await connection.OpenAsync();
    await using var transaction = await connection.BeginTransactionAsync();

    try
    {
        // Delete compatibility records first (FK constraint)
        const string deleteCompatSql = @"
            DELETE FROM blood_type_compatibility
            WHERE donor_blood_type_id = $1
               OR receiver_blood_type_id = $1;";

        await using var compatCmd = new NpgsqlCommand(deleteCompatSql, connection, transaction);
        compatCmd.Parameters.AddWithValue(id);
        await compatCmd.ExecuteNonQueryAsync();

        // Delete donation records
        const string deleteDonationsSql = @"
            DELETE FROM blood_type_donations
            WHERE blood_type_id = $1 OR can_donate_to_id = $1;";

        await using var donCmd = new NpgsqlCommand(deleteDonationsSql, connection, transaction);
        donCmd.Parameters.AddWithValue(id);
        await donCmd.ExecuteNonQueryAsync();

        // Delete acceptance records
        const string deleteAcceptSql = @"
            DELETE FROM blood_type_acceptances
            WHERE blood_type_id = $1 OR can_accept_from_id = $1;";

        await using var accCmd = new NpgsqlCommand(deleteAcceptSql, connection, transaction);
        accCmd.Parameters.AddWithValue(id);
        await accCmd.ExecuteNonQueryAsync();

        // Nullify driver references
        const string nullifyDriversSql = @"
            UPDATE drivers SET blood_type_id = NULL
            WHERE blood_type_id = $1;";

        await using var drvCmd = new NpgsqlCommand(nullifyDriversSql, connection, transaction);
        drvCmd.Parameters.AddWithValue(id);
        await drvCmd.ExecuteNonQueryAsync();

        // Nullify customer references
        const string nullifyCustSql = @"
            UPDATE customers SET blood_type_id = NULL
            WHERE blood_type_id = $1;";

        await using var custCmd = new NpgsqlCommand(nullifyCustSql, connection, transaction);
        custCmd.Parameters.AddWithValue(id);
        await custCmd.ExecuteNonQueryAsync();

        // Delete the blood type
        const string deleteSql = "DELETE FROM blood_types WHERE id = $1;";
        await using var deleteCmd = new NpgsqlCommand(deleteSql, connection, transaction);
        deleteCmd.Parameters.AddWithValue(id);
        var result = await deleteCmd.ExecuteScalarAsync();

        await transaction.CommitAsync();
        return result != null;
    }
    catch
    {
        await transaction.RollbackAsync();
        throw;
    }
}`,
  },
];

const categoryConfig: { key: Category; label: string; icon: React.ReactNode; count: number }[] = [
  { key: "all", label: "All Queries", icon: <Code2 className="w-3.5 h-3.5" />, count: queries.length },
  { key: "crud", label: "CRUD", icon: <Database className="w-3.5 h-3.5" />, count: queries.filter((q) => q.category === "crud").length },
  { key: "filter", label: "Filter & Listing", icon: <Filter className="w-3.5 h-3.5" />, count: queries.filter((q) => q.category === "filter").length },
];

const dbConfig: { key: Db; label: string; color: string; bg: string }[] = [
  { key: "mysql", label: "MySQL", color: "#00758f", bg: "#eff6ff" },
  { key: "postgresql", label: "PostgreSQL", color: "#336791", bg: "#eef2ff" },
];

export function BloodTypeCSharpQueries() {
  const navigate = useNavigate();
  const [activeDb, setActiveDb] = useState<Db>("mysql");
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [expandedQuery, setExpandedQuery] = useState<number>(0);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredQueries = queries.filter((q) => {
    const matchCategory = activeCategory === "all" || q.category === activeCategory;
    const matchSearch =
      !searchTerm ||
      q.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.tag.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  const handleCopy = (idx: number, code: string) => {
    try { navigator.clipboard.writeText(code); } catch {}
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="space-y-6 p-[20px]">
      {/* Page Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <button
              onClick={() => navigate("/dashboard/blood-types")}
              className="w-8 h-8 rounded-lg border border-[#e5e7eb] flex items-center justify-center hover:bg-[#f5f5f5] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#717182]" />
            </button>
            <span
              className="w-7 h-7 rounded-lg text-[11px] font-bold flex items-center justify-center text-white"
              style={{ backgroundColor: "#682876" }}
            >
              C#
            </span>
            <h2 className="text-[24px] font-medium text-[#0a0a0a] tracking-[0.07px]">
              C# Query Statements
            </h2>
          </div>
          <p className="text-[14px] text-[#717182] tracking-[-0.15px] ml-10">
            Complete CRUD operations and filtered listing queries for blood type management
          </p>
        </div>
        <button
          onClick={() => navigate("/dashboard/blood-types/database-diagram")}
          className="h-9 px-4 bg-[#1e293b] hover:bg-[#0f172a] text-white rounded-[10px] text-[13px] font-medium flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
        >
          <Database className="w-4 h-4" />
          Database Diagram
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-[14px] border border-black/10 p-5">
          <p className="text-[13px] text-[#717182] tracking-[-0.08px]">Total Queries</p>
          <p className="text-[28px] text-[#0a0a0a] tracking-[0.38px] mt-1">{queries.length}</p>
        </div>
        <div className="bg-white rounded-[14px] border border-black/10 p-5">
          <p className="text-[13px] text-[#717182] tracking-[-0.08px]">CRUD Operations</p>
          <p className="text-[28px] text-[#0a0a0a] tracking-[0.38px] mt-1">
            {queries.filter((q) => q.category === "crud").length}
          </p>
        </div>
        <div className="bg-white rounded-[14px] border border-black/10 p-5">
          <p className="text-[13px] text-[#717182] tracking-[-0.08px]">Filter Queries</p>
          <p className="text-[28px] text-[#0a0a0a] tracking-[0.38px] mt-1">
            {queries.filter((q) => q.category === "filter").length}
          </p>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-white rounded-2xl border border-black/[0.06] overflow-hidden">
        {/* Toolbar */}
        <div className="px-6 pt-5 pb-4 border-b border-[#f0f0f0]">
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: "#f3e8ff" }}
            >
              <Code2 className="w-4 h-4" style={{ color: "#682876" }} />
            </div>
            <div>
              <p className="text-[15px] font-medium text-[#0a0a0a] tracking-[-0.31px]">
                Blood Type Repository — C#
              </p>
              <p className="text-[12px] text-[#717182] tracking-[-0.08px]">
                MySqlConnector & Npgsql implementations
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Category Tabs */}
            {categoryConfig.map((cat) => (
              <button
                key={cat.key}
                onClick={() => {
                  setActiveCategory(cat.key);
                  setExpandedQuery(0);
                }}
                className={`inline-flex items-center gap-2 h-9 px-4 rounded-xl text-[13px] font-medium transition-all cursor-pointer border ${
                  activeCategory === cat.key
                    ? "border-[#682876]/30 bg-[#f3e8ff] text-[#682876] shadow-sm"
                    : "border-transparent bg-[#f5f5f5] text-[#717182] hover:bg-[#ebebeb]"
                }`}
              >
                {cat.icon}
                {cat.label}
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    activeCategory === cat.key
                      ? "bg-[#682876]/10 text-[#682876]"
                      : "bg-black/5 text-[#717182]"
                  }`}
                >
                  {cat.count}
                </span>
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

            <div className="w-px h-6 bg-[#e5e5e5] mx-1 hidden sm:block" />

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#717182]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search queries..."
                className="h-9 pl-8 pr-3 rounded-xl border border-[#e5e7eb] text-[13px] text-[#0a0a0a] placeholder:text-[#b0b0b0] focus:outline-none focus:border-[#682876]/40 focus:ring-1 focus:ring-[#682876]/20 w-48 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Query List */}
        <div className="divide-y divide-[#f5f5f5]">
          {filteredQueries.length === 0 ? (
            <div className="py-16 text-center">
              <Search className="w-8 h-8 text-[#d4d4d4] mx-auto mb-3" />
              <p className="text-[14px] text-[#717182]">No queries match your search</p>
            </div>
          ) : (
            filteredQueries.map((query, idx) => {
              const code = activeDb === "mysql" ? query.mysql : query.postgresql;
              const isExpanded = expandedQuery === idx;
              const globalIdx = queries.indexOf(query);

              return (
                <div key={`${activeCategory}-${idx}`}>
                  {/* Query Header */}
                  <button
                    onClick={() => setExpandedQuery(isExpanded ? -1 : idx)}
                    className="w-full flex items-center justify-between px-6 py-3.5 hover:bg-[#fafafa] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-6 h-6 rounded-md text-[10px] font-bold flex items-center justify-center ${
                          isExpanded ? "bg-[#682876] text-white" : "bg-[#f5f5f5] text-[#717182]"
                        }`}
                      >
                        {globalIdx + 1}
                      </span>
                      <span
                        className={`text-[13px] tracking-[-0.08px] ${
                          isExpanded ? "text-[#0a0a0a] font-medium" : "text-[#717182]"
                        }`}
                      >
                        {query.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className="text-[10px] font-medium uppercase tracking-[0.5px] px-2 py-0.5 rounded"
                        style={{ backgroundColor: query.tagBg, color: query.tagColor }}
                      >
                        {query.tag}
                      </span>
                      <svg
                        className={`w-4 h-4 text-[#717182] transition-transform ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M4 6l4 4 4-4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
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
                              BloodTypeRepository.cs —{" "}
                              {activeDb === "mysql" ? "MySQL" : "PostgreSQL"}
                            </span>
                          </div>
                          <button
                            onClick={() => handleCopy(idx, code)}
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
            })
          )}
        </div>
      </div>
    </div>
  );
}
