import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Database, Key, Hash, Type, ToggleLeft, Calendar, Link2, Code2, Layers, ChevronDown, Zap } from "lucide-react";

interface Column {
  name: string;
  type: string;
  constraints: string[];
  icon: React.ReactNode;
}

interface Table {
  name: string;
  color: string;
  columns: Column[];
}

const tables: Table[] = [
  {
    name: "blood_types",
    color: "#e53935",
    columns: [
      { name: "id", type: "INT", constraints: ["PK", "AUTO_INCREMENT"], icon: <Key className="w-3.5 h-3.5" /> },
      { name: "code", type: "VARCHAR(5)", constraints: ["UNIQUE", "NOT NULL"], icon: <Hash className="w-3.5 h-3.5" /> },
      { name: "name", type: "VARCHAR(50)", constraints: ["NOT NULL"], icon: <Type className="w-3.5 h-3.5" /> },
      { name: "rh_factor", type: "ENUM('Positive','Negative')", constraints: ["NOT NULL"], icon: <ToggleLeft className="w-3.5 h-3.5" /> },
      { name: "population_percent", type: "DECIMAL(5,2)", constraints: ["DEFAULT 0"], icon: <Hash className="w-3.5 h-3.5" /> },
      { name: "status", type: "ENUM('Active','Inactive')", constraints: ["DEFAULT 'Active'"], icon: <ToggleLeft className="w-3.5 h-3.5" /> },
      { name: "created_at", type: "TIMESTAMP", constraints: ["DEFAULT NOW()"], icon: <Calendar className="w-3.5 h-3.5" /> },
      { name: "updated_at", type: "TIMESTAMP", constraints: ["ON UPDATE NOW()"], icon: <Calendar className="w-3.5 h-3.5" /> },
      { name: "deleted_at", type: "TIMESTAMP", constraints: ["NULLABLE"], icon: <Calendar className="w-3.5 h-3.5" /> },
    ],
  },
  {
    name: "blood_type_donations",
    color: "#1d4ed8",
    columns: [
      { name: "id", type: "INT", constraints: ["PK", "AUTO_INCREMENT"], icon: <Key className="w-3.5 h-3.5" /> },
      { name: "blood_type_id", type: "INT", constraints: ["FK", "NOT NULL"], icon: <Link2 className="w-3.5 h-3.5" /> },
      { name: "can_donate_to_id", type: "INT", constraints: ["FK", "NOT NULL"], icon: <Link2 className="w-3.5 h-3.5" /> },
      { name: "created_at", type: "TIMESTAMP", constraints: ["DEFAULT NOW()"], icon: <Calendar className="w-3.5 h-3.5" /> },
    ],
  },
  {
    name: "blood_type_acceptances",
    color: "#15803d",
    columns: [
      { name: "id", type: "INT", constraints: ["PK", "AUTO_INCREMENT"], icon: <Key className="w-3.5 h-3.5" /> },
      { name: "blood_type_id", type: "INT", constraints: ["FK", "NOT NULL"], icon: <Link2 className="w-3.5 h-3.5" /> },
      { name: "can_accept_from_id", type: "INT", constraints: ["FK", "NOT NULL"], icon: <Link2 className="w-3.5 h-3.5" /> },
      { name: "created_at", type: "TIMESTAMP", constraints: ["DEFAULT NOW()"], icon: <Calendar className="w-3.5 h-3.5" /> },
    ],
  },
  {
    name: "drivers",
    color: "#9333ea",
    columns: [
      { name: "id", type: "INT", constraints: ["PK", "AUTO_INCREMENT"], icon: <Key className="w-3.5 h-3.5" /> },
      { name: "name", type: "VARCHAR(100)", constraints: ["NOT NULL"], icon: <Type className="w-3.5 h-3.5" /> },
      { name: "phone", type: "VARCHAR(20)", constraints: ["UNIQUE"], icon: <Hash className="w-3.5 h-3.5" /> },
      { name: "blood_type_id", type: "INT", constraints: ["FK", "NULLABLE"], icon: <Link2 className="w-3.5 h-3.5" /> },
      { name: "license_number", type: "VARCHAR(50)", constraints: ["UNIQUE"], icon: <Hash className="w-3.5 h-3.5" /> },
      { name: "status", type: "ENUM('Active','Inactive')", constraints: ["DEFAULT 'Active'"], icon: <ToggleLeft className="w-3.5 h-3.5" /> },
      { name: "created_at", type: "TIMESTAMP", constraints: ["DEFAULT NOW()"], icon: <Calendar className="w-3.5 h-3.5" /> },
      { name: "updated_at", type: "TIMESTAMP", constraints: ["ON UPDATE NOW()"], icon: <Calendar className="w-3.5 h-3.5" /> },
    ],
  },
  {
    name: "customers",
    color: "#ea580c",
    columns: [
      { name: "id", type: "INT", constraints: ["PK", "AUTO_INCREMENT"], icon: <Key className="w-3.5 h-3.5" /> },
      { name: "name", type: "VARCHAR(100)", constraints: ["NOT NULL"], icon: <Type className="w-3.5 h-3.5" /> },
      { name: "phone", type: "VARCHAR(20)", constraints: ["UNIQUE"], icon: <Hash className="w-3.5 h-3.5" /> },
      { name: "email", type: "VARCHAR(100)", constraints: ["NULLABLE"], icon: <Type className="w-3.5 h-3.5" /> },
      { name: "blood_type_id", type: "INT", constraints: ["FK", "NULLABLE"], icon: <Link2 className="w-3.5 h-3.5" /> },
      { name: "status", type: "ENUM('Active','Inactive')", constraints: ["DEFAULT 'Active'"], icon: <ToggleLeft className="w-3.5 h-3.5" /> },
      { name: "created_at", type: "TIMESTAMP", constraints: ["DEFAULT NOW()"], icon: <Calendar className="w-3.5 h-3.5" /> },
      { name: "updated_at", type: "TIMESTAMP", constraints: ["ON UPDATE NOW()"], icon: <Calendar className="w-3.5 h-3.5" /> },
    ],
  },
];

interface Relation {
  from: string;
  fromCol: string;
  to: string;
  toCol: string;
  type: string;
}

const relations: Relation[] = [
  { from: "blood_type_donations", fromCol: "blood_type_id", to: "blood_types", toCol: "id", type: "Many-to-One" },
  { from: "blood_type_donations", fromCol: "can_donate_to_id", to: "blood_types", toCol: "id", type: "Many-to-One" },
  { from: "blood_type_acceptances", fromCol: "blood_type_id", to: "blood_types", toCol: "id", type: "Many-to-One" },
  { from: "blood_type_acceptances", fromCol: "can_accept_from_id", to: "blood_types", toCol: "id", type: "Many-to-One" },
  { from: "drivers", fromCol: "blood_type_id", to: "blood_types", toCol: "id", type: "Many-to-One" },
  { from: "customers", fromCol: "blood_type_id", to: "blood_types", toCol: "id", type: "Many-to-One" },
];

/* ─── ER Diagram Node Positions (SVG coords) ─── */
interface NodePos {
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  cols: string[];
}

const diagramNodes: NodePos[] = [
  { name: "blood_types",           x: 370, y: 170, w: 200, h: 220, color: "#e53935", cols: ["id (PK)", "code", "name", "rh_factor", "population_percent", "status", "created_at", "updated_at", "deleted_at"] },
  { name: "blood_type_donations",  x: 30,  y: 20,  w: 210, h: 130, color: "#1d4ed8", cols: ["id (PK)", "blood_type_id (FK)", "can_donate_to_id (FK)", "created_at"] },
  { name: "blood_type_acceptances",x: 700, y: 20,  w: 220, h: 130, color: "#15803d", cols: ["id (PK)", "blood_type_id (FK)", "can_accept_from_id (FK)", "created_at"] },
  { name: "drivers",               x: 30,  y: 340, w: 200, h: 180, color: "#9333ea", cols: ["id (PK)", "name", "phone", "blood_type_id (FK)", "license_number", "status", "created_at", "updated_at"] },
  { name: "customers",             x: 700, y: 340, w: 200, h: 180, color: "#ea580c", cols: ["id (PK)", "name", "phone", "email", "blood_type_id (FK)", "status", "created_at", "updated_at"] },
];

interface DiagramEdge {
  fromNode: string;
  toNode: string;
  fromCol: string;
  toCol: string;
  label: string;
  color: string;
}

const diagramEdges: DiagramEdge[] = [
  { fromNode: "blood_type_donations",   toNode: "blood_types", fromCol: "blood_type_id",    toCol: "id", label: "N:1", color: "#1d4ed8" },
  { fromNode: "blood_type_donations",   toNode: "blood_types", fromCol: "can_donate_to_id", toCol: "id", label: "N:1", color: "#1d4ed8" },
  { fromNode: "blood_type_acceptances", toNode: "blood_types", fromCol: "blood_type_id",    toCol: "id", label: "N:1", color: "#15803d" },
  { fromNode: "blood_type_acceptances", toNode: "blood_types", fromCol: "can_accept_from_id",toCol: "id", label: "N:1", color: "#15803d" },
  { fromNode: "drivers",                toNode: "blood_types", fromCol: "blood_type_id",    toCol: "id", label: "N:1", color: "#9333ea" },
  { fromNode: "customers",              toNode: "blood_types", fromCol: "blood_type_id",    toCol: "id", label: "N:1", color: "#ea580c" },
];

function getNodeByName(name: string) {
  return diagramNodes.find((n) => n.name === name)!;
}

/* Compute connector attachment points between two nodes */
function getEdgePoints(from: NodePos, to: NodePos) {
  const fcx = from.x + from.w / 2;
  const fcy = from.y + from.h / 2;
  const tcx = to.x + to.w / 2;
  const tcy = to.y + to.h / 2;

  let fx: number, fy: number, tx: number, ty: number;

  // from is left of to
  if (fcx < tcx) {
    fx = from.x + from.w;
    tx = to.x;
  } else {
    fx = from.x;
    tx = to.x + to.w;
  }
  fy = fcy;
  ty = tcy;

  return { fx, fy, tx, ty };
}

function ERDiagram({ hoveredTable, setHoveredTable, selectedTable, setSelectedTable }: {
  hoveredTable: string | null;
  setHoveredTable: (t: string | null) => void;
  selectedTable: string | null;
  setSelectedTable: (t: string | null) => void;
}) {
  const svgW = 950;
  const svgH = 560;

  const isNodeHighlighted = (name: string) => {
    if (selectedTable) {
      if (name === selectedTable) return true;
      return diagramEdges.some(
        (e) =>
          (e.fromNode === selectedTable && e.toNode === name) ||
          (e.toNode === selectedTable && e.fromNode === name)
      );
    }
    if (hoveredTable) {
      if (name === hoveredTable) return true;
      return diagramEdges.some(
        (e) =>
          (e.fromNode === hoveredTable && e.toNode === name) ||
          (e.toNode === hoveredTable && e.fromNode === name)
      );
    }
    return true;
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
          <p className="text-[13px] text-[#717182] tracking-[-0.08px] mt-0.5">
            Interactive visual diagram — hover or click tables to highlight connections
          </p>
        </div>
        {selectedTable && (
          <button
            onClick={() => setSelectedTable(null)}
            className="text-[12px] text-[#717182] hover:text-[#0a0a0a] px-3 py-1.5 rounded-lg border border-[#e5e7eb] hover:bg-[#f5f5f5] transition-colors cursor-pointer"
          >
            Clear selection
          </button>
        )}
      </div>
      <div className="p-4 overflow-x-auto">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full"
          style={{ minWidth: 700, maxHeight: 520 }}
        >
          <defs>
            {diagramEdges.map((edge, i) => (
              <marker
                key={`arrow-${i}`}
                id={`arrow-${i}`}
                viewBox="0 0 10 7"
                refX="9"
                refY="3.5"
                markerWidth="8"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <polygon
                  points="0 0, 10 3.5, 0 7"
                  fill={isEdgeHighlighted(edge) ? edge.color : "#d4d4d4"}
                />
              </marker>
            ))}
            <filter id="nodeShadow" x="-4%" y="-4%" width="108%" height="112%">
              <feDropShadow dx="0" dy="2" stdDeviation="4" floodOpacity="0.08" />
            </filter>
            <filter id="nodeShadowActive" x="-4%" y="-4%" width="108%" height="112%">
              <feDropShadow dx="0" dy="3" stdDeviation="6" floodOpacity="0.15" />
            </filter>
          </defs>

          {/* Connection Lines */}
          {diagramEdges.map((edge, i) => {
            const from = getNodeByName(edge.fromNode);
            const to = getNodeByName(edge.toNode);
            const { fx, fy, tx, ty } = getEdgePoints(from, to);
            const highlighted = isEdgeHighlighted(edge);
            const midX = (fx + tx) / 2;
            // offset duplicate edges between same pair
            const sameEdges = diagramEdges.filter(
              (e) => e.fromNode === edge.fromNode && e.toNode === edge.toNode
            );
            const idx = sameEdges.indexOf(edge);
            const offset = sameEdges.length > 1 ? (idx - (sameEdges.length - 1) / 2) * 22 : 0;

            const cy1 = fy + offset;
            const cy2 = ty + offset;

            return (
              <g key={`edge-${i}`} style={{ transition: "opacity 0.2s" }} opacity={highlighted ? 1 : 0.12}>
                <path
                  d={`M ${fx} ${cy1} C ${midX} ${cy1}, ${midX} ${cy2}, ${tx} ${cy2}`}
                  stroke={highlighted ? edge.color : "#d4d4d4"}
                  strokeWidth={highlighted ? 2 : 1.5}
                  fill="none"
                  strokeDasharray={highlighted ? "none" : "4 3"}
                  markerEnd={`url(#arrow-${i})`}
                />
                {/* Label on the line */}
                {highlighted && (
                  <>
                    <rect
                      x={midX - 16}
                      y={(cy1 + cy2) / 2 - 9}
                      width={32}
                      height={18}
                      rx={9}
                      fill="white"
                      stroke={edge.color}
                      strokeWidth={1}
                    />
                    <text
                      x={midX}
                      y={(cy1 + cy2) / 2 + 4}
                      textAnchor="middle"
                      fontSize={9}
                      fontWeight={600}
                      fill={edge.color}
                    >
                      {edge.label}
                    </text>
                  </>
                )}
                {/* Cardinality markers */}
                {highlighted && (
                  <>
                    {/* "N" on from side */}
                    <circle cx={fx + (fx < tx ? 12 : -12)} cy={cy1} r={8} fill={edge.color} opacity={0.15} />
                    <text
                      x={fx + (fx < tx ? 12 : -12)}
                      y={cy1 + 3.5}
                      textAnchor="middle"
                      fontSize={8}
                      fontWeight={700}
                      fill={edge.color}
                    >
                      N
                    </text>
                    {/* "1" on to side */}
                    <circle cx={tx + (tx < fx ? 12 : -12)} cy={cy2} r={8} fill={edge.color} opacity={0.15} />
                    <text
                      x={tx + (tx < fx ? 12 : -12)}
                      y={cy2 + 3.5}
                      textAnchor="middle"
                      fontSize={8}
                      fontWeight={700}
                      fill={edge.color}
                    >
                      1
                    </text>
                  </>
                )}
              </g>
            );
          })}

          {/* Table Nodes */}
          {diagramNodes.map((node) => {
            const highlighted = isNodeHighlighted(node.name);
            const isActive = selectedTable === node.name || hoveredTable === node.name;
            const rowH = 17;
            const headerH = 30;

            return (
              <g
                key={node.name}
                style={{ cursor: "pointer", transition: "opacity 0.2s" }}
                opacity={highlighted ? 1 : 0.25}
                onMouseEnter={() => setHoveredTable(node.name)}
                onMouseLeave={() => setHoveredTable(null)}
                onClick={() => setSelectedTable(selectedTable === node.name ? null : node.name)}
              >
                {/* Card shadow bg */}
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx={10}
                  fill="white"
                  stroke={isActive ? node.color : "#e5e7eb"}
                  strokeWidth={isActive ? 2 : 1}
                  filter={isActive ? "url(#nodeShadowActive)" : "url(#nodeShadow)"}
                />
                {/* Header bar */}
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={headerH}
                  rx={10}
                  fill={node.color}
                />
                {/* bottom corners of header (cover rounded) */}
                <rect
                  x={node.x}
                  y={node.y + headerH - 10}
                  width={node.w}
                  height={10}
                  fill={node.color}
                />
                {/* Table name */}
                <text
                  x={node.x + 12}
                  y={node.y + 19}
                  fontSize={11}
                  fontWeight={600}
                  fill="white"
                  fontFamily="monospace"
                >
                  {node.name}
                </text>
                {/* Column count badge */}
                <rect
                  x={node.x + node.w - 32}
                  y={node.y + 8}
                  width={22}
                  height={14}
                  rx={7}
                  fill="rgba(255,255,255,0.25)"
                />
                <text
                  x={node.x + node.w - 21}
                  y={node.y + 18.5}
                  fontSize={8}
                  fontWeight={600}
                  fill="white"
                  textAnchor="middle"
                >
                  {node.cols.length}
                </text>
                {/* Columns */}
                {node.cols.map((col, ci) => {
                  const isFK = col.includes("(FK)");
                  const isPK = col.includes("(PK)");
                  const colName = col.replace(" (FK)", "").replace(" (PK)", "");
                  return (
                    <g key={col}>
                      {/* Alternate row stripe */}
                      {ci % 2 === 1 && (
                        <rect
                          x={node.x + 1}
                          y={node.y + headerH + ci * rowH}
                          width={node.w - 2}
                          height={rowH}
                          fill="#f9fafb"
                        />
                      )}
                      {/* FK/PK indicator */}
                      {(isPK || isFK) && (
                        <circle
                          cx={node.x + 12}
                          cy={node.y + headerH + ci * rowH + rowH / 2}
                          r={3}
                          fill={isPK ? node.color : "#1d4ed8"}
                        />
                      )}
                      <text
                        x={node.x + (isPK || isFK ? 20 : 12)}
                        y={node.y + headerH + ci * rowH + 12}
                        fontSize={9.5}
                        fill={isFK ? "#1d4ed8" : isPK ? node.color : "#374151"}
                        fontWeight={isPK ? 600 : isFK ? 500 : 400}
                        fontFamily="monospace"
                      >
                        {colName}
                      </text>
                      {/* Badge */}
                      {isPK && (
                        <>
                          <rect
                            x={node.x + node.w - 30}
                            y={node.y + headerH + ci * rowH + 2}
                            width={20}
                            height={13}
                            rx={3}
                            fill={node.color + "15"}
                            stroke={node.color + "30"}
                            strokeWidth={0.5}
                          />
                          <text
                            x={node.x + node.w - 20}
                            y={node.y + headerH + ci * rowH + 12}
                            fontSize={7}
                            fontWeight={700}
                            fill={node.color}
                            textAnchor="middle"
                          >
                            PK
                          </text>
                        </>
                      )}
                      {isFK && (
                        <>
                          <rect
                            x={node.x + node.w - 30}
                            y={node.y + headerH + ci * rowH + 2}
                            width={20}
                            height={13}
                            rx={3}
                            fill="#eff6ff"
                            stroke="#1d4ed830"
                            strokeWidth={0.5}
                          />
                          <text
                            x={node.x + node.w - 20}
                            y={node.y + headerH + ci * rowH + 12}
                            fontSize={7}
                            fontWeight={700}
                            fill="#1d4ed8"
                            textAnchor="middle"
                          >
                            FK
                          </text>
                        </>
                      )}
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
      {/* Legend */}
      <div className="px-5 py-3 border-t border-black/5 flex flex-wrap items-center gap-4">
        <span className="text-[11px] text-[#717182] tracking-[0.5px] uppercase">Legend:</span>
        {diagramNodes.map((node) => (
          <div key={node.name} className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded" style={{ backgroundColor: node.color }} />
            <span className="text-[11px] text-[#4b5563] font-mono">{node.name}</span>
          </div>
        ))}
        <div className="w-px h-4 bg-[#e5e7eb]" />
        <div className="flex items-center gap-1.5">
          <svg width="20" height="10"><line x1="0" y1="5" x2="20" y2="5" stroke="#717182" strokeWidth="1.5" markerEnd="url(#legend-arrow)" /><defs><marker id="legend-arrow" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="6" markerHeight="5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#717182" /></marker></defs></svg>
          <span className="text-[11px] text-[#4b5563]">Foreign Key</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[9px] font-bold text-[#717182] border border-[#d4d4d4] rounded px-1">N:1</span>
          <span className="text-[11px] text-[#4b5563]">Many-to-One</span>
        </div>
      </div>
    </div>
  );
}

function ConstraintBadge({ constraint }: { constraint: string }) {
  const colors: Record<string, string> = {
    PK: "bg-[#fef2f2] text-[#e53935] border-[#e53935]/20",
    FK: "bg-[#eff6ff] text-[#1d4ed8] border-[#1d4ed8]/20",
    UNIQUE: "bg-[#faf5ff] text-[#9333ea] border-[#9333ea]/20",
    "NOT NULL": "bg-[#fefce8] text-[#a16207] border-[#a16207]/20",
    NULLABLE: "bg-[#f1f5f9] text-[#64748b] border-[#64748b]/20",
    AUTO_INCREMENT: "bg-[#f0fdf4] text-[#15803d] border-[#15803d]/20",
  };
  const cls = colors[constraint] || "bg-[#f1f5f9] text-[#64748b] border-[#64748b]/20";
  return (
    <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] tracking-[0.3px] uppercase border ${cls}`}>
      {constraint}
    </span>
  );
}

function TableCard({ table, isHighlighted, onHover, onClick }: {
  table: Table;
  isHighlighted: boolean;
  onHover: (name: string | null) => void;
  onClick: (name: string) => void;
}) {
  return (
    <div
      className={`bg-white rounded-[14px] border overflow-hidden shadow-sm transition-all duration-200 cursor-pointer ${
        isHighlighted ? "border-black/10 opacity-100 scale-100" : "border-black/5 opacity-40 scale-[0.98]"
      }`}
      onMouseEnter={() => onHover(table.name)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onClick(table.name)}
    >
      {/* Table Header */}
      <div
        className="px-5 py-3.5 flex items-center gap-2.5"
        style={{ backgroundColor: table.color + "10", borderBottom: `2px solid ${table.color}` }}
      >
        <Database className="w-4 h-4" style={{ color: table.color }} />
        <span className="text-[14px] font-medium tracking-[-0.15px]" style={{ color: table.color }}>
          {table.name}
        </span>
        <span className="ml-auto text-[11px] text-[#717182] bg-white/80 px-2 py-0.5 rounded-full border border-black/5">
          {table.columns.length} columns
        </span>
      </div>
      {/* Columns */}
      <div className="divide-y divide-black/5">
        {table.columns.map((col) => (
          <div key={col.name} className="px-5 py-2.5 flex items-center gap-3 hover:bg-[#fafafa] transition-colors">
            <span className="text-[#717182]/60">{col.icon}</span>
            <span className="text-[13px] text-[#0a0a0a] tracking-[-0.08px] min-w-[140px]">{col.name}</span>
            <span className="text-[12px] text-[#717182] font-mono tracking-[-0.08px] min-w-[160px]">{col.type.startsWith("ENUM") ? col.type.toUpperCase() : col.type}</span>
            <div className="flex flex-wrap gap-1 ml-auto">
              {col.constraints.map((c) => (
                <ConstraintBadge key={c} constraint={c} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BloodTypeDatabaseDiagram() {
  const navigate = useNavigate();
  const [hoveredTable, setHoveredTable] = useState<string | null>(null);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [showQueryDropdown, setShowQueryDropdown] = useState(false);
  const [showMigrationDropdown, setShowMigrationDropdown] = useState(false);

  const activeTable = selectedTable || hoveredTable;

  const isTableHighlighted = (name: string) => {
    if (!activeTable) return true;
    if (name === activeTable) return true;
    return diagramEdges.some(
      (e) =>
        (e.fromNode === activeTable && e.toNode === name) ||
        (e.toNode === activeTable && e.fromNode === name)
    );
  };

  const isRelationHighlighted = (rel: Relation) => {
    if (!activeTable) return true;
    return rel.from === activeTable || rel.to === activeTable;
  };

  return (
    <div className="space-y-6 p-[20px]">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <button
              onClick={() => navigate("/dashboard/blood-types")}
              className="w-8 h-8 rounded-lg border border-[#e5e7eb] flex items-center justify-center hover:bg-[#f5f5f5] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#717182]" />
            </button>
            <Database className="w-5 h-5 text-[#1e293b]" />
            <h2 className="text-[24px] font-medium text-[#0a0a0a] tracking-[0.07px]">Database Diagram</h2>
          </div>
          <p className="text-[14px] text-[#717182] tracking-[-0.15px] ml-10">
            Entity relationship diagram for blood type management system
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap justify-end">
          {/* Query Statement Dropdown */}
          <div className="relative">
            <button
              onClick={() => { setShowQueryDropdown(!showQueryDropdown); setShowMigrationDropdown(false); }}
              className="h-9 px-4 rounded-[10px] text-[13px] font-medium flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap border border-[#e5e7eb] bg-white hover:bg-[#f9fafb] text-[#0a0a0a] shadow-sm"
            >
              <Code2 className="w-4 h-4 text-[#717182]" />
              Query Statements
              <span className="text-[10px] bg-[#f1f5f9] text-[#717182] px-1.5 py-0.5 rounded-full">6</span>
              <ChevronDown className={`w-3.5 h-3.5 text-[#717182] transition-transform ${showQueryDropdown ? "rotate-180" : ""}`} />
            </button>
            {showQueryDropdown && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowQueryDropdown(false)} />
                <div className="absolute right-0 top-full mt-1.5 z-50 w-52 bg-white rounded-xl border border-black/10 shadow-lg overflow-hidden">
                  <div className="px-3 py-2 border-b border-[#f0f0f0]">
                    <p className="text-[11px] text-[#717182] tracking-[0.5px] uppercase">Select Language</p>
                  </div>
                  <div className="py-1">
                    {[
                      { key: "csharp", label: "C#", icon: "C#", color: "#682876", bg: "#f3e8ff" },
                      { key: "laravel", label: "Laravel", icon: "L", color: "#e74430", bg: "#fef2f2" },
                      { key: "nodejs", label: "Node.js", icon: "N", color: "#3c873a", bg: "#f0fdf4" },
                      { key: "python", label: "Python", icon: "Py", color: "#3776ab", bg: "#eff6ff" },
                      { key: "java", label: "Java", icon: "J", color: "#f89820", bg: "#fffbeb" },
                      { key: "golang", label: "Golang", icon: "Go", color: "#00add8", bg: "#ecfeff" },
                    ].map((lang) => (
                      <button
                        key={lang.key}
                        onClick={() => { navigate(`/dashboard/blood-types/query-statements/${lang.key}`); setShowQueryDropdown(false); }}
                        className="w-full flex items-center gap-3 px-3 py-2 hover:bg-[#f9fafb] transition-colors cursor-pointer text-left"
                      >
                        <span
                          className="w-6 h-6 rounded-md text-[10px] font-bold flex items-center justify-center text-white shrink-0"
                          style={{ backgroundColor: lang.color }}
                        >
                          {lang.icon}
                        </span>
                        <span className="text-[13px] text-[#0a0a0a] tracking-[-0.08px]">{lang.label}</span>
                        <Code2 className="w-3.5 h-3.5 text-[#b0b0b0] ml-auto" />
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
          {/* Migration Dropdown */}
          <div className="relative">
            <button
              onClick={() => { setShowMigrationDropdown(!showMigrationDropdown); setShowQueryDropdown(false); }}
              className="h-9 px-4 rounded-[10px] text-[13px] font-medium flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap border border-[#e5e7eb] bg-white hover:bg-[#f9fafb] text-[#0a0a0a] shadow-sm"
            >
              <Layers className="w-4 h-4 text-[#717182]" />
              Migration
              <span className="text-[10px] bg-[#f1f5f9] text-[#717182] px-1.5 py-0.5 rounded-full">6</span>
              <ChevronDown className={`w-3.5 h-3.5 text-[#717182] transition-transform ${showMigrationDropdown ? "rotate-180" : ""}`} />
            </button>
            {showMigrationDropdown && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowMigrationDropdown(false)} />
                <div className="absolute right-0 top-full mt-1.5 z-50 w-52 bg-white rounded-xl border border-black/10 shadow-lg overflow-hidden">
                  <div className="px-3 py-2 border-b border-[#f0f0f0]">
                    <p className="text-[11px] text-[#717182] tracking-[0.5px] uppercase">Select Language</p>
                  </div>
                  <div className="py-1">
                    {[
                      { key: "csharp", label: "C#", icon: "C#", color: "#682876", bg: "#f3e8ff" },
                      { key: "laravel", label: "Laravel", icon: "L", color: "#e74430", bg: "#fef2f2" },
                      { key: "nodejs", label: "Node.js", icon: "N", color: "#3c873a", bg: "#f0fdf4" },
                      { key: "python", label: "Python", icon: "Py", color: "#3776ab", bg: "#eff6ff" },
                      { key: "java", label: "Java", icon: "J", color: "#f89820", bg: "#fffbeb" },
                      { key: "golang", label: "Golang", icon: "Go", color: "#00add8", bg: "#ecfeff" },
                    ].map((lang) => (
                      <button
                        key={`mig-${lang.key}`}
                        onClick={() => { navigate(`/dashboard/blood-types/migrations/${lang.key}`); setShowMigrationDropdown(false); }}
                        className="w-full flex items-center gap-3 px-3 py-2 hover:bg-[#f9fafb] transition-colors cursor-pointer text-left"
                      >
                        <span
                          className="w-6 h-6 rounded-md text-[10px] font-bold flex items-center justify-center text-white shrink-0"
                          style={{ backgroundColor: lang.color }}
                        >
                          {lang.icon}
                        </span>
                        <span className="text-[13px] text-[#0a0a0a] tracking-[-0.08px]">{lang.label}</span>
                        <Layers className="w-3.5 h-3.5 text-[#b0b0b0] ml-auto" />
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
          {/* API Endpoints Button */}
          <div className="w-px h-6 bg-[#e5e7eb]" />
          <button
            onClick={() => navigate("/dashboard/blood-types/api-endpoints")}
            className="h-9 px-4 rounded-[10px] text-[13px] font-medium flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap border border-[#e53935]/20 bg-[#fef2f2] hover:bg-[#fee2e2] text-[#e53935] shadow-sm"
          >
            <Zap className="w-4 h-4" />
            API Endpoints
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-[14px] border border-black/10 p-5">
          <p className="text-[13px] text-[#717182] tracking-[-0.08px]">Total Tables</p>
          <p className="text-[28px] text-[#0a0a0a] tracking-[0.38px] mt-1">{tables.length}</p>
        </div>
        <div className="bg-white rounded-[14px] border border-black/10 p-5">
          <p className="text-[13px] text-[#717182] tracking-[-0.08px]">Total Columns</p>
          <p className="text-[28px] text-[#0a0a0a] tracking-[0.38px] mt-1">
            {tables.reduce((acc, t) => acc + t.columns.length, 0)}
          </p>
        </div>
        <div className="bg-white rounded-[14px] border border-black/10 p-5">
          <p className="text-[13px] text-[#717182] tracking-[-0.08px]">Relationships</p>
          <p className="text-[28px] text-[#0a0a0a] tracking-[0.38px] mt-1">{relations.length}</p>
        </div>
      </div>

      {/* ER Diagram */}
      <ERDiagram
        hoveredTable={hoveredTable}
        setHoveredTable={setHoveredTable}
        selectedTable={selectedTable}
        setSelectedTable={setSelectedTable}
      />

      {/* Relationships Card */}
      <div className="bg-white rounded-[14px] border border-black/10">
        <div className="p-5 border-b border-black/10">
          <p className="text-[16px] font-medium text-[#0a0a0a] tracking-[-0.31px]">Relationships</p>
          <p className="text-[13px] text-[#717182] tracking-[-0.08px] mt-0.5">Foreign key relationships between tables</p>
        </div>
        <div className="divide-y divide-black/5">
          {relations.map((rel, i) => {
            const highlighted = isRelationHighlighted(rel);
            const fromColor = tables.find((t) => t.name === rel.from)?.color || "#1d4ed8";
            return (
              <div
                key={i}
                className={`px-5 py-3 flex items-center gap-3 transition-all duration-200 ${
                  highlighted ? "hover:bg-[#fafafa] opacity-100" : "opacity-30"
                }`}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: fromColor }} />
                <span className="text-[13px] font-mono tracking-[-0.08px]" style={{ color: fromColor }}>{rel.from}</span>
                <span className="text-[12px] text-[#717182]">.{rel.fromCol}</span>
                <svg width="20" height="10" className="mx-1">
                  <defs>
                    <marker id={`rel-arrow-${i}`} viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="6" markerHeight="5" orient="auto">
                      <polygon points="0 0, 10 3.5, 0 7" fill={highlighted ? fromColor : "#d4d4d4"} />
                    </marker>
                  </defs>
                  <line x1="0" y1="5" x2="18" y2="5" stroke={highlighted ? fromColor : "#d4d4d4"} strokeWidth="1.5" markerEnd={`url(#rel-arrow-${i})`} />
                </svg>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#f1f5f9] text-[#64748b] border border-[#e2e8f0]">
                  {rel.type}
                </span>
                <span className="text-[13px] font-mono text-[#e53935] tracking-[-0.08px]">{rel.to}</span>
                <span className="text-[12px] text-[#717182]">.{rel.toCol}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tables */}
      <div>
        <p className="text-[16px] font-medium text-[#0a0a0a] tracking-[-0.31px] mb-4">Table Structures</p>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {tables.map((table) => (
            <TableCard
              key={table.name}
              table={table}
              isHighlighted={isTableHighlighted(table.name)}
              onHover={setHoveredTable}
              onClick={(name) => setSelectedTable(selectedTable === name ? null : name)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}