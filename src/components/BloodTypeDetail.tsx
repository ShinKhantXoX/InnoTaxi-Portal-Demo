import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { bloodTypeData } from "./BloodTypeList";
import {
  Droplets, ArrowLeft, Users, Car, Heart, ShieldCheck, BarChart3,
  Activity, Info, ChevronRight, Copy, Check, TrendingUp,
} from "lucide-react";
import { BloodTypeQueryStatements } from "./BloodTypeQueryStatements";

const allBloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export function BloodTypeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const bt = bloodTypeData.find((b) => b.id === Number(id));

  if (!bt) {
    return (
      <div className="flex flex-col items-center justify-center py-32 px-6">
        <div className="w-20 h-20 rounded-full bg-[#fef2f2] flex items-center justify-center mb-6">
          <Droplets className="w-9 h-9 text-[#e53935]/40" />
        </div>
        <p className="text-[18px] text-[#0a0a0a] mb-1">Blood type not found</p>
        <p className="text-[14px] text-[#717182] mb-6">The requested blood type does not exist in the system.</p>
        <button
          onClick={() => navigate("/dashboard/blood-types")}
          className="h-10 px-5 bg-[#e53935] hover:bg-[#c62828] text-white rounded-[10px] text-[13px] font-medium transition-colors cursor-pointer"
        >
          Back to Blood Types
        </button>
      </div>
    );
  }

  const donationTypes = bt.donationMatch === "All Types" ? allBloodTypes : bt.donationMatch.split(", ");
  const acceptedTypes = bt.acceptedMatch === "All Types" ? allBloodTypes : bt.acceptedMatch.split(", ");
  const total = bt.driverCount + bt.customerCount;

  const handleCopy = (field: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1500);
  };

  return (
    <div className="min-h-full">
      {/* Top Bar */}
      <div className="bg-white border-b border-black/[0.06] sticky top-0 z-10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/dashboard/blood-types")}
              className="w-9 h-9 rounded-xl border border-[#e5e7eb] flex items-center justify-center hover:bg-[#f5f5f5] hover:border-[#d1d5db] transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#717182]" />
            </button>
            <div className="flex items-center gap-2 text-[13px] text-[#717182]">
              <span className="hover:text-[#0a0a0a] cursor-pointer transition-colors" onClick={() => navigate("/dashboard/blood-types")}>Blood Types</span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-[#0a0a0a] font-medium">{bt.name}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-medium ${
              bt.rhFactor === "Positive" ? "bg-[#d0fae5] text-[#007a55]" : "bg-[#fef3c6] text-[#bb4d00]"
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${bt.rhFactor === "Positive" ? "bg-[#007a55]" : "bg-[#bb4d00]"}`} />
              Rh {bt.rhFactor}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-medium uppercase tracking-[0.5px] bg-[#d0fae5] text-[#007a55]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#007a55]" />
              {bt.status}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-6 space-y-6">
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#dc2626] via-[#e53935] to-[#ef5350] rounded-2xl p-6 lg:p-8">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-[0.07]">
            <div className="absolute top-[-20%] right-[-5%] w-[300px] h-[300px] rounded-full border-[40px] border-white" />
            <div className="absolute bottom-[-30%] left-[-5%] w-[200px] h-[200px] rounded-full border-[30px] border-white" />
          </div>
          
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-[88px] h-[88px] bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white text-[32px] font-medium shrink-0 border border-white/20">
              {bt.code}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white/70 text-[13px] tracking-[-0.08px] mb-1">Blood Type</p>
              <h2 className="text-white text-[28px] lg:text-[32px] font-medium tracking-[0.07px] mb-3">{bt.name}</h2>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2 text-white/80 text-[13px]">
                  <Activity className="w-4 h-4" />
                  <span>Population: <span className="text-white font-medium">{bt.populationPercent}</span></span>
                </div>
                <div className="w-px h-4 bg-white/20 hidden sm:block" />
                <div className="flex items-center gap-2 text-white/80 text-[13px]">
                  <Users className="w-4 h-4" />
                  <span>Total Assigned: <span className="text-white font-medium">{total.toLocaleString()}</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Drivers", value: bt.driverCount, icon: Car, color: "#1d4ed8", bg: "#eff6ff", trend: "+12%" },
            { label: "Customers", value: bt.customerCount, icon: Users, color: "#15803d", bg: "#f0fdf4", trend: "+8%" },
            { label: "Total People", value: total, icon: BarChart3, color: "#7c3aed", bg: "#f5f3ff", trend: "+10%" },
            { label: "Population %", value: bt.populationPercent, icon: TrendingUp, color: "#b45309", bg: "#fffbeb", trend: null },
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

        {/* Compatibility Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Can Donate To */}
          <div className="bg-white rounded-2xl border border-black/[0.06] overflow-hidden">
            <div className="px-6 pt-5 pb-4 border-b border-[#f0f0f0]">
              <div className="flex items-center gap-3 mb-1.5">
                <div className="w-8 h-8 rounded-lg bg-[#fef2f2] flex items-center justify-center">
                  <Heart className="w-4 h-4 text-[#e53935]" />
                </div>
                <div>
                  <p className="text-[15px] font-medium text-[#0a0a0a] tracking-[-0.31px]">Can Donate To</p>
                  <p className="text-[12px] text-[#717182] tracking-[-0.08px]">{donationTypes.length} compatible type{donationTypes.length !== 1 ? "s" : ""}</p>
                </div>
              </div>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-4 gap-2.5">
                {allBloodTypes.map((type) => {
                  const isMatch = donationTypes.includes(type);
                  return (
                    <div
                      key={type}
                      className={`relative flex flex-col items-center justify-center h-[68px] rounded-xl border transition-all ${
                        isMatch
                          ? "bg-[#fef2f2] border-[#e53935]/20 text-[#e53935]"
                          : "bg-[#fafafa] border-[#f0f0f0] text-[#d1d5db]"
                      }`}
                    >
                      <span className={`text-[16px] font-medium ${isMatch ? "" : "opacity-40"}`}>{type}</span>
                      {isMatch && (
                        <span className="text-[9px] font-medium uppercase tracking-[0.5px] mt-0.5 text-[#e53935]/70">Match</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Can Receive From */}
          <div className="bg-white rounded-2xl border border-black/[0.06] overflow-hidden">
            <div className="px-6 pt-5 pb-4 border-b border-[#f0f0f0]">
              <div className="flex items-center gap-3 mb-1.5">
                <div className="w-8 h-8 rounded-lg bg-[#f0fdf4] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-[#15803d]" />
                </div>
                <div>
                  <p className="text-[15px] font-medium text-[#0a0a0a] tracking-[-0.31px]">Can Receive From</p>
                  <p className="text-[12px] text-[#717182] tracking-[-0.08px]">{acceptedTypes.length} compatible type{acceptedTypes.length !== 1 ? "s" : ""}</p>
                </div>
              </div>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-4 gap-2.5">
                {allBloodTypes.map((type) => {
                  const isMatch = acceptedTypes.includes(type);
                  return (
                    <div
                      key={type}
                      className={`relative flex flex-col items-center justify-center h-[68px] rounded-xl border transition-all ${
                        isMatch
                          ? "bg-[#f0fdf4] border-[#15803d]/20 text-[#15803d]"
                          : "bg-[#fafafa] border-[#f0f0f0] text-[#d1d5db]"
                      }`}
                    >
                      <span className={`text-[16px] font-medium ${isMatch ? "" : "opacity-40"}`}>{type}</span>
                      {isMatch && (
                        <span className="text-[9px] font-medium uppercase tracking-[0.5px] mt-0.5 text-[#15803d]/70">Match</span>
                      )}
                    </div>
                  );
                })}
              </div>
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
              { label: "Blood Code", value: bt.code },
              { label: "Blood Name", value: bt.name },
              { label: "Rh Factor", value: bt.rhFactor, badge: true, badgeType: bt.rhFactor === "Positive" ? "green" : "amber" },
              { label: "Can Donate To", value: bt.donationMatch },
              { label: "Can Receive From", value: bt.acceptedMatch },
              { label: "Population (Myanmar)", value: bt.populationPercent },
              { label: "Status", value: bt.status, badge: true, badgeType: "green" },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between px-6 py-4 hover:bg-[#fafafa] transition-colors group">
                <p className="text-[13px] text-[#717182] tracking-[-0.08px] min-w-[160px]">{row.label}</p>
                <div className="flex items-center gap-3">
                  {row.badge ? (
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[12px] font-medium ${
                      row.badgeType === "green"
                        ? "bg-[#d0fae5] text-[#007a55]"
                        : "bg-[#fef3c6] text-[#bb4d00]"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        row.badgeType === "green" ? "bg-[#007a55]" : "bg-[#bb4d00]"
                      }`} />
                      {row.value}
                    </span>
                  ) : (
                    <p className="text-[14px] text-[#0a0a0a] tracking-[-0.15px] text-right">{row.value}</p>
                  )}
                  <button
                    onClick={() => handleCopy(row.label, row.value)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity w-7 h-7 rounded-lg hover:bg-[#f0f0f0] flex items-center justify-center cursor-pointer"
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

        {/* Query Statements */}
        <BloodTypeQueryStatements bloodCode={bt.code} bloodName={bt.name} />
      </div>
    </div>
  );
}