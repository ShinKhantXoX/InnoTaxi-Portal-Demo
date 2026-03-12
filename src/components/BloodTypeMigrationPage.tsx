import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Copy, Check, Code2, Database, Layers, Table2, Search } from "lucide-react";

export type Db = "mysql" | "postgresql";
export type MigCategory = "all" | "schema" | "seed";

export interface MigrationItem {
  label: string;
  tag: string;
  tagColor: string;
  tagBg: string;
  category: MigCategory;
  mysql: string;
  postgresql: string;
}

export interface MigLangConfig {
  key: string;
  label: string;
  shortLabel: string;
  color: string;
  bg: string;
  fileName: string;
  subtitle: string;
}

export function BloodTypeMigrationPage({ lang, migrations }: { lang: MigLangConfig; migrations: MigrationItem[] }) {
  const navigate = useNavigate();
  const [activeDb, setActiveDb] = useState<Db>("mysql");
  const [activeCategory, setActiveCategory] = useState<MigCategory>("all");
  const [expandedItem, setExpandedItem] = useState<number>(0);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const categoryConfig: { key: MigCategory; label: string; icon: React.ReactNode; count: number }[] = [
    { key: "all", label: "All Migrations", icon: <Layers className="w-3.5 h-3.5" />, count: migrations.length },
    { key: "schema", label: "Schema", icon: <Table2 className="w-3.5 h-3.5" />, count: migrations.filter((m) => m.category === "schema").length },
    { key: "seed", label: "Seeder", icon: <Database className="w-3.5 h-3.5" />, count: migrations.filter((m) => m.category === "seed").length },
  ];

  const dbConfig: { key: Db; label: string }[] = [
    { key: "mysql", label: "MySQL" },
    { key: "postgresql", label: "PostgreSQL" },
  ];

  const filteredMigrations = migrations.filter((m) => {
    const matchCategory = activeCategory === "all" || m.category === activeCategory;
    const matchSearch =
      !searchTerm ||
      m.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.tag.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  const handleCopy = (idx: number, code: string) => {
    try { navigator.clipboard.writeText(code); } catch {}
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const langs = [
    { key: "csharp", label: "C#", color: "#682876", bg: "#f3e8ff" },
    { key: "laravel", label: "Laravel", color: "#e74430", bg: "#fef2f2" },
    { key: "nodejs", label: "Node.js", color: "#3c873a", bg: "#f0fdf4" },
    { key: "python", label: "Python", color: "#3776ab", bg: "#eff6ff" },
    { key: "java", label: "Java", color: "#f89820", bg: "#fffbeb" },
    { key: "golang", label: "Golang", color: "#00add8", bg: "#ecfeff" },
  ];

  return (
    <div className="space-y-6 p-[20px]">
      {/* Page Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <button
              onClick={() => navigate("/dashboard/blood-types/database-diagram")}
              className="w-8 h-8 rounded-lg border border-[#e5e7eb] flex items-center justify-center hover:bg-[#f5f5f5] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#717182]" />
            </button>
            <span
              className="w-7 h-7 rounded-lg text-[11px] font-bold flex items-center justify-center text-white"
              style={{ backgroundColor: lang.color }}
            >
              {lang.shortLabel}
            </span>
            <h2 className="text-[24px] font-medium text-[#0a0a0a] tracking-[0.07px]">
              {lang.label} Migration
            </h2>
          </div>
          <p className="text-[14px] text-[#717182] tracking-[-0.15px] ml-10">
            Database schema migrations & seeders for blood type management system
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {langs
            .filter((l) => l.key !== lang.key)
            .map((l) => (
              <button
                key={l.key}
                onClick={() => navigate(`/dashboard/blood-types/migrations/${l.key}`)}
                className="h-8 px-3 rounded-[10px] text-[12px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap border"
                style={{ backgroundColor: l.bg, color: l.color, borderColor: `${l.color}30` }}
              >
                <Layers className="w-3 h-3" />
                {l.label}
              </button>
            ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-[14px] border border-black/10 p-5">
          <p className="text-[13px] text-[#717182] tracking-[-0.08px]">Total Migrations</p>
          <p className="text-[28px] text-[#0a0a0a] tracking-[0.38px] mt-1">{migrations.length}</p>
        </div>
        <div className="bg-white rounded-[14px] border border-black/10 p-5">
          <p className="text-[13px] text-[#717182] tracking-[-0.08px]">Schema Migrations</p>
          <p className="text-[28px] text-[#0a0a0a] tracking-[0.38px] mt-1">
            {migrations.filter((m) => m.category === "schema").length}
          </p>
        </div>
        <div className="bg-white rounded-[14px] border border-black/10 p-5">
          <p className="text-[13px] text-[#717182] tracking-[-0.08px]">Seeders</p>
          <p className="text-[28px] text-[#0a0a0a] tracking-[0.38px] mt-1">
            {migrations.filter((m) => m.category === "seed").length}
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
              style={{ backgroundColor: lang.bg }}
            >
              <Layers className="w-4 h-4" style={{ color: lang.color }} />
            </div>
            <div>
              <p className="text-[15px] font-medium text-[#0a0a0a] tracking-[-0.31px]">
                Database Migration — {lang.label}
              </p>
              <p className="text-[12px] text-[#717182] tracking-[-0.08px]">
                {lang.subtitle}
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
                  setExpandedItem(0);
                }}
                className={`inline-flex items-center gap-2 h-9 px-4 rounded-xl text-[13px] font-medium transition-all cursor-pointer border ${
                  activeCategory === cat.key
                    ? "shadow-sm"
                    : "border-transparent bg-[#f5f5f5] text-[#717182] hover:bg-[#ebebeb]"
                }`}
                style={
                  activeCategory === cat.key
                    ? { backgroundColor: lang.bg, color: lang.color, borderColor: `${lang.color}30` }
                    : undefined
                }
              >
                {cat.icon}
                {cat.label}
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    activeCategory === cat.key ? "bg-black/5" : "bg-black/5 text-[#717182]"
                  }`}
                  style={activeCategory === cat.key ? { color: lang.color } : undefined}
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
                placeholder="Search migrations..."
                className="h-9 pl-8 pr-3 rounded-xl border border-[#e5e7eb] text-[13px] text-[#0a0a0a] placeholder:text-[#b0b0b0] focus:outline-none focus:ring-1 w-48 transition-all"
                style={{ borderColor: searchTerm ? `${lang.color}60` : undefined }}
              />
            </div>
          </div>
        </div>

        {/* Migration List */}
        <div className="divide-y divide-[#f5f5f5]">
          {filteredMigrations.length === 0 ? (
            <div className="py-16 text-center">
              <Search className="w-8 h-8 text-[#d4d4d4] mx-auto mb-3" />
              <p className="text-[14px] text-[#717182]">No migrations match your search</p>
            </div>
          ) : (
            filteredMigrations.map((migration, idx) => {
              const code = activeDb === "mysql" ? migration.mysql : migration.postgresql;
              const isExpanded = expandedItem === idx;
              const globalIdx = migrations.indexOf(migration);

              return (
                <div key={`${activeCategory}-${idx}`}>
                  {/* Migration Header */}
                  <button
                    onClick={() => setExpandedItem(isExpanded ? -1 : idx)}
                    className="w-full flex items-center justify-between px-6 py-3.5 hover:bg-[#fafafa] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="w-6 h-6 rounded-md text-[10px] font-bold flex items-center justify-center"
                        style={
                          isExpanded
                            ? { backgroundColor: lang.color, color: "white" }
                            : { backgroundColor: "#f5f5f5", color: "#717182" }
                        }
                      >
                        {globalIdx + 1}
                      </span>
                      <span
                        className={`text-[13px] tracking-[-0.08px] ${
                          isExpanded ? "text-[#0a0a0a] font-medium" : "text-[#717182]"
                        }`}
                      >
                        {migration.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className="text-[10px] font-medium uppercase tracking-[0.5px] px-2 py-0.5 rounded"
                        style={{ backgroundColor: migration.tagBg, color: migration.tagColor }}
                      >
                        {migration.tag}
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
                              {lang.fileName} —{" "}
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
