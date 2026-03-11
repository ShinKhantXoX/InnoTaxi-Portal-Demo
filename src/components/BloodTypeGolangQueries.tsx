import { BloodTypeQueryPage, type QueryItem, type LangConfig } from "./BloodTypeQueryPage";

const lang: LangConfig = {
  key: "golang",
  label: "Golang",
  shortLabel: "Go",
  color: "#00add8",
  bg: "#ecfeff",
  fileName: "blood_type_repository.go",
  subtitle: "database/sql with go-sql-driver/mysql & lib/pq",
};

const queries: QueryItem[] = [
  {
    label: "Get All Blood Types",
    tag: "SELECT",
    tagColor: "#1d4ed8",
    tagBg: "#eff6ff",
    category: "all",
    mysql: `// Golang - MySQL (using database/sql + go-sql-driver/mysql)
// Get All Blood Types with Driver & Customer counts
package repository

import (
    "context"
    "database/sql"
    _ "github.com/go-sql-driver/mysql"
)

type BloodType struct {
    ID                int
    Code              string
    Name              string
    RhFactor          string
    PopulationPercent float64
    Status            string
    DriverCount       int
    CustomerCount     int
}

type BloodTypeRepository struct {
    db *sql.DB
}

func NewBloodTypeRepository(db *sql.DB) *BloodTypeRepository {
    return &BloodTypeRepository{db: db}
}

func (r *BloodTypeRepository) GetAll(ctx context.Context) ([]BloodType, error) {
    query := \`
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.deleted_at IS NULL
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status
        ORDER BY bt.code ASC\`

    rows, err := r.db.QueryContext(ctx, query)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    var bloodTypes []BloodType
    for rows.Next() {
        var bt BloodType
        if err := rows.Scan(&bt.ID, &bt.Code, &bt.Name, &bt.RhFactor,
            &bt.PopulationPercent, &bt.Status,
            &bt.DriverCount, &bt.CustomerCount); err != nil {
            return nil, err
        }
        bloodTypes = append(bloodTypes, bt)
    }
    return bloodTypes, rows.Err()
}`,
    postgresql: `// Golang - PostgreSQL (using database/sql + lib/pq)
// Get All Blood Types with Driver & Customer counts
package repository

import (
    "context"
    "database/sql"
    _ "github.com/lib/pq"
)

type BloodType struct {
    ID                int
    Code              string
    Name              string
    RhFactor          string
    PopulationPercent float64
    Status            string
    DriverCount       int
    CustomerCount     int
}

type BloodTypeRepository struct {
    db *sql.DB
}

func NewBloodTypeRepository(db *sql.DB) *BloodTypeRepository {
    return &BloodTypeRepository{db: db}
}

func (r *BloodTypeRepository) GetAll(ctx context.Context) ([]BloodType, error) {
    query := \`
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.deleted_at IS NULL
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status
        ORDER BY bt.code ASC\`

    rows, err := r.db.QueryContext(ctx, query)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    var bloodTypes []BloodType
    for rows.Next() {
        var bt BloodType
        if err := rows.Scan(&bt.ID, &bt.Code, &bt.Name, &bt.RhFactor,
            &bt.PopulationPercent, &bt.Status,
            &bt.DriverCount, &bt.CustomerCount); err != nil {
            return nil, err
        }
        bloodTypes = append(bloodTypes, bt)
    }
    return bloodTypes, rows.Err()
}

// Note: Go's database/sql uses the same interface for both MySQL and PostgreSQL.
// Only the driver import and connection string differ.`,
  },
  {
    label: "List with Filter by Rh Factor",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Golang - MySQL - Filter Blood Types by Rh Factor
func (r *BloodTypeRepository) GetByRhFactor(ctx context.Context, rhFactor string) ([]BloodType, error) {
    query := \`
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
        ORDER BY bt.code ASC\`

    rows, err := r.db.QueryContext(ctx, query, rhFactor)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    var results []BloodType
    for rows.Next() {
        var bt BloodType
        if err := rows.Scan(&bt.ID, &bt.Code, &bt.Name, &bt.RhFactor,
            &bt.PopulationPercent, &bt.Status,
            &bt.DriverCount, &bt.CustomerCount); err != nil {
            return nil, err
        }
        results = append(results, bt)
    }
    return results, rows.Err()
}

// Usage:
// positiveTypes, err := repo.GetByRhFactor(ctx, "Positive")`,
    postgresql: `// Golang - PostgreSQL - Filter Blood Types by Rh Factor
func (r *BloodTypeRepository) GetByRhFactor(ctx context.Context, rhFactor string) ([]BloodType, error) {
    query := \`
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
        ORDER BY bt.code ASC\`

    rows, err := r.db.QueryContext(ctx, query, rhFactor)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    var results []BloodType
    for rows.Next() {
        var bt BloodType
        if err := rows.Scan(&bt.ID, &bt.Code, &bt.Name, &bt.RhFactor,
            &bt.PopulationPercent, &bt.Status,
            &bt.DriverCount, &bt.CustomerCount); err != nil {
            return nil, err
        }
        results = append(results, bt)
    }
    return results, rows.Err()
}

// Note: PostgreSQL uses $1, $2, etc. for parameter placeholders.`,
  },
  {
    label: "List with Filter by Status",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Golang - MySQL - Filter Blood Types by Status
func (r *BloodTypeRepository) GetByStatus(ctx context.Context, status string) ([]BloodType, error) {
    query := \`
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
        ORDER BY bt.code ASC\`

    rows, err := r.db.QueryContext(ctx, query, status)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    return scanBloodTypes(rows)
}

// Usage:
// activeTypes, err := repo.GetByStatus(ctx, "Active")`,
    postgresql: `// Golang - PostgreSQL - Filter Blood Types by Status
func (r *BloodTypeRepository) GetByStatus(ctx context.Context, status string) ([]BloodType, error) {
    query := \`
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
        ORDER BY bt.code ASC\`

    rows, err := r.db.QueryContext(ctx, query, status)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    return scanBloodTypes(rows)
}`,
  },
  {
    label: "List with Multi-Filter (Rh Factor + Status + Search)",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Golang - MySQL - Advanced Multi-Filter with Pagination
import "fmt"

type BloodTypeFilter struct {
    RhFactor   *string
    Status     *string
    SearchTerm *string
    Page       int
    PageSize   int
    SortBy     string
    SortOrder  string
}

type PagedResult struct {
    Items      []BloodType
    TotalCount int
}

func (r *BloodTypeRepository) GetFiltered(ctx context.Context, f BloodTypeFilter) (*PagedResult, error) {
    conditions := []string{"bt.deleted_at IS NULL"}
    args := []interface{}{}

    if f.RhFactor != nil {
        conditions = append(conditions, "bt.rh_factor = ?")
        args = append(args, *f.RhFactor)
    }
    if f.Status != nil {
        conditions = append(conditions, "bt.status = ?")
        args = append(args, *f.Status)
    }
    if f.SearchTerm != nil {
        conditions = append(conditions, "(bt.code LIKE ? OR bt.name LIKE ?)")
        search := "%" + *f.SearchTerm + "%"
        args = append(args, search, search)
    }

    where := "WHERE " + joinStrings(conditions, " AND ")
    offset := (f.Page - 1) * f.PageSize

    // Count query
    countSQL := "SELECT COUNT(DISTINCT bt.id) FROM blood_types bt " + where
    var totalCount int
    if err := r.db.QueryRowContext(ctx, countSQL, args...).Scan(&totalCount); err != nil {
        return nil, err
    }

    // Data query with pagination
    dataSQL := fmt.Sprintf(\`
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        %s
        GROUP BY bt.id ORDER BY bt.%s %s
        LIMIT ? OFFSET ?\`, where, f.SortBy, f.SortOrder)

    dataArgs := append(args, f.PageSize, offset)
    rows, err := r.db.QueryContext(ctx, dataSQL, dataArgs...)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    items, err := scanBloodTypes(rows)
    if err != nil {
        return nil, err
    }
    return &PagedResult{Items: items, TotalCount: totalCount}, nil
}`,
    postgresql: `// Golang - PostgreSQL - Advanced Multi-Filter with Pagination
import "fmt"

type BloodTypeFilter struct {
    RhFactor   *string
    Status     *string
    SearchTerm *string
    Page       int
    PageSize   int
    SortBy     string
    SortOrder  string
}

func (r *BloodTypeRepository) GetFiltered(ctx context.Context, f BloodTypeFilter) (*PagedResult, error) {
    conditions := []string{"bt.deleted_at IS NULL"}
    args := []interface{}{}
    paramIdx := 1

    if f.RhFactor != nil {
        conditions = append(conditions, fmt.Sprintf("bt.rh_factor = $%d", paramIdx))
        args = append(args, *f.RhFactor)
        paramIdx++
    }
    if f.Status != nil {
        conditions = append(conditions, fmt.Sprintf("bt.status = $%d", paramIdx))
        args = append(args, *f.Status)
        paramIdx++
    }
    if f.SearchTerm != nil {
        conditions = append(conditions, fmt.Sprintf("(bt.code ILIKE $%d OR bt.name ILIKE $%d)", paramIdx, paramIdx))
        args = append(args, "%"+*f.SearchTerm+"%")
        paramIdx++
    }

    where := "WHERE " + joinStrings(conditions, " AND ")
    offset := (f.Page - 1) * f.PageSize

    // Count query
    countSQL := "SELECT COUNT(DISTINCT bt.id) FROM blood_types bt " + where
    var totalCount int
    if err := r.db.QueryRowContext(ctx, countSQL, args...).Scan(&totalCount); err != nil {
        return nil, err
    }

    // Data query with pagination
    dataSQL := fmt.Sprintf(\`
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        %s
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status
        ORDER BY bt.%s %s
        LIMIT $%d OFFSET $%d\`, where, f.SortBy, f.SortOrder, paramIdx, paramIdx+1)

    dataArgs := append(args, f.PageSize, offset)
    rows, err := r.db.QueryContext(ctx, dataSQL, dataArgs...)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    items, err := scanBloodTypes(rows)
    if err != nil {
        return nil, err
    }
    return &PagedResult{Items: items, TotalCount: totalCount}, nil
}`,
  },
  {
    label: "List with Filter by Donation Compatibility",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Golang - MySQL - Filter Blood Types by Donation Compatibility
func (r *BloodTypeRepository) GetCompatibleRecipients(ctx context.Context, donorCode string) ([]BloodType, error) {
    query := \`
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
        ORDER BY bt_recv.code ASC\`

    rows, err := r.db.QueryContext(ctx, query, donorCode)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    return scanBloodTypes(rows)
}

// Usage:
// recipients, err := repo.GetCompatibleRecipients(ctx, "O-")`,
    postgresql: `// Golang - PostgreSQL - Filter Blood Types by Donation Compatibility
func (r *BloodTypeRepository) GetCompatibleRecipients(ctx context.Context, donorCode string) ([]BloodType, error) {
    query := \`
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
        ORDER BY bt_recv.code ASC\`

    rows, err := r.db.QueryContext(ctx, query, donorCode)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    return scanBloodTypes(rows)
}`,
  },
  {
    label: "List with Filter by Population Percentage Range",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Golang - MySQL - Filter Blood Types by Population Percentage Range
func (r *BloodTypeRepository) GetByPopulationRange(ctx context.Context, minPct, maxPct float64) ([]BloodType, error) {
    query := \`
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
        ORDER BY bt.population_percent DESC\`

    rows, err := r.db.QueryContext(ctx, query, minPct, maxPct)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    return scanBloodTypes(rows)
}

// Usage:
// common, err := repo.GetByPopulationRange(ctx, 20.0, 40.0)
// rare, err := repo.GetByPopulationRange(ctx, 0.0, 5.0)`,
    postgresql: `// Golang - PostgreSQL - Filter Blood Types by Population Percentage Range
func (r *BloodTypeRepository) GetByPopulationRange(ctx context.Context, minPct, maxPct float64) ([]BloodType, error) {
    query := \`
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
        ORDER BY bt.population_percent DESC\`

    rows, err := r.db.QueryContext(ctx, query, minPct, maxPct)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    return scanBloodTypes(rows)
}`,
  },
  {
    label: "Get Blood Type by Code",
    tag: "SELECT",
    tagColor: "#1d4ed8",
    tagBg: "#eff6ff",
    category: "crud",
    mysql: `// Golang - MySQL - Get Single Blood Type by Code
func (r *BloodTypeRepository) GetByCode(ctx context.Context, code string) (*BloodType, error) {
    query := \`
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.code = ? AND bt.deleted_at IS NULL
        GROUP BY bt.id\`

    var bt BloodType
    err := r.db.QueryRowContext(ctx, query, code).Scan(
        &bt.ID, &bt.Code, &bt.Name, &bt.RhFactor,
        &bt.PopulationPercent, &bt.Status,
        &bt.DriverCount, &bt.CustomerCount,
    )

    if err == sql.ErrNoRows {
        return nil, nil
    }
    if err != nil {
        return nil, err
    }
    return &bt, nil
}

// Usage:
// bt, err := repo.GetByCode(ctx, "A+")`,
    postgresql: `// Golang - PostgreSQL - Get Single Blood Type by Code
func (r *BloodTypeRepository) GetByCode(ctx context.Context, code string) (*BloodType, error) {
    query := \`
        SELECT bt.id, bt.code, bt.name, bt.rh_factor,
               bt.population_percent, bt.status,
               COUNT(DISTINCT d.id) AS driver_count,
               COUNT(DISTINCT c.id) AS customer_count
        FROM blood_types bt
        LEFT JOIN drivers d ON d.blood_type_id = bt.id
        LEFT JOIN customers c ON c.blood_type_id = bt.id
        WHERE bt.code = $1 AND bt.deleted_at IS NULL
        GROUP BY bt.id, bt.code, bt.name, bt.rh_factor,
                 bt.population_percent, bt.status\`

    var bt BloodType
    err := r.db.QueryRowContext(ctx, query, code).Scan(
        &bt.ID, &bt.Code, &bt.Name, &bt.RhFactor,
        &bt.PopulationPercent, &bt.Status,
        &bt.DriverCount, &bt.CustomerCount,
    )

    if err == sql.ErrNoRows {
        return nil, nil
    }
    if err != nil {
        return nil, err
    }
    return &bt, nil
}`,
  },
  {
    label: "Insert New Blood Type",
    tag: "INSERT",
    tagColor: "#bb4d00",
    tagBg: "#fef3c6",
    category: "crud",
    mysql: `// Golang - MySQL - Insert New Blood Type
import "errors"

func (r *BloodTypeRepository) Insert(ctx context.Context, code, name, rhFactor string,
    populationPercent float64, status string) (int64, error) {

    // Validate unique code
    var count int
    err := r.db.QueryRowContext(ctx,
        "SELECT COUNT(*) FROM blood_types WHERE code = ? AND deleted_at IS NULL",
        code).Scan(&count)
    if err != nil {
        return 0, err
    }
    if count > 0 {
        return 0, errors.New("blood type with code '" + code + "' already exists")
    }

    query := \`
        INSERT INTO blood_types
            (code, name, rh_factor, population_percent, status, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, NOW(), NOW())\`

    result, err := r.db.ExecContext(ctx, query, code, name, rhFactor, populationPercent, status)
    if err != nil {
        return 0, err
    }

    return result.LastInsertId()
}

// Usage:
// newID, err := repo.Insert(ctx, "A+", "A Positive", "Positive", 25.50, "Active")`,
    postgresql: `// Golang - PostgreSQL - Insert New Blood Type
import "errors"

func (r *BloodTypeRepository) Insert(ctx context.Context, code, name, rhFactor string,
    populationPercent float64, status string) (int, error) {

    // Validate unique code
    var count int
    err := r.db.QueryRowContext(ctx,
        "SELECT COUNT(*) FROM blood_types WHERE code = $1 AND deleted_at IS NULL",
        code).Scan(&count)
    if err != nil {
        return 0, err
    }
    if count > 0 {
        return 0, errors.New("blood type with code '" + code + "' already exists")
    }

    query := \`
        INSERT INTO blood_types
            (code, name, rh_factor, population_percent, status, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, NOW(), NOW())
        RETURNING id\`

    var newID int
    err = r.db.QueryRowContext(ctx, query, code, name, rhFactor, populationPercent, status).Scan(&newID)
    if err != nil {
        return 0, err
    }
    return newID, nil
}`,
  },
  {
    label: "Update Blood Type",
    tag: "UPDATE",
    tagColor: "#7c3aed",
    tagBg: "#f5f3ff",
    category: "crud",
    mysql: `// Golang - MySQL - Update Blood Type
import "strings"

type UpdateBloodTypeInput struct {
    Code              *string
    Name              *string
    RhFactor          *string
    PopulationPercent *float64
    Status            *string
}

func (r *BloodTypeRepository) Update(ctx context.Context, id int, input UpdateBloodTypeInput) (bool, error) {
    setClauses := []string{}
    args := []interface{}{}

    if input.Code != nil { setClauses = append(setClauses, "code = ?"); args = append(args, *input.Code) }
    if input.Name != nil { setClauses = append(setClauses, "name = ?"); args = append(args, *input.Name) }
    if input.RhFactor != nil { setClauses = append(setClauses, "rh_factor = ?"); args = append(args, *input.RhFactor) }
    if input.PopulationPercent != nil { setClauses = append(setClauses, "population_percent = ?"); args = append(args, *input.PopulationPercent) }
    if input.Status != nil { setClauses = append(setClauses, "status = ?"); args = append(args, *input.Status) }

    if len(setClauses) == 0 {
        return false, nil
    }

    setClauses = append(setClauses, "updated_at = NOW()")
    args = append(args, id)

    query := "UPDATE blood_types SET " + strings.Join(setClauses, ", ") +
        " WHERE id = ? AND deleted_at IS NULL"

    result, err := r.db.ExecContext(ctx, query, args...)
    if err != nil {
        return false, err
    }

    affected, err := result.RowsAffected()
    return affected > 0, err
}

// Usage:
// name := "A Positive (Updated)"
// updated, err := repo.Update(ctx, 1, UpdateBloodTypeInput{Name: &name})`,
    postgresql: `// Golang - PostgreSQL - Update Blood Type
import (
    "fmt"
    "strings"
)

func (r *BloodTypeRepository) Update(ctx context.Context, id int, input UpdateBloodTypeInput) (bool, error) {
    setClauses := []string{}
    args := []interface{}{id} // $1 = id
    paramIdx := 2

    if input.Code != nil {
        setClauses = append(setClauses, fmt.Sprintf("code = $%d", paramIdx)); args = append(args, *input.Code); paramIdx++
    }
    if input.Name != nil {
        setClauses = append(setClauses, fmt.Sprintf("name = $%d", paramIdx)); args = append(args, *input.Name); paramIdx++
    }
    if input.RhFactor != nil {
        setClauses = append(setClauses, fmt.Sprintf("rh_factor = $%d", paramIdx)); args = append(args, *input.RhFactor); paramIdx++
    }
    if input.PopulationPercent != nil {
        setClauses = append(setClauses, fmt.Sprintf("population_percent = $%d", paramIdx)); args = append(args, *input.PopulationPercent); paramIdx++
    }
    if input.Status != nil {
        setClauses = append(setClauses, fmt.Sprintf("status = $%d", paramIdx)); args = append(args, *input.Status); paramIdx++
    }

    if len(setClauses) == 0 {
        return false, nil
    }

    setClauses = append(setClauses, "updated_at = NOW()")

    query := "UPDATE blood_types SET " + strings.Join(setClauses, ", ") +
        " WHERE id = $1 AND deleted_at IS NULL RETURNING id"

    var returnedID int
    err := r.db.QueryRowContext(ctx, query, args...).Scan(&returnedID)
    if err == sql.ErrNoRows {
        return false, nil
    }
    return err == nil, err
}`,
  },
  {
    label: "Delete Blood Type (Soft Delete)",
    tag: "DELETE",
    tagColor: "#e53935",
    tagBg: "#fef2f2",
    category: "crud",
    mysql: `// Golang - MySQL - Soft Delete Blood Type
func (r *BloodTypeRepository) SoftDelete(ctx context.Context, id int) (bool, error) {
    tx, err := r.db.BeginTx(ctx, nil)
    if err != nil {
        return false, err
    }
    defer tx.Rollback()

    // Check for linked records
    var driverCount, customerCount int
    err = tx.QueryRowContext(ctx, \`
        SELECT
            (SELECT COUNT(*) FROM drivers WHERE blood_type_id = ?) AS dc,
            (SELECT COUNT(*) FROM customers WHERE blood_type_id = ?) AS cc\`,
        id, id).Scan(&driverCount, &customerCount)
    if err != nil {
        return false, err
    }

    if driverCount > 0 || customerCount > 0 {
        return false, fmt.Errorf("cannot delete: %d drivers and %d customers linked", driverCount, customerCount)
    }

    // Soft delete compatibility records
    _, err = tx.ExecContext(ctx,
        "UPDATE blood_type_compatibility SET deleted_at = NOW() WHERE donor_blood_type_id = ? OR receiver_blood_type_id = ?",
        id, id)
    if err != nil {
        return false, err
    }

    // Soft delete the blood type
    result, err := tx.ExecContext(ctx,
        "UPDATE blood_types SET deleted_at = NOW(), updated_at = NOW() WHERE id = ? AND deleted_at IS NULL",
        id)
    if err != nil {
        return false, err
    }

    affected, _ := result.RowsAffected()
    return affected > 0, tx.Commit()
}

// Usage:
// deleted, err := repo.SoftDelete(ctx, 1)`,
    postgresql: `// Golang - PostgreSQL - Soft Delete Blood Type
func (r *BloodTypeRepository) SoftDelete(ctx context.Context, id int) (bool, error) {
    tx, err := r.db.BeginTx(ctx, nil)
    if err != nil {
        return false, err
    }
    defer tx.Rollback()

    // Check for linked records
    var driverCount, customerCount int
    err = tx.QueryRowContext(ctx, \`
        SELECT
            (SELECT COUNT(*) FROM drivers WHERE blood_type_id = $1) AS dc,
            (SELECT COUNT(*) FROM customers WHERE blood_type_id = $1) AS cc\`,
        id).Scan(&driverCount, &customerCount)
    if err != nil {
        return false, err
    }

    if driverCount > 0 || customerCount > 0 {
        return false, fmt.Errorf("cannot delete: %d drivers and %d customers linked", driverCount, customerCount)
    }

    // Soft delete compatibility records
    _, err = tx.ExecContext(ctx,
        "UPDATE blood_type_compatibility SET deleted_at = NOW() WHERE donor_blood_type_id = $1 OR receiver_blood_type_id = $1",
        id)
    if err != nil {
        return false, err
    }

    // Soft delete the blood type
    var returnedID int
    err = tx.QueryRowContext(ctx,
        "UPDATE blood_types SET deleted_at = NOW(), updated_at = NOW() WHERE id = $1 AND deleted_at IS NULL RETURNING id",
        id).Scan(&returnedID)

    if err == sql.ErrNoRows {
        return false, tx.Commit()
    }
    if err != nil {
        return false, err
    }
    return true, tx.Commit()
}`,
  },
  {
    label: "Delete Blood Type (Hard Delete)",
    tag: "DELETE",
    tagColor: "#e53935",
    tagBg: "#fef2f2",
    category: "crud",
    mysql: `// Golang - MySQL - Hard Delete Blood Type (Permanent)
func (r *BloodTypeRepository) HardDelete(ctx context.Context, id int) (bool, error) {
    tx, err := r.db.BeginTx(ctx, nil)
    if err != nil {
        return false, err
    }
    defer tx.Rollback()

    cascadeOps := []struct{ sql string; twoParams bool }{
        {"DELETE FROM blood_type_compatibility WHERE donor_blood_type_id = ? OR receiver_blood_type_id = ?", true},
        {"DELETE FROM blood_type_donations WHERE blood_type_id = ? OR can_donate_to_id = ?", true},
        {"DELETE FROM blood_type_acceptances WHERE blood_type_id = ? OR can_accept_from_id = ?", true},
        {"UPDATE drivers SET blood_type_id = NULL WHERE blood_type_id = ?", false},
        {"UPDATE customers SET blood_type_id = NULL WHERE blood_type_id = ?", false},
    }

    for _, op := range cascadeOps {
        if op.twoParams {
            _, err = tx.ExecContext(ctx, op.sql, id, id)
        } else {
            _, err = tx.ExecContext(ctx, op.sql, id)
        }
        if err != nil {
            return false, err
        }
    }

    result, err := tx.ExecContext(ctx, "DELETE FROM blood_types WHERE id = ?", id)
    if err != nil {
        return false, err
    }

    affected, _ := result.RowsAffected()
    return affected > 0, tx.Commit()
}

// Usage:
// deleted, err := repo.HardDelete(ctx, 1)`,
    postgresql: `// Golang - PostgreSQL - Hard Delete Blood Type (Permanent)
func (r *BloodTypeRepository) HardDelete(ctx context.Context, id int) (bool, error) {
    tx, err := r.db.BeginTx(ctx, nil)
    if err != nil {
        return false, err
    }
    defer tx.Rollback()

    cascadeOps := []string{
        "DELETE FROM blood_type_compatibility WHERE donor_blood_type_id = $1 OR receiver_blood_type_id = $1",
        "DELETE FROM blood_type_donations WHERE blood_type_id = $1 OR can_donate_to_id = $1",
        "DELETE FROM blood_type_acceptances WHERE blood_type_id = $1 OR can_accept_from_id = $1",
        "UPDATE drivers SET blood_type_id = NULL WHERE blood_type_id = $1",
        "UPDATE customers SET blood_type_id = NULL WHERE blood_type_id = $1",
    }

    for _, sql := range cascadeOps {
        _, err = tx.ExecContext(ctx, sql, id)
        if err != nil {
            return false, err
        }
    }

    result, err := tx.ExecContext(ctx, "DELETE FROM blood_types WHERE id = $1", id)
    if err != nil {
        return false, err
    }

    affected, _ := result.RowsAffected()
    return affected > 0, tx.Commit()
}`,
  },
];

export function BloodTypeGolangQueries() {
  return <BloodTypeQueryPage lang={lang} queries={queries} />;
}
