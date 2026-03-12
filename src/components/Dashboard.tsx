import { useState } from "react";
import { useNavigate, useLocation, Outlet } from "react-router";
import { useAuth } from "./auth-context";
import imgLogo from "/Logo.svg";
import {
  LayoutDashboard, Users, ShoppingCart, Car, BarChart3, Settings, FileText, Droplets,
  Bell, LogOut, ChevronDown, ChevronRight, Shield,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: Users, label: "Users", badge: null },
  { icon: ShoppingCart, label: "Orders", badge: "12" },
  { icon: Car, label: "Drivers", expandable: true, children: ["Driver List", "Live", "Change Request"] },
  { icon: BarChart3, label: "Analytics" },
  { icon: Settings, label: "Settings" },
  { icon: Users, label: "Customers" },
];

const masterDataItems = [
  { icon: FileText, label: "License", expandable: true, children: ["Driver License Type", "Driver License Policy"] },
  { icon: Droplets, label: "Blood Type" },
];

export function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [driversOpen, setDriversOpen] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [licenseOpen, setLicenseOpen] = useState(location.pathname.startsWith("/dashboard/license-types"));

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="flex h-screen bg-white font-['Inter',sans-serif] overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/30 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static z-40 flex flex-col h-full w-[256px] bg-[#fafafa] border-r border-[#e5e5e5] transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        {/* Logo */}
        <div className="h-[73px] flex items-center px-6 border-b border-[#e5e5e5] shrink-0">
          <div className="flex items-center gap-2.5">
            <img src={imgLogo} alt="InnoTaxi" className="w-8 h-8 rounded-[10px] object-cover" />
            <p className="text-[16px] tracking-[-0.31px]">
              <span className="text-[#0a0a0a]">Inno</span>
              <span className="text-[#e53935]">Taxi</span>
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <div className="space-y-1">
            {navItems.map((item) => (
              <div key={item.label}>
                <button
                  onClick={() => item.expandable && setDriversOpen(!driversOpen)}
                  className={`w-full flex items-center gap-3 px-3 h-11 rounded-[10px] cursor-pointer ${
                    item.active ? "bg-[#f5f5f5]" : "hover:bg-[#f5f5f5]/60"
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${item.active ? "text-[#171717]" : "text-[#717182]"}`} />
                  <span className={`text-[16px] tracking-[-0.31px] ${item.active ? "text-[#171717]" : "text-[#717182]"}`}>
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="bg-[#e53935] text-white text-[11px] font-medium px-[7px] py-px rounded-lg ml-1">
                      {item.badge}
                    </span>
                  )}
                  <span className="ml-auto">
                    {!item.active && !item.expandable && (
                      <span className="bg-[#fef3c6] border border-[#ffd230] rounded px-1 py-px text-[8px] text-[#bb4d00] uppercase tracking-[0.4px]">
                        Not Ready
                      </span>
                    )}
                    {item.active && (
                      <span className="bg-[#fef3c6] border border-[#ffd230] rounded px-1 py-px text-[8px] text-[#bb4d00] uppercase tracking-[0.4px]">
                        Not Ready
                      </span>
                    )}
                    {item.expandable && (
                      <ChevronDown className={`w-3.5 h-3.5 text-[#717182] transition-transform ${driversOpen ? "" : "-rotate-90"}`} />
                    )}
                  </span>
                </button>
                {item.expandable && driversOpen && item.children && (
                  <div className="ml-8 mt-0.5 pl-[17px] border-l border-[#e5e5e5] space-y-0.5">
                    {item.children.map((child) => (
                      <div key={child} className="flex items-center gap-2 h-[35.5px] px-2 rounded-lg">
                        <div className="w-1.5 h-1.5 bg-[#717182]/60 rounded-full" />
                        <span className="text-[13px] text-[#717182] tracking-[-0.08px]">{child}</span>
                        {child !== "Driver List" && (
                          <span className="bg-[#fef3c6] border border-[#ffd230] rounded px-1 py-px text-[8px] text-[#bb4d00] uppercase tracking-[0.4px] ml-auto">
                            Not Ready
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Master Data */}
          <p className="text-[10px] font-semibold text-[#717182]/60 uppercase tracking-[1.12px] mt-6 mb-2 px-3">
            Master Data
          </p>
          <div className="space-y-1">
            {masterDataItems.map((item) => (
              <div key={item.label}>
                <button
                  onClick={() => {
                    if (item.label === "Blood Type") {
                      navigate("/dashboard/blood-types");
                      setSidebarOpen(false);
                    }
                    if (item.expandable) {
                      setLicenseOpen(!licenseOpen);
                    }
                  }}
                  className={`w-full flex items-center gap-3 px-3 h-11 rounded-[10px] cursor-pointer hover:bg-[#f5f5f5]/60 ${
                    item.label === "Blood Type" && location.pathname.startsWith("/dashboard/blood-types") ? "bg-[#f5f5f5]" : ""
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${item.label === "Blood Type" && location.pathname.startsWith("/dashboard/blood-types") ? "text-[#171717]" : "text-[#717182]"}`} />
                  <span className={`text-[16px] font-medium tracking-[-0.31px] ${item.label === "Blood Type" && location.pathname.startsWith("/dashboard/blood-types") ? "text-[#171717]" : "text-[#717182]"}`}>{item.label}</span>
                  <span className="ml-auto flex items-center gap-2">
                    {item.expandable ? (
                      <ChevronDown className={`w-3.5 h-3.5 text-[#717182] transition-transform ${licenseOpen ? "" : "-rotate-90"}`} />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-[#717182]" />
                    )}
                  </span>
                </button>
                {item.expandable && licenseOpen && item.children && (
                  <div className="ml-8 mt-0.5 pl-[17px] border-l border-[#e5e5e5] space-y-0.5">
                    {item.children.map((child) => (
                      <div
                        key={child}
                        onClick={() => {
                          if (child === "Driver License Type") {
                            navigate("/dashboard/license-types");
                            setSidebarOpen(false);
                          }
                        }}
                        className={`flex items-center gap-2 h-[35.5px] px-2 rounded-lg ${
                          child === "Driver License Type" ? "cursor-pointer hover:bg-[#f5f5f5]/60" : ""
                        } ${
                          child === "Driver License Type" && location.pathname.startsWith("/dashboard/license-types") ? "bg-[#f5f5f5]" : ""
                        }`}
                      >
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          child === "Driver License Type" && location.pathname.startsWith("/dashboard/license-types") ? "bg-[#171717]" : "bg-[#717182]/60"
                        }`} />
                        <span className={`text-[13px] tracking-[-0.08px] ${
                          child === "Driver License Type" && location.pathname.startsWith("/dashboard/license-types") ? "text-[#171717]" : "text-[#717182]"
                        }`}>{child}</span>
                        {child === "Driver License Policy" && (
                          <span className="bg-[#fef3c6] border border-[#ffd230] rounded px-1 py-px text-[8px] text-[#bb4d00] uppercase tracking-[0.4px] ml-auto">
                            Not Ready
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </nav>

        {/* User */}
        <div className="border-t border-[#e5e5e5] px-4 py-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#e53935] flex items-center justify-center text-white text-[14px] font-medium shrink-0">
              {user?.name?.charAt(0) || "J"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[14px] text-[#0a0a0a] tracking-[-0.15px] truncate">{user?.name || "John Doe"}</p>
              <p className="text-[12px] text-[#717182] truncate">{user?.email || "john@example.com"}</p>
            </div>
            <button onClick={handleLogout} className="text-[#717182] hover:text-[#e53935] transition-colors cursor-pointer" title="Logout">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-black/10 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-3">
            <button className="lg:hidden text-[#717182]" onClick={() => setSidebarOpen(true)}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </button>
            
          </div>
          <div className="flex items-center gap-3">
            <button className="relative w-9 h-9 rounded-[10px] flex items-center justify-center hover:bg-[#f5f5f5] cursor-pointer">
              <Bell className="w-5 h-5 text-[#717182]" />
              <div className="absolute top-[6px] left-[22px] w-2 h-2 bg-[#d4183d] rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-[#e53935] flex items-center justify-center text-white text-[13px] font-medium">
              {user?.name?.charAt(0) || "J"}
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto bg-[#f5f5f7]">
          <div className="w-full animate-[fadeIn_0.35s_cubic-bezier(0.4,0,0.2,1)]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}