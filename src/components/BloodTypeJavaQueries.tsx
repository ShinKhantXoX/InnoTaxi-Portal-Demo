import { BloodTypeQueryPage, type QueryItem, type LangConfig } from "./BloodTypeQueryPage";

const lang: LangConfig = {
  key: "java",
  label: "Java",
  shortLabel: "J",
  color: "#f89820",
  bg: "#fffbeb",
  fileName: "BloodTypeRepository.java",
  subtitle: "JDBC with MySQL Connector/J & PostgreSQL JDBC Driver",
};

const queries: QueryItem[] = [
  {
    label: "Get All Blood Types",
    tag: "SELECT",
    tagColor: "#1d4ed8",
    tagBg: "#eff6ff",
    category: "all",
    mysql: `// Java - MySQL (JDBC with MySQL Connector/J)
// Get All Blood Types with Driver & Customer counts
import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class BloodTypeRepository {
    private final DataSource dataSource;

    public BloodTypeRepository(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    public List<BloodTypeDto> getAllBloodTypes() throws SQLException {
        String sql = """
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
            """;

        List<BloodTypeDto> bloodTypes = new ArrayList<>();

        try (Connection conn = dataSource.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {

            while (rs.next()) {
                bloodTypes.add(mapBloodType(rs));
            }
        }
        return bloodTypes;
    }

    private BloodTypeDto mapBloodType(ResultSet rs) throws SQLException {
        return new BloodTypeDto(
            rs.getInt("id"), rs.getString("code"),
            rs.getString("name"), rs.getString("rh_factor"),
            rs.getBigDecimal("population_percent"),
            rs.getString("status"),
            rs.getInt("driver_count"), rs.getInt("customer_count")
        );
    }
}`,
    postgresql: `// Java - PostgreSQL (JDBC with PostgreSQL Driver)
// Get All Blood Types with Driver & Customer counts
import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class BloodTypeRepository {
    private final DataSource dataSource;

    public BloodTypeRepository(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    public List<BloodTypeDto> getAllBloodTypes() throws SQLException {
        String sql = """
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
            """;

        List<BloodTypeDto> bloodTypes = new ArrayList<>();

        try (Connection conn = dataSource.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {

            while (rs.next()) {
                bloodTypes.add(mapBloodType(rs));
            }
        }
        return bloodTypes;
    }

    // Note: JDBC code is identical for MySQL and PostgreSQL.
    // Only the DataSource/connection URL differs.
}`,
  },
  {
    label: "List with Filter by Rh Factor",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Java - MySQL - Filter Blood Types by Rh Factor
public List<BloodTypeDto> getByRhFactor(String rhFactor) throws SQLException {
    String sql = """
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
        ORDER BY bt.code ASC
        """;

    List<BloodTypeDto> results = new ArrayList<>();
    try (Connection conn = dataSource.getConnection();
         PreparedStatement stmt = conn.prepareStatement(sql)) {

        stmt.setString(1, rhFactor);
        try (ResultSet rs = stmt.executeQuery()) {
            while (rs.next()) {
                results.add(mapBloodType(rs));
            }
        }
    }
    return results;
}

// Usage:
// List<BloodTypeDto> positiveTypes = repository.getByRhFactor("Positive");`,
    postgresql: `// Java - PostgreSQL - Filter Blood Types by Rh Factor
public List<BloodTypeDto> getByRhFactor(String rhFactor) throws SQLException {
    String sql = """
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
        ORDER BY bt.code ASC
        """;

    List<BloodTypeDto> results = new ArrayList<>();
    try (Connection conn = dataSource.getConnection();
         PreparedStatement stmt = conn.prepareStatement(sql)) {

        stmt.setString(1, rhFactor);
        try (ResultSet rs = stmt.executeQuery()) {
            while (rs.next()) {
                results.add(mapBloodType(rs));
            }
        }
    }
    return results;
}

// Note: JDBC uses ? placeholders for both MySQL and PostgreSQL.`,
  },
  {
    label: "List with Filter by Status",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Java - MySQL - Filter Blood Types by Status
public List<BloodTypeDto> getByStatus(String status) throws SQLException {
    String sql = """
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
        ORDER BY bt.code ASC
        """;

    List<BloodTypeDto> results = new ArrayList<>();
    try (Connection conn = dataSource.getConnection();
         PreparedStatement stmt = conn.prepareStatement(sql)) {

        stmt.setString(1, status);
        try (ResultSet rs = stmt.executeQuery()) {
            while (rs.next()) {
                results.add(mapBloodType(rs));
            }
        }
    }
    return results;
}

// Usage:
// List<BloodTypeDto> activeTypes = repository.getByStatus("Active");`,
    postgresql: `// Java - PostgreSQL - Filter Blood Types by Status
public List<BloodTypeDto> getByStatus(String status) throws SQLException {
    String sql = """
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
        ORDER BY bt.code ASC
        """;

    List<BloodTypeDto> results = new ArrayList<>();
    try (Connection conn = dataSource.getConnection();
         PreparedStatement stmt = conn.prepareStatement(sql)) {

        stmt.setString(1, status);
        try (ResultSet rs = stmt.executeQuery()) {
            while (rs.next()) {
                results.add(mapBloodType(rs));
            }
        }
    }
    return results;
}`,
  },
  {
    label: "List with Multi-Filter (Rh Factor + Status + Search)",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Java - MySQL - Advanced Multi-Filter with Pagination
public record BloodTypeFilter(String rhFactor, String status, String searchTerm,
                               int page, int pageSize, String sortBy, String sortOrder) {
    public BloodTypeFilter {
        if (page <= 0) page = 1;
        if (pageSize <= 0) pageSize = 10;
        if (sortBy == null) sortBy = "code";
        if (sortOrder == null) sortOrder = "ASC";
    }
}

public record PagedResult<T>(List<T> items, int totalCount) {}

public PagedResult<BloodTypeDto> getFiltered(BloodTypeFilter filter) throws SQLException {
    List<String> conditions = new ArrayList<>();
    List<Object> params = new ArrayList<>();
    conditions.add("bt.deleted_at IS NULL");

    if (filter.rhFactor() != null) {
        conditions.add("bt.rh_factor = ?");
        params.add(filter.rhFactor());
    }
    if (filter.status() != null) {
        conditions.add("bt.status = ?");
        params.add(filter.status());
    }
    if (filter.searchTerm() != null) {
        conditions.add("(bt.code LIKE ? OR bt.name LIKE ?)");
        params.add("%" + filter.searchTerm() + "%");
        params.add("%" + filter.searchTerm() + "%");
    }

    String where = String.join(" AND ", conditions);
    int offset = (filter.page() - 1) * filter.pageSize();

    // Count query
    String countSql = "SELECT COUNT(DISTINCT bt.id) FROM blood_types bt WHERE " + where;
    int totalCount;
    try (Connection conn = dataSource.getConnection();
         PreparedStatement stmt = conn.prepareStatement(countSql)) {
        for (int i = 0; i < params.size(); i++) stmt.setObject(i + 1, params.get(i));
        try (ResultSet rs = stmt.executeQuery()) {
            rs.next();
            totalCount = rs.getInt(1);
        }
    }

    // Data query with pagination
    String dataSql = String.format("""
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE %s
        GROUP BY bt.id ORDER BY bt.%s %s LIMIT ? OFFSET ?
        """, where, filter.sortBy(), filter.sortOrder());

    List<BloodTypeDto> items = new ArrayList<>();
    try (Connection conn = dataSource.getConnection();
         PreparedStatement stmt = conn.prepareStatement(dataSql)) {
        int idx = 1;
        for (Object p : params) stmt.setObject(idx++, p);
        stmt.setInt(idx++, filter.pageSize());
        stmt.setInt(idx, offset);
        try (ResultSet rs = stmt.executeQuery()) {
            while (rs.next()) items.add(mapBloodType(rs));
        }
    }

    return new PagedResult<>(items, totalCount);
}`,
    postgresql: `// Java - PostgreSQL - Advanced Multi-Filter with Pagination
public record BloodTypeFilter(String rhFactor, String status, String searchTerm,
                               int page, int pageSize, String sortBy, String sortOrder) {
    public BloodTypeFilter {
        if (page <= 0) page = 1;
        if (pageSize <= 0) pageSize = 10;
        if (sortBy == null) sortBy = "code";
        if (sortOrder == null) sortOrder = "ASC";
    }
}

public PagedResult<BloodTypeDto> getFiltered(BloodTypeFilter filter) throws SQLException {
    List<String> conditions = new ArrayList<>();
    List<Object> params = new ArrayList<>();
    conditions.add("bt.deleted_at IS NULL");

    if (filter.rhFactor() != null) {
        conditions.add("bt.rh_factor = ?");
        params.add(filter.rhFactor());
    }
    if (filter.status() != null) {
        conditions.add("bt.status = ?");
        params.add(filter.status());
    }
    if (filter.searchTerm() != null) {
        // PostgreSQL uses ILIKE for case-insensitive search
        conditions.add("(bt.code ILIKE ? OR bt.name ILIKE ?)");
        params.add("%" + filter.searchTerm() + "%");
        params.add("%" + filter.searchTerm() + "%");
    }

    String where = String.join(" AND ", conditions);
    int offset = (filter.page() - 1) * filter.pageSize();

    // Count query
    String countSql = "SELECT COUNT(DISTINCT bt.id) FROM blood_types bt WHERE " + where;
    int totalCount;
    try (Connection conn = dataSource.getConnection();
         PreparedStatement stmt = conn.prepareStatement(countSql)) {
        for (int i = 0; i < params.size(); i++) stmt.setObject(i + 1, params.get(i));
        try (ResultSet rs = stmt.executeQuery()) {
            rs.next();
            totalCount = rs.getInt(1);
        }
    }

    // Data query
    String dataSql = String.format("""
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE %s
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status
        ORDER BY bt.%s %s LIMIT ? OFFSET ?
        """, where, filter.sortBy(), filter.sortOrder());

    List<BloodTypeDto> items = new ArrayList<>();
    try (Connection conn = dataSource.getConnection();
         PreparedStatement stmt = conn.prepareStatement(dataSql)) {
        int idx = 1;
        for (Object p : params) stmt.setObject(idx++, p);
        stmt.setInt(idx++, filter.pageSize());
        stmt.setInt(idx, offset);
        try (ResultSet rs = stmt.executeQuery()) {
            while (rs.next()) items.add(mapBloodType(rs));
        }
    }
    return new PagedResult<>(items, totalCount);
}`,
  },
  {
    label: "List with Filter by Donation Compatibility",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Java - MySQL - Filter Blood Types by Donation Compatibility
public List<BloodTypeDto> getCompatibleRecipients(String donorCode) throws SQLException {
    String sql = """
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
        ORDER BY bt_recv.code ASC
        """;

    List<BloodTypeDto> results = new ArrayList<>();
    try (Connection conn = dataSource.getConnection();
         PreparedStatement stmt = conn.prepareStatement(sql)) {

        stmt.setString(1, donorCode);
        try (ResultSet rs = stmt.executeQuery()) {
            while (rs.next()) results.add(mapBloodType(rs));
        }
    }
    return results;
}

// Usage:
// List<BloodTypeDto> recipients = repository.getCompatibleRecipients("O-");`,
    postgresql: `// Java - PostgreSQL - Filter Blood Types by Donation Compatibility
public List<BloodTypeDto> getCompatibleRecipients(String donorCode) throws SQLException {
    String sql = """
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
        ORDER BY bt_recv.code ASC
        """;

    List<BloodTypeDto> results = new ArrayList<>();
    try (Connection conn = dataSource.getConnection();
         PreparedStatement stmt = conn.prepareStatement(sql)) {

        stmt.setString(1, donorCode);
        try (ResultSet rs = stmt.executeQuery()) {
            while (rs.next()) results.add(mapBloodType(rs));
        }
    }
    return results;
}`,
  },
  {
    label: "List with Filter by Population Percentage Range",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Java - MySQL - Filter Blood Types by Population Percentage Range
public List<BloodTypeDto> getByPopulationRange(double minPercent, double maxPercent) throws SQLException {
    String sql = """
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
        ORDER BY bt.population_percent DESC
        """;

    List<BloodTypeDto> results = new ArrayList<>();
    try (Connection conn = dataSource.getConnection();
         PreparedStatement stmt = conn.prepareStatement(sql)) {

        stmt.setDouble(1, minPercent);
        stmt.setDouble(2, maxPercent);
        try (ResultSet rs = stmt.executeQuery()) {
            while (rs.next()) results.add(mapBloodType(rs));
        }
    }
    return results;
}

// Usage:
// List<BloodTypeDto> common = repository.getByPopulationRange(20.0, 40.0);`,
    postgresql: `// Java - PostgreSQL - Filter Blood Types by Population Percentage Range
public List<BloodTypeDto> getByPopulationRange(double minPercent, double maxPercent) throws SQLException {
    String sql = """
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
        ORDER BY bt.population_percent DESC
        """;

    List<BloodTypeDto> results = new ArrayList<>();
    try (Connection conn = dataSource.getConnection();
         PreparedStatement stmt = conn.prepareStatement(sql)) {

        stmt.setDouble(1, minPercent);
        stmt.setDouble(2, maxPercent);
        try (ResultSet rs = stmt.executeQuery()) {
            while (rs.next()) results.add(mapBloodType(rs));
        }
    }
    return results;
}`,
  },
  {
    label: "Get Blood Type by Code",
    tag: "SELECT",
    tagColor: "#1d4ed8",
    tagBg: "#eff6ff",
    category: "crud",
    mysql: `// Java - MySQL - Get Single Blood Type by Code
public BloodTypeDto getByCode(String code) throws SQLException {
    String sql = """
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               bt.created_at, bt.updated_at,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.code = ? AND bt.deleted_at IS NULL
        GROUP BY bt.id
        """;

    try (Connection conn = dataSource.getConnection();
         PreparedStatement stmt = conn.prepareStatement(sql)) {

        stmt.setString(1, code);
        try (ResultSet rs = stmt.executeQuery()) {
            return rs.next() ? mapBloodType(rs) : null;
        }
    }
}

// Usage:
// BloodTypeDto bloodType = repository.getByCode("A+");`,
    postgresql: `// Java - PostgreSQL - Get Single Blood Type by Code
public BloodTypeDto getByCode(String code) throws SQLException {
    String sql = """
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               bt.created_at, bt.updated_at,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.code = ? AND bt.deleted_at IS NULL
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status,
                 bt.created_at, bt.updated_at
        """;

    try (Connection conn = dataSource.getConnection();
         PreparedStatement stmt = conn.prepareStatement(sql)) {
        stmt.setString(1, code);
        try (ResultSet rs = stmt.executeQuery()) {
            return rs.next() ? mapBloodType(rs) : null;
        }
    }
}`,
  },
  {
    label: "Insert New Blood Type",
    tag: "INSERT",
    tagColor: "#bb4d00",
    tagBg: "#fef3c6",
    category: "crud",
    mysql: `// Java - MySQL - Insert New Blood Type
public int insertBloodType(String code, String name, String rhFactor,
                            double populationPercent, String status) throws SQLException {
    try (Connection conn = dataSource.getConnection()) {
        // Validate unique code
        String checkSql = "SELECT COUNT(*) FROM blood_types WHERE code = ? AND deleted_at IS NULL";
        try (PreparedStatement check = conn.prepareStatement(checkSql)) {
            check.setString(1, code);
            try (ResultSet rs = check.executeQuery()) {
                rs.next();
                if (rs.getInt(1) > 0)
                    throw new IllegalArgumentException("Blood type '" + code + "' already exists.");
            }
        }

        String sql = """
            INSERT INTO blood_types
                (code, name, rh_factor, population_percent, status, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, NOW(), NOW())
            """;

        try (PreparedStatement stmt = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            stmt.setString(1, code);
            stmt.setString(2, name);
            stmt.setString(3, rhFactor);
            stmt.setDouble(4, populationPercent);
            stmt.setString(5, status);
            stmt.executeUpdate();

            try (ResultSet keys = stmt.getGeneratedKeys()) {
                keys.next();
                return keys.getInt(1);
            }
        }
    }
}

// Usage:
// int newId = repository.insertBloodType("A+", "A Positive", "Positive", 25.50, "Active");`,
    postgresql: `// Java - PostgreSQL - Insert New Blood Type
public int insertBloodType(String code, String name, String rhFactor,
                            double populationPercent, String status) throws SQLException {
    try (Connection conn = dataSource.getConnection()) {
        // Validate unique code
        String checkSql = "SELECT COUNT(*) FROM blood_types WHERE code = ? AND deleted_at IS NULL";
        try (PreparedStatement check = conn.prepareStatement(checkSql)) {
            check.setString(1, code);
            try (ResultSet rs = check.executeQuery()) {
                rs.next();
                if (rs.getInt(1) > 0)
                    throw new IllegalArgumentException("Blood type '" + code + "' already exists.");
            }
        }

        String sql = """
            INSERT INTO blood_types
                (code, name, rh_factor, population_percent, status, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, NOW(), NOW())
            RETURNING id
            """;

        try (PreparedStatement stmt = conn.prepareStatement(sql)) {
            stmt.setString(1, code);
            stmt.setString(2, name);
            stmt.setString(3, rhFactor);
            stmt.setDouble(4, populationPercent);
            stmt.setString(5, status);

            try (ResultSet rs = stmt.executeQuery()) {
                rs.next();
                return rs.getInt("id");
            }
        }
    }
}`,
  },
  {
    label: "Update Blood Type",
    tag: "UPDATE",
    tagColor: "#7c3aed",
    tagBg: "#f5f3ff",
    category: "crud",
    mysql: `// Java - MySQL - Update Blood Type
public boolean updateBloodType(int id, Map<String, Object> updates) throws SQLException {
    Set<String> allowed = Set.of("code", "name", "rh_factor", "population_percent", "status");
    List<String> setClauses = new ArrayList<>();
    List<Object> params = new ArrayList<>();

    for (var entry : updates.entrySet()) {
        if (allowed.contains(entry.getKey()) && entry.getValue() != null) {
            setClauses.add(entry.getKey() + " = ?");
            params.add(entry.getValue());
        }
    }

    if (setClauses.isEmpty()) return false;
    setClauses.add("updated_at = NOW()");
    params.add(id);

    String sql = "UPDATE blood_types SET " + String.join(", ", setClauses) +
                 " WHERE id = ? AND deleted_at IS NULL";

    try (Connection conn = dataSource.getConnection();
         PreparedStatement stmt = conn.prepareStatement(sql)) {
        for (int i = 0; i < params.size(); i++) stmt.setObject(i + 1, params.get(i));
        return stmt.executeUpdate() > 0;
    }
}

// Usage:
// boolean updated = repository.updateBloodType(1, Map.of(
//     "name", "A Positive (Updated)", "population_percent", 26.00));`,
    postgresql: `// Java - PostgreSQL - Update Blood Type
public boolean updateBloodType(int id, Map<String, Object> updates) throws SQLException {
    Set<String> allowed = Set.of("code", "name", "rh_factor", "population_percent", "status");
    List<String> setClauses = new ArrayList<>();
    List<Object> params = new ArrayList<>();

    for (var entry : updates.entrySet()) {
        if (allowed.contains(entry.getKey()) && entry.getValue() != null) {
            setClauses.add(entry.getKey() + " = ?");
            params.add(entry.getValue());
        }
    }

    if (setClauses.isEmpty()) return false;
    setClauses.add("updated_at = NOW()");
    params.add(id);

    String sql = "UPDATE blood_types SET " + String.join(", ", setClauses) +
                 " WHERE id = ? AND deleted_at IS NULL RETURNING id";

    try (Connection conn = dataSource.getConnection();
         PreparedStatement stmt = conn.prepareStatement(sql)) {
        for (int i = 0; i < params.size(); i++) stmt.setObject(i + 1, params.get(i));
        try (ResultSet rs = stmt.executeQuery()) {
            return rs.next();
        }
    }
}`,
  },
  {
    label: "Delete Blood Type (Soft Delete)",
    tag: "DELETE",
    tagColor: "#e53935",
    tagBg: "#fef2f2",
    category: "crud",
    mysql: `// Java - MySQL - Soft Delete Blood Type
public boolean softDeleteBloodType(int id) throws SQLException {
    try (Connection conn = dataSource.getConnection()) {
        conn.setAutoCommit(false);
        try {
            // Check for linked records
            String checkSql = """
                SELECT
                    (SELECT COUNT(*) FROM drivers WHERE blood_type_id = ?) AS driver_count,
                    (SELECT COUNT(*) FROM customers WHERE blood_type_id = ?) AS customer_count
                """;
            try (PreparedStatement check = conn.prepareStatement(checkSql)) {
                check.setInt(1, id);
                check.setInt(2, id);
                try (ResultSet rs = check.executeQuery()) {
                    rs.next();
                    int drivers = rs.getInt("driver_count");
                    int customers = rs.getInt("customer_count");
                    if (drivers > 0 || customers > 0)
                        throw new RuntimeException("Cannot delete: " + drivers +
                            " drivers and " + customers + " customers linked.");
                }
            }

            // Soft delete compatibility records
            try (PreparedStatement stmt = conn.prepareStatement(
                "UPDATE blood_type_compatibility SET deleted_at = NOW() WHERE donor_blood_type_id = ? OR receiver_blood_type_id = ?")) {
                stmt.setInt(1, id); stmt.setInt(2, id);
                stmt.executeUpdate();
            }

            // Soft delete the blood type
            try (PreparedStatement stmt = conn.prepareStatement(
                "UPDATE blood_types SET deleted_at = NOW(), updated_at = NOW() WHERE id = ? AND deleted_at IS NULL")) {
                stmt.setInt(1, id);
                int affected = stmt.executeUpdate();
                conn.commit();
                return affected > 0;
            }
        } catch (Exception e) {
            conn.rollback();
            throw e;
        }
    }
}

// Usage:
// boolean deleted = repository.softDeleteBloodType(1);`,
    postgresql: `// Java - PostgreSQL - Soft Delete Blood Type
public boolean softDeleteBloodType(int id) throws SQLException {
    try (Connection conn = dataSource.getConnection()) {
        conn.setAutoCommit(false);
        try {
            // Check for linked records
            String checkSql = """
                SELECT
                    (SELECT COUNT(*) FROM drivers WHERE blood_type_id = ?) AS driver_count,
                    (SELECT COUNT(*) FROM customers WHERE blood_type_id = ?) AS customer_count
                """;
            try (PreparedStatement check = conn.prepareStatement(checkSql)) {
                check.setInt(1, id);
                check.setInt(2, id);
                try (ResultSet rs = check.executeQuery()) {
                    rs.next();
                    int drivers = rs.getInt("driver_count");
                    int customers = rs.getInt("customer_count");
                    if (drivers > 0 || customers > 0)
                        throw new RuntimeException("Cannot delete: " + drivers +
                            " drivers and " + customers + " customers linked.");
                }
            }

            // Soft delete compatibility records
            try (PreparedStatement stmt = conn.prepareStatement(
                "UPDATE blood_type_compatibility SET deleted_at = NOW() WHERE donor_blood_type_id = ? OR receiver_blood_type_id = ?")) {
                stmt.setInt(1, id); stmt.setInt(2, id);
                stmt.executeUpdate();
            }

            // Soft delete the blood type
            try (PreparedStatement stmt = conn.prepareStatement(
                "UPDATE blood_types SET deleted_at = NOW(), updated_at = NOW() WHERE id = ? AND deleted_at IS NULL RETURNING id")) {
                stmt.setInt(1, id);
                try (ResultSet rs = stmt.executeQuery()) {
                    conn.commit();
                    return rs.next();
                }
            }
        } catch (Exception e) {
            conn.rollback();
            throw e;
        }
    }
}`,
  },
  {
    label: "Delete Blood Type (Hard Delete)",
    tag: "DELETE",
    tagColor: "#e53935",
    tagBg: "#fef2f2",
    category: "crud",
    mysql: `// Java - MySQL - Hard Delete Blood Type (Permanent)
public boolean hardDeleteBloodType(int id) throws SQLException {
    try (Connection conn = dataSource.getConnection()) {
        conn.setAutoCommit(false);
        try {
            String[][] cascadeOps = {
                {"DELETE FROM blood_type_compatibility WHERE donor_blood_type_id = ? OR receiver_blood_type_id = ?"},
                {"DELETE FROM blood_type_donations WHERE blood_type_id = ? OR can_donate_to_id = ?"},
                {"DELETE FROM blood_type_acceptances WHERE blood_type_id = ? OR can_accept_from_id = ?"},
                {"UPDATE drivers SET blood_type_id = NULL WHERE blood_type_id = ?"},
                {"UPDATE customers SET blood_type_id = NULL WHERE blood_type_id = ?"},
            };

            for (String[] op : cascadeOps) {
                try (PreparedStatement stmt = conn.prepareStatement(op[0])) {
                    stmt.setInt(1, id);
                    if (op[0].contains("OR")) stmt.setInt(2, id);
                    stmt.executeUpdate();
                }
            }

            try (PreparedStatement stmt = conn.prepareStatement("DELETE FROM blood_types WHERE id = ?")) {
                stmt.setInt(1, id);
                int affected = stmt.executeUpdate();
                conn.commit();
                return affected > 0;
            }
        } catch (Exception e) {
            conn.rollback();
            throw e;
        }
    }
}

// Usage:
// boolean deleted = repository.hardDeleteBloodType(1);`,
    postgresql: `// Java - PostgreSQL - Hard Delete Blood Type (Permanent)
public boolean hardDeleteBloodType(int id) throws SQLException {
    try (Connection conn = dataSource.getConnection()) {
        conn.setAutoCommit(false);
        try {
            String[][] cascadeOps = {
                {"DELETE FROM blood_type_compatibility WHERE donor_blood_type_id = ? OR receiver_blood_type_id = ?"},
                {"DELETE FROM blood_type_donations WHERE blood_type_id = ? OR can_donate_to_id = ?"},
                {"DELETE FROM blood_type_acceptances WHERE blood_type_id = ? OR can_accept_from_id = ?"},
                {"UPDATE drivers SET blood_type_id = NULL WHERE blood_type_id = ?"},
                {"UPDATE customers SET blood_type_id = NULL WHERE blood_type_id = ?"},
            };

            for (String[] op : cascadeOps) {
                try (PreparedStatement stmt = conn.prepareStatement(op[0])) {
                    stmt.setInt(1, id);
                    if (op[0].contains("OR")) stmt.setInt(2, id);
                    stmt.executeUpdate();
                }
            }

            try (PreparedStatement stmt = conn.prepareStatement("DELETE FROM blood_types WHERE id = ?")) {
                stmt.setInt(1, id);
                int affected = stmt.executeUpdate();
                conn.commit();
                return affected > 0;
            }
        } catch (Exception e) {
            conn.rollback();
            throw e;
        }
    }
}`,
  },
];

export function BloodTypeJavaQueries() {
  return <BloodTypeQueryPage lang={lang} queries={queries} />;
}
