import { useState, useCallback } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Zap,
  Send,
  Copy,
  Check,
  Clock,
  ChevronDown,
  ChevronRight,
  Search,
  Filter,
  Globe,
  Loader2,
} from "lucide-react";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
type Category = "all" | "blood_types" | "donations" | "acceptances" | "drivers" | "customers";

interface ApiEndpoint {
  id: string;
  method: HttpMethod;
  path: string;
  summary: string;
  description: string;
  category: Category;
  requestBody?: string;
  queryParams?: { key: string; type: string; required: boolean; description: string }[];
  pathParams?: { key: string; type: string; description: string }[];
  mockResponse: {
    status: number;
    statusText: string;
    headers: Record<string, string>;
    body: unknown;
    time: number;
    size: string;
  };
}

const METHOD_COLORS: Record<HttpMethod, { text: string; bg: string; border: string }> = {
  GET: { text: "#15803d", bg: "#f0fdf4", border: "#15803d30" },
  POST: { text: "#1d4ed8", bg: "#eff6ff", border: "#1d4ed830" },
  PUT: { text: "#b45309", bg: "#fffbeb", border: "#b4530930" },
  PATCH: { text: "#7c3aed", bg: "#faf5ff", border: "#7c3aed30" },
  DELETE: { text: "#dc2626", bg: "#fef2f2", border: "#dc262630" },
};

const CATEGORY_LABELS: Record<Category, string> = {
  all: "ALL",
  blood_types: "BLOOD TYPES",
  donations: "DONATIONS",
  acceptances: "ACCEPTANCES",
  drivers: "DRIVERS",
  customers: "CUSTOMERS",
};

const BASE_URL = "https://api.innotaxi.com/v1";

const endpoints: ApiEndpoint[] = [
  // Blood Types CRUD
  {
    id: "bt-list",
    method: "GET",
    path: "/blood-types",
    summary: "List all blood types",
    description: "Returns a paginated list of all blood types with optional filtering by status and rh_factor.",
    category: "blood_types",
    queryParams: [
      { key: "page", type: "integer", required: false, description: "Page number (default: 1)" },
      { key: "per_page", type: "integer", required: false, description: "Items per page (default: 15)" },
      { key: "status", type: "string", required: false, description: "Filter by status: ACTIVE, INACTIVE" },
      { key: "rh_factor", type: "string", required: false, description: "Filter by rh_factor: POSITIVE, NEGATIVE" },
      { key: "search", type: "string", required: false, description: "Search by name or code" },
    ],
    mockResponse: {
      status: 200,
      statusText: "OK",
      headers: { "Content-Type": "application/json", "X-Total-Count": "8", "X-Page": "1", "X-Per-Page": "15" },
      body: {
        success: true,
        data: [
          { id: 1, code: "A+", name: "A Positive", rh_factor: "POSITIVE", population_percent: 35.70, status: "ACTIVE", created_at: "2026-01-15T08:00:00Z", updated_at: "2026-03-10T12:30:00Z", deleted_at: null },
          { id: 2, code: "A-", name: "A Negative", rh_factor: "NEGATIVE", population_percent: 6.30, status: "ACTIVE", created_at: "2026-01-15T08:00:00Z", updated_at: "2026-03-10T12:30:00Z", deleted_at: null },
          { id: 3, code: "B+", name: "B Positive", rh_factor: "POSITIVE", population_percent: 8.50, status: "ACTIVE", created_at: "2026-01-15T08:00:00Z", updated_at: "2026-03-10T12:30:00Z", deleted_at: null },
          { id: 4, code: "B-", name: "B Negative", rh_factor: "NEGATIVE", population_percent: 1.50, status: "ACTIVE", created_at: "2026-01-15T08:00:00Z", updated_at: "2026-03-10T12:30:00Z", deleted_at: null },
          { id: 5, code: "AB+", name: "AB Positive", rh_factor: "POSITIVE", population_percent: 3.40, status: "ACTIVE", created_at: "2026-01-15T08:00:00Z", updated_at: "2026-03-10T12:30:00Z", deleted_at: null },
          { id: 6, code: "AB-", name: "AB Negative", rh_factor: "NEGATIVE", population_percent: 0.60, status: "ACTIVE", created_at: "2026-01-15T08:00:00Z", updated_at: "2026-03-10T12:30:00Z", deleted_at: null },
          { id: 7, code: "O+", name: "O Positive", rh_factor: "POSITIVE", population_percent: 37.40, status: "ACTIVE", created_at: "2026-01-15T08:00:00Z", updated_at: "2026-03-10T12:30:00Z", deleted_at: null },
          { id: 8, code: "O-", name: "O Negative", rh_factor: "NEGATIVE", population_percent: 6.60, status: "ACTIVE", created_at: "2026-01-15T08:00:00Z", updated_at: "2026-03-10T12:30:00Z", deleted_at: null },
        ],
        meta: { current_page: 1, per_page: 15, total: 8, last_page: 1 },
      },
      time: 42,
      size: "1.8 KB",
    },
  },
  {
    id: "bt-get",
    method: "GET",
    path: "/blood-types/{id}",
    summary: "Get blood type by ID",
    description: "Returns detailed information about a single blood type including donation and acceptance relationships.",
    category: "blood_types",
    pathParams: [{ key: "id", type: "integer", description: "Blood type ID" }],
    mockResponse: {
      status: 200,
      statusText: "OK",
      headers: { "Content-Type": "application/json" },
      body: {
        success: true,
        data: {
          id: 1,
          code: "A+",
          name: "A Positive",
          rh_factor: "POSITIVE",
          population_percent: 35.70,
          status: "ACTIVE",
          can_donate_to: ["A+", "AB+"],
          can_receive_from: ["A+", "A-", "O+", "O-"],
          created_at: "2026-01-15T08:00:00Z",
          updated_at: "2026-03-10T12:30:00Z",
          deleted_at: null,
        },
      },
      time: 28,
      size: "0.5 KB",
    },
  },
  {
    id: "bt-create",
    method: "POST",
    path: "/blood-types",
    summary: "Create a new blood type",
    description: "Creates a new blood type record. Code must be unique.",
    category: "blood_types",
    requestBody: JSON.stringify({ code: "A+", name: "A Positive", rh_factor: "POSITIVE", population_percent: 35.70, status: "ACTIVE" }, null, 2),
    mockResponse: {
      status: 201,
      statusText: "CREATED",
      headers: { "Content-Type": "application/json", "Location": "/api/v1/blood-types/9" },
      body: {
        success: true,
        message: "Blood type created successfully",
        data: { id: 9, code: "A+", name: "A Positive", rh_factor: "POSITIVE", population_percent: 35.70, status: "ACTIVE", created_at: "2026-03-11T10:00:00Z", updated_at: "2026-03-11T10:00:00Z", deleted_at: null },
      },
      time: 65,
      size: "0.4 KB",
    },
  },
  {
    id: "bt-update",
    method: "PUT",
    path: "/blood-types/{id}",
    summary: "Update a blood type",
    description: "Updates all fields of an existing blood type. All fields are required.",
    category: "blood_types",
    pathParams: [{ key: "id", type: "integer", description: "Blood type ID" }],
    requestBody: JSON.stringify({ code: "A+", name: "A Positive Updated", rh_factor: "POSITIVE", population_percent: 36.00, status: "ACTIVE" }, null, 2),
    mockResponse: {
      status: 200,
      statusText: "OK",
      headers: { "Content-Type": "application/json" },
      body: {
        success: true,
        message: "Blood type updated successfully",
        data: { id: 1, code: "A+", name: "A Positive Updated", rh_factor: "POSITIVE", population_percent: 36.00, status: "ACTIVE", created_at: "2026-01-15T08:00:00Z", updated_at: "2026-03-11T10:05:00Z", deleted_at: null },
      },
      time: 53,
      size: "0.4 KB",
    },
  },
  {
    id: "bt-patch",
    method: "PATCH",
    path: "/blood-types/{id}",
    summary: "Partial update a blood type",
    description: "Updates specific fields of an existing blood type. Only provided fields are updated.",
    category: "blood_types",
    pathParams: [{ key: "id", type: "integer", description: "Blood type ID" }],
    requestBody: JSON.stringify({ status: "INACTIVE" }, null, 2),
    mockResponse: {
      status: 200,
      statusText: "OK",
      headers: { "Content-Type": "application/json" },
      body: {
        success: true,
        message: "Blood type patched successfully",
        data: { id: 1, code: "A+", name: "A Positive", rh_factor: "POSITIVE", population_percent: 35.70, status: "INACTIVE", created_at: "2026-01-15T08:00:00Z", updated_at: "2026-03-11T10:10:00Z", deleted_at: null },
      },
      time: 47,
      size: "0.4 KB",
    },
  },
  {
    id: "bt-delete",
    method: "DELETE",
    path: "/blood-types/{id}",
    summary: "Soft delete a blood type",
    description: "Soft deletes a blood type by setting the deleted_at timestamp. Can be restored later.",
    category: "blood_types",
    pathParams: [{ key: "id", type: "integer", description: "Blood type ID" }],
    mockResponse: {
      status: 200,
      statusText: "OK",
      headers: { "Content-Type": "application/json" },
      body: { success: true, message: "Blood type deleted successfully" },
      time: 38,
      size: "0.1 KB",
    },
  },
  // Donations
  {
    id: "don-list",
    method: "GET",
    path: "/blood-types/{id}/donations",
    summary: "List donation targets",
    description: "Returns the list of blood types that the specified blood type can donate to.",
    category: "donations",
    pathParams: [{ key: "id", type: "integer", description: "Blood type ID" }],
    mockResponse: {
      status: 200,
      statusText: "OK",
      headers: { "Content-Type": "application/json" },
      body: {
        success: true,
        data: [
          { id: 1, blood_type_id: 1, can_donate_to_id: 1, can_donate_to: { id: 1, code: "A+", name: "A Positive" }, created_at: "2026-01-15T08:00:00Z" },
          { id: 2, blood_type_id: 1, can_donate_to_id: 5, can_donate_to: { id: 5, code: "AB+", name: "AB Positive" }, created_at: "2026-01-15T08:00:00Z" },
        ],
      },
      time: 35,
      size: "0.4 KB",
    },
  },
  {
    id: "don-create",
    method: "POST",
    path: "/blood-types/{id}/donations",
    summary: "Add donation mapping",
    description: "Creates a new donation relationship between two blood types.",
    category: "donations",
    pathParams: [{ key: "id", type: "integer", description: "Blood type ID" }],
    requestBody: JSON.stringify({ can_donate_to_id: 5 }, null, 2),
    mockResponse: {
      status: 201,
      statusText: "CREATED",
      headers: { "Content-Type": "application/json" },
      body: { success: true, message: "Donation mapping created", data: { id: 15, blood_type_id: 1, can_donate_to_id: 5, created_at: "2026-03-11T10:15:00Z" } },
      time: 45,
      size: "0.2 KB",
    },
  },
  // Acceptances
  {
    id: "acc-list",
    method: "GET",
    path: "/blood-types/{id}/acceptances",
    summary: "List acceptance sources",
    description: "Returns the list of blood types that the specified blood type can accept from.",
    category: "acceptances",
    pathParams: [{ key: "id", type: "integer", description: "Blood type ID" }],
    mockResponse: {
      status: 200,
      statusText: "OK",
      headers: { "Content-Type": "application/json" },
      body: {
        success: true,
        data: [
          { id: 1, blood_type_id: 1, can_accept_from_id: 1, can_accept_from: { id: 1, code: "A+", name: "A Positive" }, created_at: "2026-01-15T08:00:00Z" },
          { id: 2, blood_type_id: 1, can_accept_from_id: 2, can_accept_from: { id: 2, code: "A-", name: "A Negative" }, created_at: "2026-01-15T08:00:00Z" },
          { id: 3, blood_type_id: 1, can_accept_from_id: 7, can_accept_from: { id: 7, code: "O+", name: "O Positive" }, created_at: "2026-01-15T08:00:00Z" },
          { id: 4, blood_type_id: 1, can_accept_from_id: 8, can_accept_from: { id: 8, code: "O-", name: "O Negative" }, created_at: "2026-01-15T08:00:00Z" },
        ],
      },
      time: 33,
      size: "0.6 KB",
    },
  },
  {
    id: "acc-create",
    method: "POST",
    path: "/blood-types/{id}/acceptances",
    summary: "Add acceptance mapping",
    description: "Creates a new acceptance relationship between two blood types.",
    category: "acceptances",
    pathParams: [{ key: "id", type: "integer", description: "Blood type ID" }],
    requestBody: JSON.stringify({ can_accept_from_id: 8 }, null, 2),
    mockResponse: {
      status: 201,
      statusText: "CREATED",
      headers: { "Content-Type": "application/json" },
      body: { success: true, message: "Acceptance mapping created", data: { id: 25, blood_type_id: 1, can_accept_from_id: 8, created_at: "2026-03-11T10:20:00Z" } },
      time: 41,
      size: "0.2 KB",
    },
  },
  // Drivers
  {
    id: "drv-list",
    method: "GET",
    path: "/drivers",
    summary: "List all drivers",
    description: "Returns a paginated list of drivers with optional filtering.",
    category: "drivers",
    queryParams: [
      { key: "page", type: "integer", required: false, description: "Page number" },
      { key: "per_page", type: "integer", required: false, description: "Items per page" },
      { key: "blood_type_id", type: "integer", required: false, description: "Filter by blood type" },
      { key: "status", type: "string", required: false, description: "Filter: ACTIVE, INACTIVE" },
    ],
    mockResponse: {
      status: 200,
      statusText: "OK",
      headers: { "Content-Type": "application/json", "X-Total-Count": "3" },
      body: {
        success: true,
        data: [
          { id: 1, name: "John Smith", phone: "+1-555-0101", blood_type_id: 1, blood_type: { code: "A+", name: "A Positive" }, license_number: "DL-2026-001", status: "ACTIVE", created_at: "2026-02-01T09:00:00Z", updated_at: "2026-03-10T14:00:00Z" },
          { id: 2, name: "Maria Garcia", phone: "+1-555-0102", blood_type_id: 7, blood_type: { code: "O+", name: "O Positive" }, license_number: "DL-2026-002", status: "ACTIVE", created_at: "2026-02-05T10:00:00Z", updated_at: "2026-03-10T14:00:00Z" },
          { id: 3, name: "David Lee", phone: "+1-555-0103", blood_type_id: 3, blood_type: { code: "B+", name: "B Positive" }, license_number: "DL-2026-003", status: "INACTIVE", created_at: "2026-02-10T11:00:00Z", updated_at: "2026-03-10T14:00:00Z" },
        ],
        meta: { current_page: 1, per_page: 15, total: 3, last_page: 1 },
      },
      time: 55,
      size: "1.1 KB",
    },
  },
  {
    id: "drv-get",
    method: "GET",
    path: "/drivers/{id}",
    summary: "Get driver by ID",
    description: "Returns detailed information about a specific driver.",
    category: "drivers",
    pathParams: [{ key: "id", type: "integer", description: "Driver ID" }],
    mockResponse: {
      status: 200,
      statusText: "OK",
      headers: { "Content-Type": "application/json" },
      body: {
        success: true,
        data: { id: 1, name: "John Smith", phone: "+1-555-0101", blood_type_id: 1, blood_type: { id: 1, code: "A+", name: "A Positive", rh_factor: "POSITIVE" }, license_number: "DL-2026-001", status: "ACTIVE", created_at: "2026-02-01T09:00:00Z", updated_at: "2026-03-10T14:00:00Z" },
      },
      time: 25,
      size: "0.4 KB",
    },
  },
  // Customers
  {
    id: "cust-list",
    method: "GET",
    path: "/customers",
    summary: "List all customers",
    description: "Returns a paginated list of customers with optional filtering.",
    category: "customers",
    queryParams: [
      { key: "page", type: "integer", required: false, description: "Page number" },
      { key: "per_page", type: "integer", required: false, description: "Items per page" },
      { key: "blood_type_id", type: "integer", required: false, description: "Filter by blood type" },
      { key: "status", type: "string", required: false, description: "Filter: ACTIVE, INACTIVE" },
      { key: "search", type: "string", required: false, description: "Search by name, email, or phone" },
    ],
    mockResponse: {
      status: 200,
      statusText: "OK",
      headers: { "Content-Type": "application/json", "X-Total-Count": "3" },
      body: {
        success: true,
        data: [
          { id: 1, name: "Alice Johnson", phone: "+1-555-0201", email: "alice@example.com", blood_type_id: 7, blood_type: { code: "O+", name: "O Positive" }, status: "ACTIVE", created_at: "2026-01-20T08:00:00Z", updated_at: "2026-03-10T15:00:00Z" },
          { id: 2, name: "Bob Williams", phone: "+1-555-0202", email: "bob@example.com", blood_type_id: 1, blood_type: { code: "A+", name: "A Positive" }, status: "ACTIVE", created_at: "2026-01-22T09:00:00Z", updated_at: "2026-03-10T15:00:00Z" },
          { id: 3, name: "Carol Davis", phone: "+1-555-0203", email: "carol@example.com", blood_type_id: 5, blood_type: { code: "AB+", name: "AB Positive" }, status: "INACTIVE", created_at: "2026-01-25T10:00:00Z", updated_at: "2026-03-10T15:00:00Z" },
        ],
        meta: { current_page: 1, per_page: 15, total: 3, last_page: 1 },
      },
      time: 48,
      size: "1.0 KB",
    },
  },
  {
    id: "cust-get",
    method: "GET",
    path: "/customers/{id}",
    summary: "Get customer by ID",
    description: "Returns detailed information about a specific customer.",
    category: "customers",
    pathParams: [{ key: "id", type: "integer", description: "Customer ID" }],
    mockResponse: {
      status: 200,
      statusText: "OK",
      headers: { "Content-Type": "application/json" },
      body: {
        success: true,
        data: { id: 1, name: "Alice Johnson", phone: "+1-555-0201", email: "alice@example.com", blood_type_id: 7, blood_type: { id: 7, code: "O+", name: "O Positive", rh_factor: "POSITIVE" }, status: "ACTIVE", created_at: "2026-01-20T08:00:00Z", updated_at: "2026-03-10T15:00:00Z" },
      },
      time: 22,
      size: "0.4 KB",
    },
  },
];

function MethodBadge({ method }: { method: HttpMethod }) {
  const c = METHOD_COLORS[method];
  return (
    <span
      className="inline-flex items-center justify-center px-2.5 py-1 rounded-md text-[11px] tracking-[0.5px] font-bold min-w-[56px] text-center border"
      style={{ color: c.text, backgroundColor: c.bg, borderColor: c.border }}
    >
      {method}
    </span>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(() => {
    try { navigator.clipboard.writeText(text); } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [text]);
  return (
    <button
      onClick={copy}
      className="p-1.5 rounded-md hover:bg-black/5 transition-colors cursor-pointer"
      title="Copy"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-[#15803d]" /> : <Copy className="w-3.5 h-3.5 text-[#717182]" />}
    </button>
  );
}

function EndpointCard({ endpoint }: { endpoint: ApiEndpoint }) {
  const [expanded, setExpanded] = useState(false);
  const [showResponse, setShowResponse] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeResponseTab, setActiveResponseTab] = useState<"body" | "headers">("body");

  const handleSend = () => {
    setLoading(true);
    setShowResponse(false);
    setTimeout(() => {
      setLoading(false);
      setShowResponse(true);
      setExpanded(true);
    }, 400 + Math.random() * 600);
  };

  const responseJson = JSON.stringify(endpoint.mockResponse.body, null, 2);
  const statusColor = endpoint.mockResponse.status < 300 ? "#15803d" : endpoint.mockResponse.status < 400 ? "#b45309" : "#dc2626";

  return (
    <div className="bg-white rounded-[14px] border border-black/10 overflow-hidden shadow-sm transition-all">
      {/* Header Row */}
      <div
        className="px-5 py-3.5 flex items-center gap-3 cursor-pointer hover:bg-[#fafafa] transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <button className="shrink-0">
          {expanded ? (
            <ChevronDown className="w-4 h-4 text-[#717182]" />
          ) : (
            <ChevronRight className="w-4 h-4 text-[#717182]" />
          )}
        </button>
        <MethodBadge method={endpoint.method} />
        <code className="text-[13px] text-[#0a0a0a] tracking-[-0.08px] font-mono">{endpoint.path}</code>
        <span className="text-[13px] text-[#717182] tracking-[-0.08px] ml-2 hidden sm:inline">{endpoint.summary}</span>
        <div className="ml-auto flex items-center gap-2">
          {showResponse && (
            <span
              className="text-[11px] px-2 py-0.5 rounded-full border"
              style={{ color: statusColor, backgroundColor: statusColor + "10", borderColor: statusColor + "30" }}
            >
              {endpoint.mockResponse.status} {endpoint.mockResponse.statusText}
            </span>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleSend();
            }}
            disabled={loading}
            className="h-8 px-3 rounded-[8px] text-[12px] font-medium flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap bg-[#e53935] hover:bg-[#d32f2f] text-white disabled:opacity-60"
          >
            {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
            {loading ? "Sending..." : "Send"}
          </button>
        </div>
      </div>

      {/* Expanded Content */}
      {expanded && (
        <div className="border-t border-[#f0f0f0]">
          {/* Description */}
          <div className="px-5 py-3 bg-[#fafafa] border-b border-[#f0f0f0]">
            <p className="text-[13px] text-[#4b5563] tracking-[-0.08px]">{endpoint.description}</p>
          </div>

          {/* URL */}
          <div className="px-5 py-3 border-b border-[#f0f0f0]">
            <div className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-[#717182] shrink-0" />
              <code className="text-[12px] text-[#717182] font-mono flex-1 truncate">
                {BASE_URL}{endpoint.path}
              </code>
              <CopyButton text={`${BASE_URL}${endpoint.path}`} />
            </div>
          </div>

          {/* Path Parameters */}
          {endpoint.pathParams && endpoint.pathParams.length > 0 && (
            <div className="px-5 py-3 border-b border-[#f0f0f0]">
              <p className="text-[11px] text-[#717182] tracking-[0.5px] uppercase mb-2">Path Parameters</p>
              <div className="space-y-1.5">
                {endpoint.pathParams.map((p) => (
                  <div key={p.key} className="flex items-center gap-3 text-[12px]">
                    <code className="text-[#e53935] font-mono bg-[#fef2f2] px-1.5 py-0.5 rounded">{p.key}</code>
                    <span className="text-[#717182] font-mono">{p.type}</span>
                    <span className="text-[#4b5563]">{p.description}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Query Parameters */}
          {endpoint.queryParams && endpoint.queryParams.length > 0 && (
            <div className="px-5 py-3 border-b border-[#f0f0f0]">
              <p className="text-[11px] text-[#717182] tracking-[0.5px] uppercase mb-2">Query Parameters</p>
              <div className="overflow-x-auto">
                <table className="w-full text-[12px]">
                  <thead>
                    <tr className="text-[#717182] text-left">
                      <th className="pb-1.5 pr-4 font-medium">Name</th>
                      <th className="pb-1.5 pr-4 font-medium">Type</th>
                      <th className="pb-1.5 pr-4 font-medium">Required</th>
                      <th className="pb-1.5 font-medium">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {endpoint.queryParams.map((p) => (
                      <tr key={p.key} className="border-t border-[#f5f5f5]">
                        <td className="py-1.5 pr-4">
                          <code className="text-[#1d4ed8] font-mono">{p.key}</code>
                        </td>
                        <td className="py-1.5 pr-4 text-[#717182] font-mono">{p.type}</td>
                        <td className="py-1.5 pr-4">
                          {p.required ? (
                            <span className="text-[#dc2626] text-[10px] px-1.5 py-0.5 bg-[#fef2f2] rounded border border-[#dc262620]">REQUIRED</span>
                          ) : (
                            <span className="text-[#717182] text-[10px] px-1.5 py-0.5 bg-[#f1f5f9] rounded border border-[#64748b20]">OPTIONAL</span>
                          )}
                        </td>
                        <td className="py-1.5 text-[#4b5563]">{p.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Request Body */}
          {endpoint.requestBody && (
            <div className="px-5 py-3 border-b border-[#f0f0f0]">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[11px] text-[#717182] tracking-[0.5px] uppercase">Request Body</p>
                <CopyButton text={endpoint.requestBody} />
              </div>
              <pre className="bg-[#1e1e2e] text-[#cdd6f4] rounded-lg p-4 text-[12px] font-mono overflow-x-auto leading-[1.6]">
                {endpoint.requestBody}
              </pre>
            </div>
          )}

          {/* Response */}
          {showResponse && (
            <div className="px-5 py-3">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <p className="text-[11px] text-[#717182] tracking-[0.5px] uppercase">Response</p>
                  <span
                    className="text-[11px] px-2 py-0.5 rounded-full border font-medium"
                    style={{ color: statusColor, backgroundColor: statusColor + "10", borderColor: statusColor + "30" }}
                  >
                    {endpoint.mockResponse.status} {endpoint.mockResponse.statusText}
                  </span>
                  <span className="text-[11px] text-[#717182] flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {endpoint.mockResponse.time}ms
                  </span>
                  <span className="text-[11px] text-[#717182]">{endpoint.mockResponse.size}</span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setActiveResponseTab("body")}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                      activeResponseTab === "body" ? "bg-[#0a0a0a] text-white" : "text-[#717182] hover:bg-[#f5f5f5]"
                    }`}
                  >
                    Body
                  </button>
                  <button
                    onClick={() => setActiveResponseTab("headers")}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                      activeResponseTab === "headers" ? "bg-[#0a0a0a] text-white" : "text-[#717182] hover:bg-[#f5f5f5]"
                    }`}
                  >
                    Headers
                  </button>
                  <CopyButton text={activeResponseTab === "body" ? responseJson : JSON.stringify(endpoint.mockResponse.headers, null, 2)} />
                </div>
              </div>
              <pre className="bg-[#1e1e2e] text-[#cdd6f4] rounded-lg p-4 text-[12px] font-mono overflow-x-auto leading-[1.6] max-h-[400px] overflow-y-auto">
                {activeResponseTab === "body"
                  ? responseJson
                  : JSON.stringify(endpoint.mockResponse.headers, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function BloodTypeApiEndpoints() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = endpoints.filter((ep) => {
    const matchCategory = activeCategory === "all" || ep.category === activeCategory;
    const matchSearch =
      !searchQuery ||
      ep.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ep.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ep.method.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const countByMethod = (method: HttpMethod) => filtered.filter((e) => e.method === method).length;

  return (
    <div className="space-y-6 p-[20px]">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <button
              onClick={() => navigate("/dashboard/blood-types/database-diagram")}
              className="w-8 h-8 rounded-lg border border-[#e5e7eb] flex items-center justify-center hover:bg-[#f5f5f5] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#717182]" />
            </button>
            <Zap className="w-5 h-5 text-[#e53935]" />
            <h2 className="text-[24px] font-medium text-[#0a0a0a] tracking-[0.07px]">API Endpoints</h2>
          </div>
          <p className="text-[14px] text-[#717182] tracking-[-0.15px] ml-10">
            Test REST API endpoints and view mock responses for the blood type management system
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-[#717182] bg-[#f1f5f9] px-2.5 py-1 rounded-full border border-[#e2e8f0]">
            Base URL: <code className="font-mono text-[#0a0a0a]">{BASE_URL}</code>
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {(["GET", "POST", "PUT", "PATCH", "DELETE"] as HttpMethod[]).map((method) => {
          const c = METHOD_COLORS[method];
          const total = endpoints.filter((e) => e.method === method).length;
          return (
            <div
              key={method}
              className="rounded-[12px] border p-4"
              style={{ backgroundColor: c.bg, borderColor: c.border }}
            >
              <p className="text-[11px] tracking-[0.5px] uppercase" style={{ color: c.text }}>{method}</p>
              <p className="text-[24px] mt-0.5" style={{ color: c.text }}>{total}</p>
              <p className="text-[11px] text-[#717182]">endpoints</p>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        {/* Category */}
        <div className="flex items-center gap-1 bg-[#f1f5f9] rounded-[10px] p-1">
          {(Object.keys(CATEGORY_LABELS) as Category[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-[8px] text-[11px] tracking-[0.3px] font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === cat
                  ? "bg-white text-[#0a0a0a] shadow-sm"
                  : "text-[#717182] hover:text-[#0a0a0a]"
              }`}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
        {/* Search */}
        <div className="relative flex-1 min-w-[200px] max-w-[320px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#717182]" />
          <input
            type="text"
            placeholder="Search endpoints..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 pl-9 pr-3 rounded-[10px] border border-[#e5e7eb] text-[13px] text-[#0a0a0a] placeholder:text-[#b0b0b0] focus:outline-none focus:ring-2 focus:ring-[#e53935]/20 focus:border-[#e53935]/30 transition-all"
          />
        </div>
        <span className="text-[12px] text-[#717182]">
          {filtered.length} endpoint{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Endpoints List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-[#717182]">
            <Filter className="w-8 h-8 mx-auto mb-3 opacity-40" />
            <p className="text-[14px]">No endpoints match your search</p>
            <p className="text-[12px] mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          filtered.map((ep) => <EndpointCard key={ep.id} endpoint={ep} />)
        )}
      </div>
    </div>
  );
}
