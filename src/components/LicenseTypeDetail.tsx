import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { licenseTypeData } from "./LicenseTypeList";
import {
  FileText, ArrowLeft, Users, Car, ShieldCheck, BarChart3,
  Info, ChevronRight, Copy, Check, TrendingUp, Clock, Calendar,
  MapPin, AlertTriangle,
} from "lucide-react";

const statusConfig: Record<string, { bg: string; text: string; dot: string; label: string }> = {
  ACTIVE: { bg: "bg-[#d0fae5]", text: "text-[#007a55]", dot: "bg-[#007a55]", label: "ACTIVE" },
  INACTIVE: { bg: "bg-[#fff1f2]", text: "text-[#e7000b]", dot: "bg-[#e7000b]", label: "INACTIVE" },
  DRAFT: { bg: "bg-[#fef3c6]", text: "text-[#bb4d00]", dot: "bg-[#bb4d00]", label: "DRAFT" },
};

// Category groupings for the vehicle compatibility grid
const vehicleCategories = [
  { code: "Sedan", label: "Sedan / Saloon" },
  { code: "SUV", label: "SUV / Jeep" },
  { code: "Pickup", label: "Pickup Truck" },
  { code: "Van", label: "Van / Minibus" },
  { code: "Truck", label: "Truck (Light)" },
  { code: "HeavyTruck", label: "Heavy Truck" },
  { code: "Bus", label: "Bus / Coach" },
  { code: "Motorcycle", label: "Motorcycle" },
  { code: "ThreeWheel", label: "Three-Wheeler" },
  { code: "Tractor", label: "Tractor / Agri" },
  { code: "Special", label: "Special Vehicle" },
  { code: "Electric", label: "Electric Vehicle" },
];

function getVehicleCompatibility(label: string): string[] {
  const l = label.toLowerCase();
  if (l.includes("light vehicle") || l.includes("ka kha)")) return ["Sedan", "SUV", "Pickup"];
  if (l.includes("private sedan")) return ["Sedan"];
  if (l.includes("suv")) return ["SUV", "Pickup"];
  if (l.includes("van") || l.includes("minibus")) return ["Van"];
  if (l.includes("heavy vehicle") || l.includes("ka kha kha")) return ["Truck", "HeavyTruck", "Bus"];
  if (l.includes("medium truck")) return ["Truck"];
  if (l.includes("heavy truck") || l.includes("trailer")) return ["HeavyTruck"];
  if (l.includes("tanker")) return ["HeavyTruck", "Special"];
  if (l.includes("container")) return ["HeavyTruck"];
  if (l.includes("crane")) return ["HeavyTruck", "Special"];
  if (l.includes("taxi") || l.includes("public hire")) return ["Sedan", "SUV"];
  if (l.includes("ride-hailing")) return ["Sedan", "SUV"];
  if (l.includes("premium hire")) return ["Sedan", "SUV"];
  if (l.includes("airport taxi")) return ["Sedan", "SUV", "Van"];
  if (l.includes("hotel shuttle")) return ["Van", "SUV"];
  if (l.includes("delivery vehicle")) return ["Sedan", "SUV", "Pickup", "Van"];
  if (l.includes("city bus") || l.includes("ybs")) return ["Bus"];
  if (l.includes("intercity coach")) return ["Bus"];
  if (l.includes("express highway")) return ["Bus"];
  if (l.includes("school bus")) return ["Bus", "Van"];
  if (l.includes("tourist bus")) return ["Bus"];
  if (l.includes("water festival")) return ["Bus"];
  if (l.includes("motorcycle") && l.includes("standard")) return ["Motorcycle"];
  if (l.includes("motorcycle") && l.includes("heavy")) return ["Motorcycle"];
  if (l.includes("motorcycle") && l.includes("commercial")) return ["Motorcycle"];
  if (l.includes("motorcycle") && l.includes("learner")) return ["Motorcycle"];
  if (l.includes("motorcycle") || l.includes("(sa)")) return ["Motorcycle"];
  if (l.includes("trishaw")) return ["Motorcycle", "ThreeWheel"];
  if (l.includes("three-wheeler") || l.includes("rickshaw")) return ["ThreeWheel"];
  if (l.includes("e-bike") || l.includes("e-scooter")) return ["Motorcycle", "Electric"];
  if (l.includes("tractor") || l.includes("agricultural") || l.includes("(nya)")) return ["Tractor"];
  if (l.includes("farm tractor")) return ["Tractor"];
  if (l.includes("heavy machinery")) return ["Tractor", "Special"];
  if (l.includes("power tiller")) return ["Tractor"];
  if (l.includes("learner") && l.includes("car")) return ["Sedan", "SUV", "Pickup"];
  if (l.includes("learner")) return ["Sedan", "SUV", "Pickup", "Motorcycle"];
  if (l.includes("special purpose") || l.includes("ambulance")) return ["Special", "Van"];
  if (l.includes("electric vehicle")) return ["Electric", "Sedan", "SUV"];
  if (l.includes("military")) return ["Truck", "HeavyTruck", "Special"];
  if (l.includes("rental car")) return ["Sedan", "SUV", "Pickup"];
  if (l.includes("diplomatic") || l.includes("international")) return ["Sedan", "SUV", "Pickup", "Van"];
  if (l.includes("water taxi")) return ["Special"];
  if (l.includes("senior")) return ["Sedan", "SUV", "Pickup"];
  if (l.includes("instructor")) return ["Sedan", "SUV", "Pickup", "Motorcycle"];
  return ["Sedan", "SUV"];
}

export function LicenseTypeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const lt = licenseTypeData.find((l) => l.id === id);

  if (!lt) {
    return (
      <div className="flex flex-col items-center justify-center py-32 px-6">
        <div className="w-20 h-20 rounded-full bg-[#fef2f2] flex items-center justify-center mb-6">
          <FileText className="w-9 h-9 text-[#e53935]/40" />
        </div>
        <p className="text-[18px] text-[#0a0a0a] mb-1">License type not found</p>
        <p className="text-[14px] text-[#717182] mb-6">The requested license type does not exist in the system.</p>
        <button
          onClick={() => navigate("/dashboard/license-types")}
          className="h-10 px-5 bg-[#e53935] hover:bg-[#c62828] text-white rounded-[10px] text-[13px] font-medium transition-colors cursor-pointer"
        >
          Back to License Types
        </button>
      </div>
    );
  }

  const sc = statusConfig[lt.status];
  const compatible = getVehicleCompatibility(lt.label);
  const driverCount = Math.floor(Math.random() * 800 + 100);
  const issuedCount = Math.floor(Math.random() * 2000 + 500);
  const renewalRate = Math.floor(Math.random() * 30 + 60);

  const handleCopy = (field: string, value: string) => {
    try { navigator.clipboard.writeText(value); } catch {}
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1500);
  };

  return (
    <div className="min-h-full">
      {/* Top Bar */}
      <div className="sticky top-0 z-10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/dashboard/license-types")}
              className="w-9 h-9 rounded-xl border border-[#e5e7eb] flex items-center justify-center hover:bg-[#f5f5f5] hover:border-[#d1d5db] transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#717182]" />
            </button>
            <div className="flex items-center gap-2 text-[13px] text-[#717182]">
              <span className="hover:text-[#0a0a0a] cursor-pointer transition-colors" onClick={() => navigate("/dashboard/license-types")}>License Types</span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-[#0a0a0a] font-medium truncate max-w-[200px]">{lt.label}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-medium uppercase tracking-[0.5px] ${sc.bg} ${sc.text}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
              {sc.label}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-5">
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#dc2626] via-[#e53935] to-[#ef5350] rounded-2xl p-5 sm:p-6 lg:p-8">
          <div className="absolute inset-0 opacity-[0.07]">
            <div className="absolute top-[-20%] right-[-5%] w-[300px] h-[300px] rounded-full border-[40px] border-white" />
            <div className="absolute bottom-[-30%] left-[-5%] w-[200px] h-[200px] rounded-full border-[30px] border-white" />
          </div>
          
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-[88px] h-[88px] bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white text-[14px] font-medium shrink-0 border border-white/20 leading-tight text-center px-2">
              {lt.code}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white/70 text-[13px] tracking-[-0.08px] mb-1">Myanmar Driving License Type</p>
              <h2 className="text-white text-[24px] lg:text-[28px] font-medium tracking-[0.07px] mb-3">{lt.label}</h2>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2 text-white/80 text-[13px]">
                  <MapPin className="w-4 h-4" />
                  <span>Purpose: <span className="text-white font-medium">{lt.purposeFor}</span></span>
                </div>
                <div className="w-px h-4 bg-white/20 hidden sm:block" />
                <div className="flex items-center gap-2 text-white/80 text-[13px]">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Min. Age: <span className="text-white font-medium">{lt.ageRequirement}</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Active Drivers", value: driverCount, icon: Car, color: "#1d4ed8", bg: "#eff6ff", trend: "+12%" },
            { label: "Total Issued", value: issuedCount, icon: Users, color: "#15803d", bg: "#f0fdf4", trend: "+18%" },
            { label: "Renewal Rate", value: `${renewalRate}%`, icon: TrendingUp, color: "#7c3aed", bg: "#f5f3ff", trend: "+5%" },
            { label: "Vehicle Types", value: compatible.length, icon: BarChart3, color: "#b45309", bg: "#fffbeb", trend: null },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl border border-black/[0.06] p-5 hover:shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: stat.bg }}>
                  <stat.icon className="w-[18px] h-[18px]" style={{ color: stat.color }} />
                </div>
                {stat.trend && (
                  <span className="text-[11px] font-medium text-[#15803d] bg-[#f0fdf4] px-2 py-0.5 rounded-full">
                    {stat.trend}
                  </span>
                )}
              </div>
              <p className="text-[12px] text-[#717182] tracking-[-0.08px] mb-1">{stat.label}</p>
              <p className="text-[24px] text-[#0a0a0a] tracking-[0.38px]">
                {typeof stat.value === "number" ? stat.value.toLocaleString() : stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Vehicle Compatibility Grid */}
        <div className="bg-white rounded-2xl border border-black/[0.06] overflow-hidden">
          <div className="px-6 pt-5 pb-4 border-b border-[#f0f0f0]">
            <div className="flex items-center gap-3 mb-1.5">
              <div className="w-8 h-8 rounded-lg bg-[#fef2f2] flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-[#e53935]" />
              </div>
              <div>
                <p className="text-[15px] font-medium text-[#0a0a0a] tracking-[-0.31px]">Vehicle Compatibility</p>
                <p className="text-[12px] text-[#717182] tracking-[-0.08px]">{compatible.length} compatible vehicle type{compatible.length !== 1 ? "s" : ""}</p>
              </div>
            </div>
          </div>
          <div className="p-5">
            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
              {vehicleCategories.map((cat) => {
                const isMatch = compatible.includes(cat.code);
                return (
                  <div
                    key={cat.code}
                    className={`relative flex flex-col items-center justify-center h-[68px] rounded-xl border transition-all ${
                      isMatch
                        ? "bg-[#fef2f2] border-[#e53935]/20 text-[#e53935]"
                        : "bg-[#fafafa] border-[#f0f0f0] text-[#d1d5db]"
                    }`}
                  >
                    <span className={`text-[12px] font-medium text-center leading-tight px-1 ${isMatch ? "" : "opacity-40"}`}>{cat.label}</span>
                    {isMatch && (
                      <span className="text-[9px] font-medium uppercase tracking-[0.5px] mt-0.5 text-[#e53935]/70">COMPATIBLE</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Detailed Information */}
        <div className="bg-white rounded-2xl border border-black/[0.06] overflow-hidden">
          <div className="px-6 pt-5 pb-4 border-b border-[#f0f0f0] flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#f5f5f5] flex items-center justify-center">
              <Info className="w-4 h-4 text-[#717182]" />
            </div>
            <p className="text-[15px] font-medium text-[#0a0a0a] tracking-[-0.31px]">Detailed Information</p>
          </div>
          <div className="divide-y divide-[#f5f5f5]">
            {[
              { label: "License Code", value: lt.code },
              { label: "License Label", value: lt.label },
              { label: "Purpose For", value: lt.purposeFor },
              { label: "Age Requirement", value: lt.ageRequirement },
              { label: "Description", value: lt.description },
              { label: "Status", value: lt.status, badge: true, badgeType: lt.status === "ACTIVE" ? "green" : lt.status === "INACTIVE" ? "red" : "amber" },
              { label: "Issuing Authority", value: "RTAD (Road Transport Administration Department)" },
              { label: "Country", value: "Myanmar" },
              { label: "Created At", value: lt.createdAt },
              { label: "Updated At", value: lt.updatedAt || "\u2014" },
              { label: "Deleted At", value: lt.deletedAt || "\u2014" },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between px-6 py-4 hover:bg-[#fafafa] transition-colors group">
                <p className="text-[13px] text-[#717182] tracking-[-0.08px] min-w-[160px] shrink-0">{row.label}</p>
                <div className="flex items-center gap-3 min-w-0">
                  {row.badge ? (
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[12px] font-medium ${
                      row.badgeType === "green" ? "bg-[#d0fae5] text-[#007a55]"
                        : row.badgeType === "red" ? "bg-[#fff1f2] text-[#e7000b]"
                        : "bg-[#fef3c6] text-[#bb4d00]"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        row.badgeType === "green" ? "bg-[#007a55]"
                          : row.badgeType === "red" ? "bg-[#e7000b]"
                          : "bg-[#bb4d00]"
                      }`} />
                      {row.value}
                    </span>
                  ) : (
                    <p className="text-[14px] text-[#0a0a0a] tracking-[-0.15px] text-right truncate">{row.value}</p>
                  )}
                  <button
                    onClick={() => handleCopy(row.label, String(row.value))}
                    className="opacity-0 group-hover:opacity-100 transition-opacity w-7 h-7 rounded-lg hover:bg-[#f0f0f0] flex items-center justify-center cursor-pointer shrink-0"
                    title={`Copy ${row.label}`}
                  >
                    {copiedField === row.label ? (
                      <Check className="w-3.5 h-3.5 text-[#15803d]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[#717182]" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Related License Types */}
        <div className="bg-white rounded-2xl border border-black/[0.06] overflow-hidden">
          <div className="px-6 pt-5 pb-4 border-b border-[#f0f0f0] flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#eff6ff] flex items-center justify-center">
              <FileText className="w-4 h-4 text-[#1d4ed8]" />
            </div>
            <div>
              <p className="text-[15px] font-medium text-[#0a0a0a] tracking-[-0.31px]">Related License Types</p>
              <p className="text-[12px] text-[#717182] tracking-[-0.08px]">Other Myanmar license types in the same category</p>
            </div>
          </div>
          <div className="divide-y divide-[#f5f5f5]">
            {licenseTypeData
              .filter((l) => l.id !== lt.id)
              .filter((l) => {
                // Find related by shared vehicle compatibility
                const otherCompat = getVehicleCompatibility(l.label);
                return compatible.some((c) => otherCompat.includes(c));
              })
              .slice(0, 5)
              .map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => navigate(`/dashboard/license-types/${rel.id}`)}
                  className="flex items-center justify-between px-6 py-3.5 hover:bg-[#fafafa] transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-[13px] text-[#0a0a0a] tracking-[-0.08px] truncate">{rel.label}</p>
                    <p className="text-[11px] text-[#717182] tracking-[0.06px] mt-0.5">{rel.code} &middot; {rel.purposeFor}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium ${statusConfig[rel.status].bg} ${statusConfig[rel.status].text}`}>
                      <span className={`w-1 h-1 rounded-full ${statusConfig[rel.status].dot}`} />
                      {rel.status}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#717182]" />
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
