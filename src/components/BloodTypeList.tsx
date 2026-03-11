import { useState } from "react";
import { useNavigate } from "react-router";
import { Droplets, Plus, Search, Pencil, Eye, X } from "lucide-react";
import { Database, Code2 } from "lucide-react";

export interface BloodType {
  id: number;
  code: string;
  name: string;
  rhFactor: "Positive" | "Negative";
  driverCount: number;
  customerCount: number;
  donationMatch: string;
  acceptedMatch: string;
  populationPercent: string;
  status: "Active" | "Inactive";
}

export const bloodTypeData: BloodType[] = [
  {
    id: 1, code: "A+", name: "A Positive", rhFactor: "Positive",
    driverCount: 128, customerCount: 245,
    donationMatch: "A+, AB+", acceptedMatch: "A+, A-, O+, O-",
    populationPercent: "25.5%", status: "Active",
  },
  {
    id: 2, code: "A-", name: "A Negative", rhFactor: "Negative",
    driverCount: 34, customerCount: 62,
    donationMatch: "A+, A-, AB+, AB-", acceptedMatch: "A-, O-",
    populationPercent: "1.5%", status: "Active",
  },
  {
    id: 3, code: "B+", name: "B Positive", rhFactor: "Positive",
    driverCount: 97, customerCount: 198,
    donationMatch: "B+, AB+", acceptedMatch: "B+, B-, O+, O-",
    populationPercent: "30.5%", status: "Active",
  },
  {
    id: 4, code: "B-", name: "B Negative", rhFactor: "Negative",
    driverCount: 18, customerCount: 30,
    donationMatch: "B+, B-, AB+, AB-", acceptedMatch: "B-, O-",
    populationPercent: "1.0%", status: "Active",
  },
  {
    id: 5, code: "AB+", name: "AB Positive", rhFactor: "Positive",
    driverCount: 42, customerCount: 78,
    donationMatch: "AB+", acceptedMatch: "A+, A-, B+, B-, AB+, AB-, O+, O-",
    populationPercent: "5.0%", status: "Active",
  },
  {
    id: 6, code: "AB-", name: "AB Negative", rhFactor: "Negative",
    driverCount: 8, customerCount: 14,
    donationMatch: "AB+, AB-", acceptedMatch: "A-, B-, AB-, O-",
    populationPercent: "0.5%", status: "Active",
  },
  {
    id: 7, code: "O+", name: "O Positive", rhFactor: "Positive",
    driverCount: 215, customerCount: 410,
    donationMatch: "O+, A+, B+, AB+", acceptedMatch: "O+, O-",
    populationPercent: "33.0%", status: "Active",
  },
  {
    id: 8, code: "O-", name: "O Negative", rhFactor: "Negative",
    driverCount: 56, customerCount: 95,
    donationMatch: "All Types", acceptedMatch: "O-",
    populationPercent: "3.0%", status: "Active",
  },
];

const initialBloodTypes: BloodType[] = bloodTypeData;
const thClass = "text-left text-[12px] font-bold text-[#717182] tracking-[-0.08px] px-4 pb-3 whitespace-nowrap";
const tdClass = "px-4 py-3.5";

export function BloodTypeList() {
  const [bloodTypes, setBloodTypes] = useState<BloodType[]>(initialBloodTypes);
  const [searchQuery, setSearchQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<BloodType | null>(null);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    code: "",
    name: "",
    rhFactor: "Positive" as "Positive" | "Negative",
    donationMatch: "",
    acceptedMatch: "",
    populationPercent: "",
    status: "Active" as "Active" | "Inactive",
  });

  const filtered = bloodTypes.filter(
    (bt) =>
      bt.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bt.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openAdd = () => {
    setEditingItem(null);
    setFormData({ code: "", name: "", rhFactor: "Positive", donationMatch: "", acceptedMatch: "", populationPercent: "", status: "Active" });
    setShowModal(true);
  };

  const openEdit = (bt: BloodType) => {
    setEditingItem(bt);
    setFormData({
      code: bt.code, name: bt.name, rhFactor: bt.rhFactor,
      donationMatch: bt.donationMatch, acceptedMatch: bt.acceptedMatch,
      populationPercent: bt.populationPercent, status: bt.status,
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.code) return;
    if (editingItem) {
      setBloodTypes((prev) =>
        prev.map((bt) =>
          bt.id === editingItem.id
            ? { ...bt, ...formData }
            : bt
        )
      );
    } else {
      const newId = Math.max(...bloodTypes.map((bt) => bt.id), 0) + 1;
      setBloodTypes((prev) => [
        ...prev,
        { id: newId, ...formData, driverCount: 0, customerCount: 0 },
      ]);
    }
    setShowModal(false);
  };

  const totalDrivers = bloodTypes.reduce((acc, bt) => acc + bt.driverCount, 0);
  const totalCustomers = bloodTypes.reduce((acc, bt) => acc + bt.customerCount, 0);
  const activeCount = bloodTypes.filter((bt) => bt.status === "Active").length;

  return (
    <div className="space-y-6 p-[20px]">
      {/* Page Header */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <Droplets className="w-5 h-5 text-[#e53935]" />
            <h2 className="text-[24px] font-medium text-[#0a0a0a] tracking-[0.07px]">Blood Type</h2>
          </div>
          <div className="flex items-center gap-2">
            {[
              { key: "nodejs", label: "Node.js", color: "#3c873a", bg: "#f0fdf4" },
              { key: "csharp", label: "C#", color: "#682876", bg: "#f3e8ff" },
              { key: "laravel", label: "Laravel", color: "#e74430", bg: "#fef2f2" },
              { key: "python", label: "Python", color: "#3776ab", bg: "#eff6ff" },
              { key: "java", label: "Java", color: "#f89820", bg: "#fffbeb" },
              { key: "golang", label: "Golang", color: "#00add8", bg: "#ecfeff" },
            ].map((lang) => (
              <button
                key={lang.key}
                onClick={() => navigate(`/dashboard/blood-types/query-statements/${lang.key}`)}
                className="h-9 px-3 rounded-[10px] text-[13px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap border"
                style={{ backgroundColor: lang.bg, color: lang.color, borderColor: `${lang.color}30` }}
              >
                <Code2 className="w-3.5 h-3.5" />
                {lang.label}
              </button>
            ))}
            <button
              onClick={() => navigate("/dashboard/blood-types/database-diagram")}
              className="h-9 px-4 bg-[#1e293b] hover:bg-[#0f172a] text-white rounded-[10px] text-[13px] font-medium flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Database className="w-4 h-4" />
              Database Diagram
            </button>
          </div>
        </div>
        <p className="text-[14px] text-[#717182] tracking-[-0.15px]">
          Manage blood type master data for driver and customer records
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-[14px] border border-black/10 p-5">
          <p className="text-[13px] text-[#717182] tracking-[-0.08px]">Total Blood Types</p>
          <p className="text-[28px] text-[#0a0a0a] tracking-[0.38px] mt-1">{bloodTypes.length}</p>
        </div>
        <div className="bg-white rounded-[14px] border border-black/10 p-5">
          <p className="text-[13px] text-[#717182] tracking-[-0.08px]">Total Drivers</p>
          <p className="text-[28px] text-[#0a0a0a] tracking-[0.38px] mt-1">{totalDrivers}</p>
        </div>
        <div className="bg-white rounded-[14px] border border-black/10 p-5">
          <p className="text-[13px] text-[#717182] tracking-[-0.08px]">Total Customers</p>
          <p className="text-[28px] text-[#0a0a0a] tracking-[0.38px] mt-1">{totalCustomers}</p>
        </div>
        <div className="bg-white rounded-[14px] border border-black/10 p-5">
          <p className="text-[13px] text-[#717182] tracking-[-0.08px]">Total (Driver + Customer)</p>
          <p className="text-[28px] text-[#0a0a0a] tracking-[0.38px] mt-1">{totalDrivers + totalCustomers}</p>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-[14px] border border-black/10">
        {/* Toolbar */}
        <div className="p-6 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-[16px] font-medium text-[#0a0a0a] tracking-[-0.31px]">Blood Type List</p>
            <p className="text-[14px] text-[#717182] tracking-[-0.15px]">All registered blood types in the system</p>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#717182]/60" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blood type..."
                className="w-full sm:w-[220px] h-10 pl-9 pr-3 bg-white border border-[#e5e7eb] rounded-[10px] text-[13px] text-[#0a0a0a] placeholder:text-[#717182] outline-none focus:border-[#e53935] focus:ring-1 focus:ring-[#e53935]/20 transition-all"
              />
            </div>
            <button
              onClick={openAdd}
              className="h-10 bg-[#e53935] hover:bg-[#c62828] text-white rounded-[10px] px-4 text-[13px] font-medium flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Add Type
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1200px]">
            <thead>
              <tr className="border-b border-black/10">
                <th className={thClass}>Blood Code</th>
                <th className={thClass}>Blood Name</th>
                <th className={thClass}>Rh Factor</th>
                <th className={`${thClass} text-center`}>Driver</th>
                <th className={`${thClass} text-center`}>Customer</th>
                <th className={`${thClass} text-center`}>Total</th>
                <th className={thClass}>Donation Match</th>
                <th className={thClass}>Accepted Match</th>
                <th className={thClass}>Population (MM)</th>
                <th className={`${thClass} text-center`}>Status</th>
                <th className={`${thClass} text-right`}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={11} className="px-6 py-12 text-center">
                    <Droplets className="w-10 h-10 text-[#717182]/30 mx-auto mb-3" />
                    <p className="text-[14px] text-[#717182]">No blood types found</p>
                  </td>
                </tr>
              ) : (
                filtered.map((bt) => (
                  <tr key={bt.id} className="border-b border-black/10 last:border-b-0 hover:bg-[#fafafa] transition-colors">
                    {/* Blood Code */}
                    <td className={tdClass}>
                      <span className="inline-flex items-center justify-center w-10 h-10 bg-[#fef2f2] rounded-[10px] text-[14px] font-medium text-[#e53935]">
                        {bt.code}
                      </span>
                    </td>
                    {/* Blood Name */}
                    <td className={tdClass}>
                      <span className="text-[14px] text-[#0a0a0a] tracking-[-0.15px] whitespace-nowrap">{bt.name}</span>
                    </td>
                    {/* Rh Factor */}
                    <td className={tdClass}>
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[12px] ${
                        bt.rhFactor === "Positive" ? "bg-[#d0fae5] text-[#007a55]" : "bg-[#fef3c6] text-[#bb4d00]"
                      }`}>
                        {bt.rhFactor}
                      </span>
                    </td>
                    {/* Driver */}
                    <td className={`${tdClass} text-center`}>
                      <span className="text-[14px] text-[#0a0a0a] tracking-[-0.15px]">{bt.driverCount}</span>
                    </td>
                    {/* Customer */}
                    <td className={`${tdClass} text-center`}>
                      <span className="text-[14px] text-[#0a0a0a] tracking-[-0.15px]">{bt.customerCount}</span>
                    </td>
                    {/* Total */}
                    <td className={`${tdClass} text-center`}>
                      <span className="text-[14px] text-[#0a0a0a] tracking-[-0.15px]">{bt.driverCount + bt.customerCount}</span>
                    </td>
                    {/* Donation Match */}
                    <td className={tdClass}>
                      <div className="flex flex-wrap gap-1">
                        {bt.donationMatch.split(", ").map((m) => (
                          <span key={m} className="inline-block px-2 py-0.5 rounded bg-[#eff6ff] text-[11px] text-[#1d4ed8] whitespace-nowrap">
                            {m}
                          </span>
                        ))}
                      </div>
                    </td>
                    {/* Accepted Match */}
                    <td className={tdClass}>
                      <div className="flex flex-wrap gap-1">
                        {bt.acceptedMatch.split(", ").map((m) => (
                          <span key={m} className="inline-block px-2 py-0.5 rounded bg-[#f0fdf4] text-[11px] text-[#15803d] whitespace-nowrap">
                            {m}
                          </span>
                        ))}
                      </div>
                    </td>
                    {/* Population */}
                    <td className={tdClass}>
                      <span className="text-[13px] text-[#0a0a0a] tracking-[-0.08px] whitespace-nowrap">{bt.populationPercent}</span>
                    </td>
                    {/* Status */}
                    <td className={`${tdClass} text-center`}>
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[12px] uppercase tracking-[0.5px] ${"bg-[#d0fae5] text-[#007a55]"}`}>
                        {bt.status}
                      </span>
                    </td>
                    {/* Actions */}
                    <td className={tdClass}>
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => navigate(`/dashboard/blood-types/${bt.id}`)}
                          className="w-7 h-7 rounded-lg border border-[#e5e7eb] flex items-center justify-center hover:bg-[#eff6ff] transition-colors cursor-pointer"
                          title="Detail"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#1d4ed8]" />
                        </button>
                        <button
                          onClick={() => openEdit(bt)}
                          className="w-7 h-7 rounded-lg border border-[#e5e7eb] flex items-center justify-center hover:bg-[#f5f5f5] transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Pencil className="w-3.5 h-3.5 text-[#717182]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[14px] w-full max-w-[560px] shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 pb-4 border-b border-black/10 sticky top-0 bg-white rounded-t-[14px]">
              <h3 className="text-[16px] font-medium text-[#0a0a0a] tracking-[-0.31px]">
                {editingItem ? "Edit Blood Type" : "Add Blood Type"}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[#f5f5f5] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 text-[#717182]" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {/* Code & Name */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-[#717182] tracking-[-0.08px]">Blood Code</label>
                  <input
                    type="text"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    placeholder="e.g. A+"
                    className="w-full h-10 px-3 bg-white border border-[#e5e7eb] rounded-[10px] text-[13px] text-[#0a0a0a] placeholder:text-[#717182] outline-none focus:border-[#e53935] focus:ring-1 focus:ring-[#e53935]/20 transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-[#717182] tracking-[-0.08px]">Blood Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. A Positive"
                    className="w-full h-10 px-3 bg-white border border-[#e5e7eb] rounded-[10px] text-[13px] text-[#0a0a0a] placeholder:text-[#717182] outline-none focus:border-[#e53935] focus:ring-1 focus:ring-[#e53935]/20 transition-all"
                  />
                </div>
              </div>
              {/* Rh Factor & Status */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-[#717182] tracking-[-0.08px]">Rh Factor</label>
                  <select
                    value={formData.rhFactor}
                    onChange={(e) => setFormData({ ...formData, rhFactor: e.target.value as "Positive" | "Negative" })}
                    className="w-full h-10 px-3 bg-white border border-[#e5e7eb] rounded-[10px] text-[13px] text-[#0a0a0a] outline-none focus:border-[#e53935] focus:ring-1 focus:ring-[#e53935]/20 transition-all cursor-pointer"
                  >
                    <option value="Positive">Positive</option>
                    <option value="Negative">Negative</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-[#717182] tracking-[-0.08px]">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as "Active" | "Inactive" })}
                    className="w-full h-10 px-3 bg-white border border-[#e5e7eb] rounded-[10px] text-[13px] text-[#0a0a0a] outline-none focus:border-[#e53935] focus:ring-1 focus:ring-[#e53935]/20 transition-all cursor-pointer"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              {/* Donation Match */}
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-[#717182] tracking-[-0.08px]">Blood Match for Donation</label>
                <input
                  type="text"
                  value={formData.donationMatch}
                  onChange={(e) => setFormData({ ...formData, donationMatch: e.target.value })}
                  placeholder="e.g. A+, AB+"
                  className="w-full h-10 px-3 bg-white border border-[#e5e7eb] rounded-[10px] text-[13px] text-[#0a0a0a] placeholder:text-[#717182] outline-none focus:border-[#e53935] focus:ring-1 focus:ring-[#e53935]/20 transition-all"
                />
              </div>
              {/* Accepted Match */}
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-[#717182] tracking-[-0.08px]">Blood Match for Accepted</label>
                <input
                  type="text"
                  value={formData.acceptedMatch}
                  onChange={(e) => setFormData({ ...formData, acceptedMatch: e.target.value })}
                  placeholder="e.g. A+, A-, O+, O-"
                  className="w-full h-10 px-3 bg-white border border-[#e5e7eb] rounded-[10px] text-[13px] text-[#0a0a0a] placeholder:text-[#717182] outline-none focus:border-[#e53935] focus:ring-1 focus:ring-[#e53935]/20 transition-all"
                />
              </div>
              {/* Population */}
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-[#717182] tracking-[-0.08px]">Approx. Population in Myanmar</label>
                <input
                  type="text"
                  value={formData.populationPercent}
                  onChange={(e) => setFormData({ ...formData, populationPercent: e.target.value })}
                  placeholder="e.g. 25.5%"
                  className="w-full h-10 px-3 bg-white border border-[#e5e7eb] rounded-[10px] text-[13px] text-[#0a0a0a] placeholder:text-[#717182] outline-none focus:border-[#e53935] focus:ring-1 focus:ring-[#e53935]/20 transition-all"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 pt-4 border-t border-black/10 sticky bottom-0 bg-white rounded-b-[14px]">
              <button
                onClick={() => setShowModal(false)}
                className="h-10 px-4 border border-[#e5e7eb] rounded-[10px] text-[13px] font-medium text-[#717182] hover:bg-[#f5f5f5] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!formData.name || !formData.code}
                className="h-10 px-4 bg-[#e53935] hover:bg-[#c62828] text-white rounded-[10px] text-[13px] font-medium transition-colors cursor-pointer disabled:opacity-50"
              >
                {editingItem ? "Save Changes" : "Add Blood Type"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}