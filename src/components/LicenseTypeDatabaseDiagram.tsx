import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Database, Key, Hash, Type, ToggleLeft, Calendar, Link2 } from "lucide-react";

interface Column { name: string; type: string; constraints: string[]; icon: React.ReactNode; }
interface Table { name: string; color: string; columns: Column[]; }

const tables: Table[] = [
  {
    name: "license_types",
    color: "#e53935",
    columns: [
      { name: "id", type: "INT", constraints: ["PK", "AUTO_INCREMENT"], icon: <Key className="w-3.5 h-3.5" /> },
      { name: "code", type: "VARCHAR(20)", constraints: ["UNIQUE", "NOT NULL"], icon: <Hash className="w-3.5 h-3.5" /> },
      { name: "label", type: "VARCHAR(150)", constraints: ["NOT NULL"], icon: <Type className="w-3.5 h-3.5" /> },
      { name: "purpose_for", type: "VARCHAR(200)", constraints: ["NOT NULL"], icon: <Type className="w-3.5 h-3.5" /> },
      { name: "age_requirement", type: "VARCHAR(20)", constraints: ["NOT NULL"], icon: <Hash className="w-3.5 h-3.5" /> },
      { name: "description", type: "TEXT", constraints: ["NULLABLE"], icon: <Type className="w-3.5 h-3.5" /> },
      { name: "status", type: "ENUM('ACTIVE','INACTIVE','DRAFT')", constraints: ["DEFAULT 'ACTIVE'"], icon: <ToggleLeft className="w-3.5 h-3.5" /> },
      { name: "created_at", type: "TIMESTAMP", constraints: ["DEFAULT NOW()"], icon: <Calendar className="w-3.5 h-3.5" /> },
      { name: "updated_at", type: "TIMESTAMP", constraints: ["ON UPDATE NOW()"], icon: <Calendar className="w-3.5 h-3.5" /> },
      { name: "deleted_at", type: "TIMESTAMP", constraints: ["NULLABLE"], icon: <Calendar className="w-3.5 h-3.5" /> },
    ],
  },
  {
    name: "license_vehicle_types",
    color: "#1d4ed8",
    columns: [
      { name: "id", type: "INT", constraints: ["PK", "AUTO_INCREMENT"], icon: <Key className="w-3.5 h-3.5" /> },
      { name: "license_type_id", type: "INT", constraints: ["FK", "NOT NULL"], icon: <Link2 className="w-3.5 h-3.5" /> },
      { name: "vehicle_category", type: "VARCHAR(50)", constraints: ["NOT NULL"], icon: <Type className="w-3.5 h-3.5" /> },
      { name: "is_primary", type: "BOOLEAN", constraints: ["DEFAULT FALSE"], icon: <ToggleLeft className="w-3.5 h-3.5" /> },
      { name: "created_at", type: "TIMESTAMP", constraints: ["DEFAULT NOW()"], icon: <Calendar className="w-3.5 h-3.5" /> },
    ],
  },
  {
    name: "license_requirements",
    color: "#15803d",
    columns: [
      { name: "id", type: "INT", constraints: ["PK", "AUTO_INCREMENT"], icon: <Key className="w-3.5 h-3.5" /> },
      { name: "license_type_id", type: "INT", constraints: ["FK", "NOT NULL"], icon: <Link2 className="w-3.5 h-3.5" /> },
      { name: "prerequisite_id", type: "INT", constraints: ["FK", "NULLABLE"], icon: <Link2 className="w-3.5 h-3.5" /> },
      { name: "requirement_type", type: "ENUM('EXAM','MEDICAL','TRAINING','DOCUMENT')", constraints: ["NOT NULL"], icon: <ToggleLeft className="w-3.5 h-3.5" /> },
      { name: "description", type: "TEXT", constraints: ["NOT NULL"], icon: <Type className="w-3.5 h-3.5" /> },
      { name: "created_at", type: "TIMESTAMP", constraints: ["DEFAULT NOW()"], icon: <Calendar className="w-3.5 h-3.5" /> },
    ],
  },
  {
    name: "driver_licenses",
    color: "#9333ea",
    columns: [
      { name: "id", type: "INT", constraints: ["PK", "AUTO_INCREMENT"], icon: <Key className="w-3.5 h-3.5" /> },
      { name: "driver_id", type: "INT", constraints: ["FK", "NOT NULL"], icon: <Link2 className="w-3.5 h-3.5" /> },
      { name: "license_type_id", type: "INT", constraints: ["FK", "NOT NULL"], icon: <Link2 className="w-3.5 h-3.5" /> },
      { name: "license_number", type: "VARCHAR(50)", constraints: ["UNIQUE", "NOT NULL"], icon: <Hash className="w-3.5 h-3.5" /> },
      { name: "issued_date", type: "DATE", constraints: ["NOT NULL"], icon: <Calendar className="w-3.5 h-3.5" /> },
      { name: "expiry_date", type: "DATE", constraints: ["NOT NULL"], icon: <Calendar className="w-3.5 h-3.5" /> },
      { name: "issued_by", type: "VARCHAR(100)", constraints: ["DEFAULT 'RTAD'"], icon: <Type className="w-3.5 h-3.5" /> },
      { name: "status", type: "ENUM('VALID','EXPIRED','SUSPENDED','REVOKED')", constraints: ["DEFAULT 'VALID'"], icon: <ToggleLeft className="w-3.5 h-3.5" /> },
      { name: "created_at", type: "TIMESTAMP", constraints: ["DEFAULT NOW()"], icon: <Calendar className="w-3.5 h-3.5" /> },
      { name: "updated_at", type: "TIMESTAMP", constraints: ["ON UPDATE NOW()"], icon: <Calendar className="w-3.5 h-3.5" /> },
    ],
  },
  {
    name: "drivers",
    color: "#ea580c",
    columns: [
      { name: "id", type: "INT", constraints: ["PK", "AUTO_INCREMENT"], icon: <Key className="w-3.5 h-3.5" /> },
      { name: "name", type: "VARCHAR(100)", constraints: ["NOT NULL"], icon: <Type className="w-3.5 h-3.5" /> },
      { name: "phone", type: "VARCHAR(20)", constraints: ["UNIQUE"], icon: <Hash className="w-3.5 h-3.5" /> },
      { name: "nrc_number", type: "VARCHAR(30)", constraints: ["UNIQUE", "NOT NULL"], icon: <Hash className="w-3.5 h-3.5" /> },
      { name: "date_of_birth", type: "DATE", constraints: ["NOT NULL"], icon: <Calendar className="w-3.5 h-3.5" /> },
      { name: "blood_type_id", type: "INT", constraints: ["FK", "NULLABLE"], icon: <Link2 className="w-3.5 h-3.5" /> },
      { name: "status", type: "ENUM('ACTIVE','INACTIVE')", constraints: ["DEFAULT 'ACTIVE'"], icon: <ToggleLeft className="w-3.5 h-3.5" /> },
      { name: "created_at", type: "TIMESTAMP", constraints: ["DEFAULT NOW()"], icon: <Calendar className="w-3.5 h-3.5" /> },
      { name: "updated_at", type: "TIMESTAMP", constraints: ["ON UPDATE NOW()"], icon: <Calendar className="w-3.5 h-3.5" /> },
    ],
  },
];

interface Relation { from: string; fromCol: string; to: string; toCol: string; type: string; }

const relations: Relation[] = [
  { from: "license_vehicle_types", fromCol: "license_type_id", to: "license_types", toCol: "id", type: "Many-to-One" },
  { from: "license_requirements", fromCol: "license_type_id", to: "license_types", toCol: "id", type: "Many-to-One" },
  { from: "license_requirements", fromCol: "prerequisite_id", to: "license_types", toCol: "id", type: "Many-to-One" },
  { from: "driver_licenses", fromCol: "license_type_id", to: "license_types", toCol: "id", type: "Many-to-One" },
  { from: "driver_licenses", fromCol: "driver_id", to: "drivers", toCol: "id", type: "Many-to-One" },
];

interface NodePos { name: string; x: number; y: number; w: number; h: number; color: string; cols: string[]; }

const diagramNodes: NodePos[] = [
  { name: "license_types", x: 350, y: 160, w: 220, h: 240, color: "#e53935", cols: ["id (PK)", "code", "label", "purpose_for", "age_requirement", "description", "status", "created_at", "updated_at", "deleted_at"] },
  { name: "license_vehicle_types", x: 20, y: 20, w: 210, h: 140, color: "#1d4ed8", cols: ["id (PK)", "license_type_id (FK)", "vehicle_category", "is_primary", "created_at"] },
  { name: "license_requirements", x: 700, y: 20, w: 230, h: 160, color: "#15803d", cols: ["id (PK)", "license_type_id (FK)", "prerequisite_id (FK)", "requirement_type", "description", "created_at"] },
  { name: "driver_licenses", x: 20, y: 360, w: 220, h: 230, color: "#9333ea", cols: ["id (PK)", "driver_id (FK)", "license_type_id (FK)", "license_number", "issued_date", "expiry_date", "issued_by", "status", "created_at", "updated_at"] },
  { name: "drivers", x: 700, y: 360, w: 210, h: 210, color: "#ea580c", cols: ["id (PK)", "name", "phone", "nrc_number", "date_of_birth", "blood_type_id (FK)", "status", "created_at", "updated_at"] },
];

interface DiagramEdge { fromNode: string; toNode: string; fromCol: string; toCol: string; label: string; color: string; }

const diagramEdges: DiagramEdge[] = [
  { fromNode: "license_vehicle_types", toNode: "license_types", fromCol: "license_type_id", toCol: "id", label: "N:1", color: "#1d4ed8" },
  { fromNode: "license_requirements", toNode: "license_types", fromCol: "license_type_id", toCol: "id", label: "N:1", color: "#15803d" },
  { fromNode: "license_requirements", toNode: "license_types", fromCol: "prerequisite_id", toCol: "id", label: "N:1", color: "#15803d" },
  { fromNode: "driver_licenses", toNode: "license_types", fromCol: "license_type_id", toCol: "id", label: "N:1", color: "#9333ea" },
  { fromNode: "driver_licenses", toNode: "drivers", fromCol: "driver_id", toCol: "id", label: "N:1", color: "#9333ea" },
];

function getNodeByName(name: string) { return diagramNodes.find((n) => n.name === name)!; }

function getEdgePoints(from: NodePos, to: NodePos) {
  const fcx = from.x + from.w / 2;
  const tcx = to.x + to.w / 2;
  let fx: number, tx: number;
  if (fcx < tcx) { fx = from.x + from.w; tx = to.x; }
  else { fx = from.x; tx = to.x + to.w; }
  return { fx, fy: from.y + from.h / 2, tx, ty: to.y + to.h / 2 };
}

function ERDiagram({ hoveredTable, setHoveredTable, selectedTable, setSelectedTable }: {
  hoveredTable: string | null; setHoveredTable: (t: string | null) => void;
  selectedTable: string | null; setSelectedTable: (t: string | null) => void;
}) {
  const svgW = 960; const svgH = 620;

  const isNodeHighlighted = (name: string) => {
    const active = selectedTable || hoveredTable;
    if (!active) return true;
    if (name === active) return true;
    return diagramEdges.some((e) => (e.fromNode === active && e.toNode === name) || (e.toNode === active && e.fromNode === name));
  };

  const isEdgeHighlighted = (edge: DiagramEdge) => {
    const active = selectedTable || hoveredTable;
    if (!active) return true;
    return edge.fromNode === active || edge.toNode === active;
  };

  return (
    <div className="bg-white rounded-[14px] border border-black/10 overflow-hidden">
      <div className="p-5 border-b border-black/10 flex items-center justify-between">
        <div>
          <p className="text-[16px] font-medium text-[#0a0a0a] tracking-[-0.31px]">Entity Relationship Diagram</p>
          <p className="text-[13px] text-[#717182] tracking-[-0.08px] mt-0.5">Interactive visual diagram — hover or click tables to highlight connections</p>
        </div>
        {selectedTable && (
          <button onClick={() => setSelectedTable(null)} className="text-[12px] text-[#717182] hover:text-[#0a0a0a] px-3 py-1.5 rounded-lg border border-[#e5e7eb] hover:bg-[#f5f5f5] transition-colors cursor-pointer">
            Clear selection
          </button>
        )}
      </div>
      <div className="p-4 overflow-x-auto">
        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full min-w-[700px]" style={{ maxHeight: 580 }}>
          <defs>
            {diagramEdges.map((e, i) => (
              <marker key={`ah-${i}`} id={`ah-lt-${i}`} markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill={e.color} opacity={isEdgeHighlighted(e) ? 0.7 : 0.15} />
              </marker>
            ))}
          </defs>
          {diagramEdges.map((edge, i) => {
            const from = getNodeByName(edge.fromNode);
            const to = getNodeByName(edge.toNode);
            const { fx, fy, tx, ty } = getEdgePoints(from, to);
            const mx = (fx + tx) / 2;
            const highlighted = isEdgeHighlighted(edge);
            return (
              <g key={`edge-${i}`} opacity={highlighted ? 1 : 0.15}>
                <path d={`M${fx},${fy} C${mx},${fy} ${mx},${ty} ${tx},${ty}`} stroke={edge.color} strokeWidth={highlighted ? 2.5 : 1.5} fill="none" strokeDasharray={highlighted ? "none" : "6 4"} markerEnd={`url(#ah-lt-${i})`} />
                <rect x={mx - 16} y={(fy + ty) / 2 - 10} width={32} height={20} rx={6} fill={edge.color} opacity={highlighted ? 0.9 : 0.3} />
                <text x={mx} y={(fy + ty) / 2 + 4} textAnchor="middle" fill="white" fontSize={10} fontWeight={600}>{edge.label}</text>
              </g>
            );
          })}
          {diagramNodes.map((node) => {
            const highlighted = isNodeHighlighted(node.name);
            const rowH = 18;
            return (
              <g key={node.name} opacity={highlighted ? 1 : 0.2} style={{ cursor: "pointer" }}
                onMouseEnter={() => setHoveredTable(node.name)} onMouseLeave={() => setHoveredTable(null)}
                onClick={() => setSelectedTable(selectedTable === node.name ? null : node.name)}>
                <rect x={node.x} y={node.y} width={node.w} height={node.h} rx={10} fill="white" stroke={node.color} strokeWidth={highlighted ? 2 : 1} />
                <rect x={node.x} y={node.y} width={node.w} height={28} rx={10} fill={node.color} />
                <rect x={node.x} y={node.y + 18} width={node.w} height={12} fill={node.color} />
                <text x={node.x + 10} y={node.y + 19} fill="white" fontSize={11} fontWeight={600}>{node.name}</text>
                {node.cols.map((col, ci) => (
                  <text key={ci} x={node.x + 10} y={node.y + 46 + ci * rowH} fill={col.includes("PK") ? node.color : col.includes("FK") ? "#717182" : "#0a0a0a"} fontSize={10} fontWeight={col.includes("PK") ? 600 : 400}>{col}</text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export function LicenseTypeDatabaseDiagram() {
  const navigate = useNavigate();
  const [hoveredTable, setHoveredTable] = useState<string | null>(null);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [hoveredRelation, setHoveredRelation] = useState<number | null>(null);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-5 space-y-5 font-['Inter',sans-serif]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate("/dashboard/license-types")} className="w-9 h-9 rounded-xl border border-[#e5e7eb] flex items-center justify-center hover:bg-[#f5f5f5] transition-all cursor-pointer">
            <ArrowLeft className="w-4 h-4 text-[#717182]" />
          </button>
          <div>
            <h2 className="text-[20px] font-medium text-[#0a0a0a] tracking-[-0.45px] flex items-center gap-2">
              <Database className="w-5 h-5 text-[#e53935]" /> Database Diagram
            </h2>
            <p className="text-[13px] text-[#717182] tracking-[-0.08px] mt-0.5">License type schema with 5 related tables and relationships</p>
          </div>
        </div>
      </div>

      {/* ER Diagram */}
      <ERDiagram hoveredTable={hoveredTable} setHoveredTable={setHoveredTable} selectedTable={selectedTable} setSelectedTable={setSelectedTable} />

      {/* Tables Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {tables.map((table) => (
          <div key={table.name} className="bg-white rounded-[14px] border border-black/10 overflow-hidden hover:shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition-shadow"
            onMouseEnter={() => setHoveredTable(table.name)} onMouseLeave={() => setHoveredTable(null)}>
            <div className="flex items-center gap-3 px-5 py-3.5 border-b border-black/10" style={{ borderTop: `3px solid ${table.color}` }}>
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${table.color}15` }}>
                <Database className="w-3.5 h-3.5" style={{ color: table.color }} />
              </div>
              <p className="text-[14px] font-medium text-[#0a0a0a] tracking-[-0.15px] font-mono">{table.name}</p>
              <span className="ml-auto text-[11px] text-[#717182] bg-[#f5f5f5] px-2 py-0.5 rounded">{table.columns.length} cols</span>
            </div>
            <div className="divide-y divide-[#f7f7f7]">
              {table.columns.map((col) => (
                <div key={col.name} className="flex items-center gap-3 px-5 py-2.5 hover:bg-[#fafafa] transition-colors">
                  <span className="text-[#717182]">{col.icon}</span>
                  <span className="text-[13px] text-[#0a0a0a] tracking-[-0.08px] font-mono flex-1">{col.name}</span>
                  <span className="text-[11px] text-[#717182] font-mono bg-[#f5f5f5] px-2 py-0.5 rounded">{col.type}</span>
                  <div className="flex gap-1">
                    {col.constraints.map((c) => (
                      <span key={c} className={`text-[9px] font-medium px-1.5 py-0.5 rounded uppercase tracking-[0.3px] ${
                        c === "PK" ? "bg-[#fef2f2] text-[#e53935]"
                        : c.includes("FK") ? "bg-[#eff6ff] text-[#1d4ed8]"
                        : c === "UNIQUE" ? "bg-[#f5f3ff] text-[#7c3aed]"
                        : "bg-[#f5f5f5] text-[#717182]"
                      }`}>{c}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Relationships */}
      <div className="bg-white rounded-[14px] border border-black/10 overflow-hidden">
        <div className="px-5 py-4 border-b border-black/10">
          <p className="text-[16px] font-medium text-[#0a0a0a] tracking-[-0.31px]">Table Relationships</p>
          <p className="text-[13px] text-[#717182] tracking-[-0.08px] mt-0.5">{relations.length} foreign key constraints</p>
        </div>
        <div className="divide-y divide-[#f5f5f5]">
          {relations.map((rel, i) => (
            <div key={i} className={`flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 px-5 py-3.5 transition-colors ${hoveredRelation === i ? "bg-[#fafafa]" : ""}`}
              onMouseEnter={() => setHoveredRelation(i)} onMouseLeave={() => setHoveredRelation(null)}>
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <span className="text-[13px] font-mono text-[#0a0a0a] font-medium">{rel.from}</span>
                <span className="text-[11px] text-[#717182] font-mono bg-[#f5f5f5] px-1.5 py-0.5 rounded">.{rel.fromCol}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] font-medium text-white bg-[#e53935] px-2 py-0.5 rounded">{rel.type}</span>
                <span className="text-[#717182]">&rarr;</span>
              </div>
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <span className="text-[13px] font-mono text-[#0a0a0a] font-medium">{rel.to}</span>
                <span className="text-[11px] text-[#717182] font-mono bg-[#f5f5f5] px-1.5 py-0.5 rounded">.{rel.toCol}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
