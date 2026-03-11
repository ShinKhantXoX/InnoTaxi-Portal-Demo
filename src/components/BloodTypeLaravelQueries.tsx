import { BloodTypeQueryPage, type QueryItem, type LangConfig } from "./BloodTypeQueryPage.tsx";

const lang: LangConfig = {
  key: "laravel",
  label: "Laravel",
  shortLabel: "L",
  color: "#e74430",
  bg: "#fef2f2",
  fileName: "BloodTypeRepository.php",
  subtitle: "Eloquent ORM & Query Builder implementations",
};

const queries: QueryItem[] = [
  {
    label: "Get All Blood Types",
    tag: "SELECT",
    tagColor: "#1d4ed8",
    tagBg: "#eff6ff",
    category: "all",
    mysql: `// Laravel - MySQL - Get All Blood Types with Driver & Customer counts
// app/Repositories/BloodTypeRepository.php
<?php

namespace App\\Repositories;

use App\\Models\\BloodType;
use Illuminate\\Support\\Facades\\DB;

class BloodTypeRepository
{
    public function getAll()
    {
        return BloodType::query()
            ->select([
                'blood_types.id', 'blood_types.code',
                'blood_types.name', 'blood_types.rh_factor',
                'blood_types.population_percent', 'blood_types.status',
                'blood_types.created_at', 'blood_types.updated_at',
            ])
            ->selectRaw('COUNT(DISTINCT drivers.id) as driver_count')
            ->selectRaw('COUNT(DISTINCT customers.id) as customer_count')
            ->leftJoin('drivers', 'drivers.blood_type_id', '=', 'blood_types.id')
            ->leftJoin('customers', 'customers.blood_type_id', '=', 'blood_types.id')
            ->whereNull('blood_types.deleted_at')
            ->groupBy(
                'blood_types.id', 'blood_types.code',
                'blood_types.name', 'blood_types.rh_factor',
                'blood_types.population_percent', 'blood_types.status',
                'blood_types.created_at', 'blood_types.updated_at'
            )
            ->orderBy('blood_types.code', 'asc')
            ->get();
    }
}

// Usage in Controller:
// $repository = new BloodTypeRepository();
// $bloodTypes = $repository->getAll();`,
    postgresql: `// Laravel - PostgreSQL - Get All Blood Types with Driver & Customer counts
// config/database.php: 'default' => 'pgsql'
<?php

namespace App\\Repositories;

use App\\Models\\BloodType;
use Illuminate\\Support\\Facades\\DB;

class BloodTypeRepository
{
    public function getAll()
    {
        return BloodType::query()
            ->select([
                'blood_types.id', 'blood_types.code',
                'blood_types.name', 'blood_types.rh_factor',
                'blood_types.population_percent', 'blood_types.status',
                'blood_types.created_at', 'blood_types.updated_at',
            ])
            ->selectRaw('COUNT(DISTINCT drivers.id) as driver_count')
            ->selectRaw('COUNT(DISTINCT customers.id) as customer_count')
            ->leftJoin('drivers', 'drivers.blood_type_id', '=', 'blood_types.id')
            ->leftJoin('customers', 'customers.blood_type_id', '=', 'blood_types.id')
            ->whereNull('blood_types.deleted_at')
            ->groupBy(
                'blood_types.id', 'blood_types.code',
                'blood_types.name', 'blood_types.rh_factor',
                'blood_types.population_percent', 'blood_types.status',
                'blood_types.created_at', 'blood_types.updated_at'
            )
            ->orderBy('blood_types.code', 'asc')
            ->get();
    }
}

// Note: Laravel's Eloquent abstracts DB differences.
// The same code works for both MySQL and PostgreSQL.`,
  },
  {
    label: "List with Filter by Rh Factor",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Laravel - MySQL - Filter Blood Types by Rh Factor
public function getByRhFactor(string $rhFactor)
{
    return BloodType::query()
        ->select(['blood_types.*'])
        ->selectRaw('COUNT(DISTINCT drivers.id) as driver_count')
        ->selectRaw('COUNT(DISTINCT customers.id) as customer_count')
        ->leftJoin('drivers', 'drivers.blood_type_id', '=', 'blood_types.id')
        ->leftJoin('customers', 'customers.blood_type_id', '=', 'blood_types.id')
        ->whereNull('blood_types.deleted_at')
        ->where('blood_types.rh_factor', $rhFactor)
        ->groupBy('blood_types.id')
        ->orderBy('blood_types.code', 'asc')
        ->get();
}

// Usage:
// $positiveTypes = $repository->getByRhFactor('Positive');
// $negativeTypes = $repository->getByRhFactor('Negative');`,
    postgresql: `// Laravel - PostgreSQL - Filter Blood Types by Rh Factor
public function getByRhFactor(string $rhFactor)
{
    return BloodType::query()
        ->select([
            'blood_types.id', 'blood_types.code',
            'blood_types.name', 'blood_types.rh_factor',
            'blood_types.population_percent', 'blood_types.status',
        ])
        ->selectRaw('COUNT(DISTINCT drivers.id) as driver_count')
        ->selectRaw('COUNT(DISTINCT customers.id) as customer_count')
        ->leftJoin('drivers', 'drivers.blood_type_id', '=', 'blood_types.id')
        ->leftJoin('customers', 'customers.blood_type_id', '=', 'blood_types.id')
        ->whereNull('blood_types.deleted_at')
        ->where('blood_types.rh_factor', $rhFactor)
        ->groupBy(
            'blood_types.id', 'blood_types.code',
            'blood_types.name', 'blood_types.rh_factor',
            'blood_types.population_percent', 'blood_types.status'
        )
        ->orderBy('blood_types.code', 'asc')
        ->get();
}

// Usage:
// $positiveTypes = $repository->getByRhFactor('Positive');
// $negativeTypes = $repository->getByRhFactor('Negative');`,
  },
  {
    label: "List with Filter by Status",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Laravel - MySQL - Filter Blood Types by Status
public function getByStatus(string $status)
{
    return BloodType::query()
        ->select(['blood_types.*'])
        ->selectRaw('COUNT(DISTINCT drivers.id) as driver_count')
        ->selectRaw('COUNT(DISTINCT customers.id) as customer_count')
        ->leftJoin('drivers', 'drivers.blood_type_id', '=', 'blood_types.id')
        ->leftJoin('customers', 'customers.blood_type_id', '=', 'blood_types.id')
        ->whereNull('blood_types.deleted_at')
        ->where('blood_types.status', $status)
        ->groupBy('blood_types.id')
        ->orderBy('blood_types.code', 'asc')
        ->get();
}

// Usage:
// $activeTypes = $repository->getByStatus('Active');
// $inactiveTypes = $repository->getByStatus('Inactive');`,
    postgresql: `// Laravel - PostgreSQL - Filter Blood Types by Status
public function getByStatus(string $status)
{
    return BloodType::query()
        ->select([
            'blood_types.id', 'blood_types.code',
            'blood_types.name', 'blood_types.rh_factor',
            'blood_types.population_percent', 'blood_types.status',
        ])
        ->selectRaw('COUNT(DISTINCT drivers.id) as driver_count')
        ->selectRaw('COUNT(DISTINCT customers.id) as customer_count')
        ->leftJoin('drivers', 'drivers.blood_type_id', '=', 'blood_types.id')
        ->leftJoin('customers', 'customers.blood_type_id', '=', 'blood_types.id')
        ->whereNull('blood_types.deleted_at')
        ->where('blood_types.status', $status)
        ->groupBy(
            'blood_types.id', 'blood_types.code',
            'blood_types.name', 'blood_types.rh_factor',
            'blood_types.population_percent', 'blood_types.status'
        )
        ->orderBy('blood_types.code', 'asc')
        ->get();
}

// Usage:
// $activeTypes = $repository->getByStatus('Active');
// $inactiveTypes = $repository->getByStatus('Inactive');`,
  },
  {
    label: "List with Multi-Filter (Rh Factor + Status + Search)",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Laravel - MySQL - Advanced Multi-Filter with Pagination
use App\\Http\\Requests\\BloodTypeFilterRequest;
use Illuminate\\Pagination\\LengthAwarePaginator;

public function getFiltered(BloodTypeFilterRequest $request): LengthAwarePaginator
{
    $query = BloodType::query()
        ->select(['blood_types.*'])
        ->selectRaw('COUNT(DISTINCT drivers.id) as driver_count')
        ->selectRaw('COUNT(DISTINCT customers.id) as customer_count')
        ->leftJoin('drivers', 'drivers.blood_type_id', '=', 'blood_types.id')
        ->leftJoin('customers', 'customers.blood_type_id', '=', 'blood_types.id')
        ->whereNull('blood_types.deleted_at');

    // Apply filters conditionally
    $query->when($request->rh_factor, function ($q, $rhFactor) {
        $q->where('blood_types.rh_factor', $rhFactor);
    });

    $query->when($request->status, function ($q, $status) {
        $q->where('blood_types.status', $status);
    });

    $query->when($request->search, function ($q, $search) {
        $q->where(function ($q) use ($search) {
            $q->where('blood_types.code', 'LIKE', "%{$search}%")
              ->orWhere('blood_types.name', 'LIKE', "%{$search}%");
        });
    });

    $sortBy = $request->input('sort_by', 'code');
    $sortOrder = $request->input('sort_order', 'asc');

    return $query
        ->groupBy('blood_types.id')
        ->orderBy("blood_types.{$sortBy}", $sortOrder)
        ->paginate($request->input('per_page', 10));
}

// Usage:
// $results = $repository->getFiltered($request);
// // Returns LengthAwarePaginator with items, total, per_page, etc.`,
    postgresql: `// Laravel - PostgreSQL - Advanced Multi-Filter with Pagination
use App\\Http\\Requests\\BloodTypeFilterRequest;
use Illuminate\\Pagination\\LengthAwarePaginator;

public function getFiltered(BloodTypeFilterRequest $request): LengthAwarePaginator
{
    $query = BloodType::query()
        ->select([
            'blood_types.id', 'blood_types.code',
            'blood_types.name', 'blood_types.rh_factor',
            'blood_types.population_percent', 'blood_types.status',
            'blood_types.created_at', 'blood_types.updated_at',
        ])
        ->selectRaw('COUNT(DISTINCT drivers.id) as driver_count')
        ->selectRaw('COUNT(DISTINCT customers.id) as customer_count')
        ->leftJoin('drivers', 'drivers.blood_type_id', '=', 'blood_types.id')
        ->leftJoin('customers', 'customers.blood_type_id', '=', 'blood_types.id')
        ->whereNull('blood_types.deleted_at');

    // Apply filters conditionally
    $query->when($request->rh_factor, fn($q, $v) => $q->where('blood_types.rh_factor', $v));
    $query->when($request->status, fn($q, $v) => $q->where('blood_types.status', $v));
    $query->when($request->search, function ($q, $search) {
        $q->where(function ($q) use ($search) {
            $q->where('blood_types.code', 'ILIKE', "%{$search}%")
              ->orWhere('blood_types.name', 'ILIKE', "%{$search}%");
        });
    });

    $sortBy = $request->input('sort_by', 'code');
    $sortOrder = $request->input('sort_order', 'asc');

    return $query
        ->groupBy(
            'blood_types.id', 'blood_types.code',
            'blood_types.name', 'blood_types.rh_factor',
            'blood_types.population_percent', 'blood_types.status',
            'blood_types.created_at', 'blood_types.updated_at'
        )
        ->orderBy("blood_types.{$sortBy}", $sortOrder)
        ->paginate($request->input('per_page', 10));
}

// Note: PostgreSQL uses ILIKE for case-insensitive search.`,
  },
  {
    label: "List with Filter by Donation Compatibility",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Laravel - MySQL - Filter Blood Types by Donation Compatibility
public function getCompatibleRecipients(string $donorCode)
{
    return BloodType::query()
        ->select([
            'bt_recv.id', 'bt_recv.code', 'bt_recv.name',
            'bt_recv.rh_factor', 'bt_recv.population_percent',
            'bt_recv.status',
        ])
        ->from('blood_types as bt_donor')
        ->join('blood_type_compatibility as bc', function ($join) {
            $join->on('bc.donor_blood_type_id', '=', 'bt_donor.id')
                 ->where('bc.compatibility_type', '=', 'donation');
        })
        ->join('blood_types as bt_recv', 'bt_recv.id', '=', 'bc.receiver_blood_type_id')
        ->selectRaw('COUNT(DISTINCT drivers.id) as driver_count')
        ->selectRaw('COUNT(DISTINCT customers.id) as customer_count')
        ->leftJoin('drivers', 'drivers.blood_type_id', '=', 'bt_recv.id')
        ->leftJoin('customers', 'customers.blood_type_id', '=', 'bt_recv.id')
        ->where('bt_donor.code', $donorCode)
        ->whereNull('bt_recv.deleted_at')
        ->groupBy(
            'bt_recv.id', 'bt_recv.code', 'bt_recv.name',
            'bt_recv.rh_factor', 'bt_recv.population_percent',
            'bt_recv.status'
        )
        ->orderBy('bt_recv.code', 'asc')
        ->get();
}

// Usage:
// $recipients = $repository->getCompatibleRecipients('O-');`,
    postgresql: `// Laravel - PostgreSQL - Filter Blood Types by Donation Compatibility
public function getCompatibleRecipients(string $donorCode)
{
    return DB::table('blood_types as bt_donor')
        ->select([
            'bt_recv.id', 'bt_recv.code', 'bt_recv.name',
            'bt_recv.rh_factor', 'bt_recv.population_percent',
            'bt_recv.status',
        ])
        ->join('blood_type_compatibility as bc', function ($join) {
            $join->on('bc.donor_blood_type_id', '=', 'bt_donor.id')
                 ->where('bc.compatibility_type', '=', 'donation');
        })
        ->join('blood_types as bt_recv', 'bt_recv.id', '=', 'bc.receiver_blood_type_id')
        ->selectRaw('COUNT(DISTINCT drivers.id) as driver_count')
        ->selectRaw('COUNT(DISTINCT customers.id) as customer_count')
        ->leftJoin('drivers', 'drivers.blood_type_id', '=', 'bt_recv.id')
        ->leftJoin('customers', 'customers.blood_type_id', '=', 'bt_recv.id')
        ->where('bt_donor.code', $donorCode)
        ->whereNull('bt_recv.deleted_at')
        ->groupBy(
            'bt_recv.id', 'bt_recv.code', 'bt_recv.name',
            'bt_recv.rh_factor', 'bt_recv.population_percent',
            'bt_recv.status'
        )
        ->orderBy('bt_recv.code', 'asc')
        ->get();
}

// Usage:
// $recipients = $repository->getCompatibleRecipients('O-');`,
  },
  {
    label: "List with Filter by Population Percentage Range",
    tag: "FILTER",
    tagColor: "#9333ea",
    tagBg: "#f5f3ff",
    category: "filter",
    mysql: `// Laravel - MySQL - Filter Blood Types by Population Percentage Range
public function getByPopulationRange(float $min, float $max)
{
    return BloodType::query()
        ->select(['blood_types.*'])
        ->selectRaw('COUNT(DISTINCT drivers.id) as driver_count')
        ->selectRaw('COUNT(DISTINCT customers.id) as customer_count')
        ->leftJoin('drivers', 'drivers.blood_type_id', '=', 'blood_types.id')
        ->leftJoin('customers', 'customers.blood_type_id', '=', 'blood_types.id')
        ->whereNull('blood_types.deleted_at')
        ->whereBetween('blood_types.population_percent', [$min, $max])
        ->groupBy('blood_types.id')
        ->orderBy('blood_types.population_percent', 'desc')
        ->get();
}

// Usage:
// $commonTypes = $repository->getByPopulationRange(20.0, 40.0);
// $rareTypes = $repository->getByPopulationRange(0.0, 5.0);`,
    postgresql: `// Laravel - PostgreSQL - Filter Blood Types by Population Percentage Range
public function getByPopulationRange(float $min, float $max)
{
    return BloodType::query()
        ->select([
            'blood_types.id', 'blood_types.code',
            'blood_types.name', 'blood_types.rh_factor',
            'blood_types.population_percent', 'blood_types.status',
        ])
        ->selectRaw('COUNT(DISTINCT drivers.id) as driver_count')
        ->selectRaw('COUNT(DISTINCT customers.id) as customer_count')
        ->leftJoin('drivers', 'drivers.blood_type_id', '=', 'blood_types.id')
        ->leftJoin('customers', 'customers.blood_type_id', '=', 'blood_types.id')
        ->whereNull('blood_types.deleted_at')
        ->whereBetween('blood_types.population_percent', [$min, $max])
        ->groupBy(
            'blood_types.id', 'blood_types.code',
            'blood_types.name', 'blood_types.rh_factor',
            'blood_types.population_percent', 'blood_types.status'
        )
        ->orderBy('blood_types.population_percent', 'desc')
        ->get();
}

// Usage:
// $commonTypes = $repository->getByPopulationRange(20.0, 40.0);
// $rareTypes = $repository->getByPopulationRange(0.0, 5.0);`,
  },
  {
    label: "Get Blood Type by Code",
    tag: "SELECT",
    tagColor: "#1d4ed8",
    tagBg: "#eff6ff",
    category: "crud",
    mysql: `// Laravel - MySQL - Get Single Blood Type by Code
public function findByCode(string $code): ?BloodType
{
    return BloodType::query()
        ->select(['blood_types.*'])
        ->selectRaw('COUNT(DISTINCT drivers.id) as driver_count')
        ->selectRaw('COUNT(DISTINCT customers.id) as customer_count')
        ->leftJoin('drivers', 'drivers.blood_type_id', '=', 'blood_types.id')
        ->leftJoin('customers', 'customers.blood_type_id', '=', 'blood_types.id')
        ->where('blood_types.code', $code)
        ->whereNull('blood_types.deleted_at')
        ->groupBy('blood_types.id')
        ->first();
}

// Usage:
// $bloodType = $repository->findByCode('A+');`,
    postgresql: `// Laravel - PostgreSQL - Get Single Blood Type by Code
public function findByCode(string $code): ?BloodType
{
    return BloodType::query()
        ->select([
            'blood_types.id', 'blood_types.code',
            'blood_types.name', 'blood_types.rh_factor',
            'blood_types.population_percent', 'blood_types.status',
            'blood_types.created_at', 'blood_types.updated_at',
        ])
        ->selectRaw('COUNT(DISTINCT drivers.id) as driver_count')
        ->selectRaw('COUNT(DISTINCT customers.id) as customer_count')
        ->leftJoin('drivers', 'drivers.blood_type_id', '=', 'blood_types.id')
        ->leftJoin('customers', 'customers.blood_type_id', '=', 'blood_types.id')
        ->where('blood_types.code', $code)
        ->whereNull('blood_types.deleted_at')
        ->groupBy(
            'blood_types.id', 'blood_types.code',
            'blood_types.name', 'blood_types.rh_factor',
            'blood_types.population_percent', 'blood_types.status',
            'blood_types.created_at', 'blood_types.updated_at'
        )
        ->first();
}

// Usage:
// $bloodType = $repository->findByCode('A+');`,
  },
  {
    label: "Insert New Blood Type",
    tag: "INSERT",
    tagColor: "#bb4d00",
    tagBg: "#fef3c6",
    category: "crud",
    mysql: `// Laravel - MySQL - Insert New Blood Type
use App\\Http\\Requests\\CreateBloodTypeRequest;
use Illuminate\\Validation\\ValidationException;

public function create(CreateBloodTypeRequest $request): BloodType
{
    // Validate unique code (also handled by FormRequest)
    $exists = BloodType::where('code', $request->code)
        ->whereNull('deleted_at')
        ->exists();

    if ($exists) {
        throw ValidationException::withMessages([
            'code' => "Blood type with code '{$request->code}' already exists.",
        ]);
    }

    return BloodType::create([
        'code' => $request->code,
        'name' => $request->name,
        'rh_factor' => $request->rh_factor,
        'population_percent' => $request->population_percent,
        'status' => $request->input('status', 'Active'),
    ]);
}

// CreateBloodTypeRequest (app/Http/Requests/CreateBloodTypeRequest.php):
// public function rules(): array
// {
//     return [
//         'code' => 'required|string|max:5|unique:blood_types,code',
//         'name' => 'required|string|max:50',
//         'rh_factor' => 'required|in:Positive,Negative',
//         'population_percent' => 'required|numeric|min:0|max:100',
//         'status' => 'sometimes|in:Active,Inactive',
//     ];
// }`,
    postgresql: `// Laravel - PostgreSQL - Insert New Blood Type
use App\\Http\\Requests\\CreateBloodTypeRequest;
use Illuminate\\Validation\\ValidationException;

public function create(CreateBloodTypeRequest $request): BloodType
{
    // Validate unique code (also handled by FormRequest)
    $exists = BloodType::where('code', $request->code)
        ->whereNull('deleted_at')
        ->exists();

    if ($exists) {
        throw ValidationException::withMessages([
            'code' => "Blood type with code '{$request->code}' already exists.",
        ]);
    }

    return BloodType::create([
        'code' => $request->code,
        'name' => $request->name,
        'rh_factor' => $request->rh_factor,
        'population_percent' => $request->population_percent,
        'status' => $request->input('status', 'Active'),
    ]);
}

// Note: Laravel's Eloquent handles INSERT identically for MySQL and PostgreSQL.
// The RETURNING id clause is handled automatically by Eloquent.`,
  },
  {
    label: "Update Blood Type",
    tag: "UPDATE",
    tagColor: "#7c3aed",
    tagBg: "#f5f3ff",
    category: "crud",
    mysql: `// Laravel - MySQL - Update Blood Type
use App\\Http\\Requests\\UpdateBloodTypeRequest;

public function update(int $id, UpdateBloodTypeRequest $request): bool
{
    $bloodType = BloodType::where('id', $id)
        ->whereNull('deleted_at')
        ->firstOrFail();

    $data = array_filter($request->validated(), fn($v) => $v !== null);

    if (empty($data)) {
        return false;
    }

    return $bloodType->update($data);
}

// UpdateBloodTypeRequest (app/Http/Requests/UpdateBloodTypeRequest.php):
// public function rules(): array
// {
//     return [
//         'code' => 'sometimes|string|max:5|unique:blood_types,code,' . $this->route('id'),
//         'name' => 'sometimes|string|max:50',
//         'rh_factor' => 'sometimes|in:Positive,Negative',
//         'population_percent' => 'sometimes|numeric|min:0|max:100',
//         'status' => 'sometimes|in:Active,Inactive',
//     ];
// }

// Usage:
// $updated = $repository->update(1, $request);`,
    postgresql: `// Laravel - PostgreSQL - Update Blood Type
use App\\Http\\Requests\\UpdateBloodTypeRequest;

public function update(int $id, UpdateBloodTypeRequest $request): bool
{
    $bloodType = BloodType::where('id', $id)
        ->whereNull('deleted_at')
        ->firstOrFail();

    $data = array_filter($request->validated(), fn($v) => $v !== null);

    if (empty($data)) {
        return false;
    }

    return $bloodType->update($data);
}

// Note: Eloquent's update() method works identically
// for both MySQL and PostgreSQL. It automatically handles
// the updated_at timestamp via the $timestamps property.

// Usage:
// $updated = $repository->update(1, $request);`,
  },
  {
    label: "Delete Blood Type (Soft Delete)",
    tag: "DELETE",
    tagColor: "#e53935",
    tagBg: "#fef2f2",
    category: "crud",
    mysql: `// Laravel - MySQL - Soft Delete Blood Type
use Illuminate\\Support\\Facades\\DB;

public function softDelete(int $id): bool
{
    return DB::transaction(function () use ($id) {
        $bloodType = BloodType::where('id', $id)
            ->whereNull('deleted_at')
            ->firstOrFail();

        // Check for linked drivers/customers
        $driverCount = $bloodType->drivers()->count();
        $customerCount = $bloodType->customers()->count();

        if ($driverCount > 0 || $customerCount > 0) {
            throw new \\RuntimeException(
                "Cannot delete: {$driverCount} drivers and {$customerCount} customers are linked."
            );
        }

        // Soft delete compatibility records
        DB::table('blood_type_compatibility')
            ->where('donor_blood_type_id', $id)
            ->orWhere('receiver_blood_type_id', $id)
            ->update(['deleted_at' => now()]);

        // Soft delete the blood type (uses SoftDeletes trait)
        return $bloodType->delete();
    });
}

// Model setup (app/Models/BloodType.php):
// use Illuminate\\Database\\Eloquent\\SoftDeletes;
// class BloodType extends Model { use SoftDeletes; }

// Usage:
// $deleted = $repository->softDelete(1);`,
    postgresql: `// Laravel - PostgreSQL - Soft Delete Blood Type
use Illuminate\\Support\\Facades\\DB;

public function softDelete(int $id): bool
{
    return DB::transaction(function () use ($id) {
        $bloodType = BloodType::where('id', $id)
            ->whereNull('deleted_at')
            ->firstOrFail();

        // Check for linked drivers/customers
        $driverCount = $bloodType->drivers()->count();
        $customerCount = $bloodType->customers()->count();

        if ($driverCount > 0 || $customerCount > 0) {
            throw new \\RuntimeException(
                "Cannot delete: {$driverCount} drivers and {$customerCount} customers are linked."
            );
        }

        // Soft delete compatibility records
        DB::table('blood_type_compatibility')
            ->where('donor_blood_type_id', $id)
            ->orWhere('receiver_blood_type_id', $id)
            ->update(['deleted_at' => now()]);

        // Soft delete the blood type (uses SoftDeletes trait)
        return $bloodType->delete();
    });
}

// Note: Laravel's SoftDeletes trait and DB::transaction()
// work identically for MySQL and PostgreSQL.`,
  },
  {
    label: "Delete Blood Type (Hard Delete)",
    tag: "DELETE",
    tagColor: "#e53935",
    tagBg: "#fef2f2",
    category: "crud",
    mysql: `// Laravel - MySQL - Hard Delete Blood Type (Permanent)
use Illuminate\\Support\\Facades\\DB;

public function hardDelete(int $id): bool
{
    return DB::transaction(function () use ($id) {
        // Delete compatibility records first (FK constraint)
        DB::table('blood_type_compatibility')
            ->where('donor_blood_type_id', $id)
            ->orWhere('receiver_blood_type_id', $id)
            ->delete();

        // Delete donation records
        DB::table('blood_type_donations')
            ->where('blood_type_id', $id)
            ->orWhere('can_donate_to_id', $id)
            ->delete();

        // Delete acceptance records
        DB::table('blood_type_acceptances')
            ->where('blood_type_id', $id)
            ->orWhere('can_accept_from_id', $id)
            ->delete();

        // Nullify driver references
        DB::table('drivers')
            ->where('blood_type_id', $id)
            ->update(['blood_type_id' => null]);

        // Nullify customer references
        DB::table('customers')
            ->where('blood_type_id', $id)
            ->update(['blood_type_id' => null]);

        // Hard delete the blood type
        return BloodType::withTrashed()
            ->where('id', $id)
            ->forceDelete();
    });
}

// Usage:
// $deleted = $repository->hardDelete(1);`,
    postgresql: `// Laravel - PostgreSQL - Hard Delete Blood Type (Permanent)
use Illuminate\\Support\\Facades\\DB;

public function hardDelete(int $id): bool
{
    return DB::transaction(function () use ($id) {
        // Delete compatibility records first (FK constraint)
        DB::table('blood_type_compatibility')
            ->where('donor_blood_type_id', $id)
            ->orWhere('receiver_blood_type_id', $id)
            ->delete();

        // Delete donation records
        DB::table('blood_type_donations')
            ->where('blood_type_id', $id)
            ->orWhere('can_donate_to_id', $id)
            ->delete();

        // Delete acceptance records
        DB::table('blood_type_acceptances')
            ->where('blood_type_id', $id)
            ->orWhere('can_accept_from_id', $id)
            ->delete();

        // Nullify driver references
        DB::table('drivers')
            ->where('blood_type_id', $id)
            ->update(['blood_type_id' => null]);

        // Nullify customer references
        DB::table('customers')
            ->where('blood_type_id', $id)
            ->update(['blood_type_id' => null]);

        // Hard delete the blood type
        return BloodType::withTrashed()
            ->where('id', $id)
            ->forceDelete();
    });
}

// Note: forceDelete() permanently removes the record,
// bypassing the SoftDeletes trait.`,
  },
];

export function BloodTypeLaravelQueries() {
  return <BloodTypeQueryPage lang={lang} queries={queries} />;
}
