import { useState, useRef } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "./auth-context";
import imgImage from "/Logo.svg";
import { ArrowRight, MapPin, Clock, Shield, Eye, EyeOff, AlertCircle, Info } from "lucide-react";

/* ───────────────────────────────────────────
   PrimeVue Aura-style component primitives
   ─────────────────────────────────────────── */

/** PrimeVue-style FloatLabel InputText */
function PInputText({
  id, type = "text", value, onChange, label, icon, trailing,
}: {
  id: string; type?: string; value: string;
  onChange: (v: string) => void; label: string;
  icon?: React.ReactNode; trailing?: React.ReactNode;
}) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;

  return (
    <div className="relative">
      {icon && (
        <span className={`absolute left-3 top-1/2 -translate-y-1/2 z-10 transition-colors ${focused ? "text-[#e53935]" : "text-[#94a3b8]"}`}>
          {icon}
        </span>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`
          peer w-full h-[52px] bg-[#f8fafc] border rounded-lg text-[14px] text-[#1e293b] outline-none transition-all
          ${icon ? "pl-10" : "pl-3.5"} ${trailing ? "pr-10" : "pr-3.5"} pt-4 pb-1
          ${focused
            ? "border-[#e53935] ring-[3px] ring-[#e53935]/10 bg-white"
            : "border-[#cbd5e1] hover:border-[#94a3b8]"
          }
        `}
      />
      {/* Float label */}
      <label
        htmlFor={id}
        className={`
          absolute transition-all duration-200 pointer-events-none
          ${icon ? "left-10" : "left-3.5"}
          ${active
            ? "top-[6px] text-[10.5px] font-medium tracking-[0.02em]"
            : "top-1/2 -translate-y-1/2 text-[14px]"
          }
          ${focused ? "text-[#e53935]" : "text-[#94a3b8]"}
        `}
      >
        {label}
      </label>
      {trailing && (
        <span className="absolute right-3 top-1/2 -translate-y-1/2 z-10">{trailing}</span>
      )}
    </div>
  );
}

/** PrimeVue-style Checkbox */
function PCheckbox({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string; }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer select-none group">
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`
          w-[18px] h-[18px] rounded-[4px] border-2 flex items-center justify-center transition-all cursor-pointer
          ${checked
            ? "bg-[#e53935] border-[#e53935] shadow-[0_0_0_2px_rgba(229,57,53,0.15)]"
            : "bg-white border-[#cbd5e1] group-hover:border-[#94a3b8]"
          }
        `}
      >
        {checked && (
          <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
            <path d="M1.5 5L4.5 8L10.5 2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>
      <span className="text-[13px] text-[#475569]">{label}</span>
    </label>
  );
}

/** PrimeVue-style Button */
function PButton({
  label, icon, loading, type = "button", severity = "primary", className = "", onClick,
}: {
  label: string; icon?: React.ReactNode; loading?: boolean;
  type?: "button" | "submit"; severity?: "primary" | "secondary" | "help";
  className?: string; onClick?: () => void;
}) {
  const baseClass = "h-[46px] rounded-lg text-[14px] font-medium flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60";
  const variants: Record<string, string> = {
    primary: "bg-[#e53935] hover:bg-[#c62828] active:bg-[#b71c1c] text-white shadow-[0_1px_3px_rgba(229,57,53,0.3)]",
    secondary: "bg-white hover:bg-[#f8fafc] border border-[#e2e8f0] text-[#475569]",
    help: "bg-[#fef2f2] hover:bg-[#fee2e2] text-[#e53935] border border-[#fecaca]",
  };

  return (
    <button type={type} disabled={loading} onClick={onClick} className={`${baseClass} ${variants[severity]} ${className}`}>
      {loading ? (
        <div className="w-5 h-5 border-[2.5px] border-white/30 border-t-white rounded-full animate-spin" />
      ) : (
        <>
          {label}
          {icon}
        </>
      )}
    </button>
  );
}

/** PrimeVue-style Message */
function PMessage({ severity, text }: { severity: "error" | "info"; text: string }) {
  const styles = {
    error: { bg: "bg-[#fef2f2]", border: "border-[#fecaca]", text: "text-[#dc2626]", icon: <AlertCircle className="w-4 h-4 text-[#dc2626] shrink-0" /> },
    info: { bg: "bg-[#eff6ff]", border: "border-[#bfdbfe]", text: "text-[#2563eb]", icon: <Info className="w-4 h-4 text-[#2563eb] shrink-0" /> },
  };
  const s = styles[severity];
  return (
    <div className={`${s.bg} border ${s.border} rounded-lg px-3.5 py-3 flex items-start gap-2.5`}>
      {s.icon}
      <p className={`text-[13px] ${s.text} leading-[1.5]`}>{text}</p>
    </div>
  );
}

/** PrimeVue-style Divider */
function PDivider({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 my-5">
      <div className="flex-1 h-px bg-[#e2e8f0]" />
      {label && <span className="text-[11px] text-[#94a3b8] uppercase tracking-[0.08em] font-medium">{label}</span>}
      <div className="flex-1 h-px bg-[#e2e8f0]" />
    </div>
  );
}

/** PrimeVue-style Chip */
function PChip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 border border-white/10">
      <span className="text-[#fecaca]">{icon}</span>
      <span className="text-[12px] text-white/90 font-medium">{label}</span>
    </span>
  );
}

/* ───────────────────────────────────────────
   Main LoginForm (PrimeVue Aura Theme Style)
   ─────────────────────────────────────────── */

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleAutoFill = () => {
    setEmail("admin@innotaxi.com");
    setPassword("admin123");
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    const success = await login(email, password);
    if (success) {
      navigate("/dashboard");
    } else {
      setError("Invalid email or password. Try the demo credentials.");
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full font-['Inter',sans-serif]">
      {/* ─── Left Panel ─── */}
      <div className="hidden lg:flex lg:w-[48%] bg-gradient-to-br from-[#d32f2f] via-[#e53935] to-[#ef5350] relative overflow-hidden flex-col justify-between p-10 xl:p-12">
        {/* Decorative geometry */}
        <div className="absolute inset-0 opacity-[0.06]">
          <div className="absolute top-[-80px] right-[60px] w-[360px] h-[360px] rounded-full border-[50px] border-white" />
          <div className="absolute bottom-[-100px] left-[-80px] w-[480px] h-[480px] rounded-full border-[50px] border-white" />
          <div className="absolute top-[40%] right-[30%] w-[200px] h-[200px] rounded-full border-[30px] border-white" />
        </div>
        {/* Dot grid pattern */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }} />

        {/* Logo */}
        <div className="flex items-center gap-3 relative z-10">
          <img src={imgImage} alt="InnoTaxi" className="w-11 h-11 rounded-xl object-cover shadow-lg shadow-black/20" />
          <div>
            <p className="text-[22px] tracking-[-0.26px]">
              <span className="text-white font-medium">Inno</span>
              <span className="text-white/60">Taxi</span>
            </p>
            <p className="text-[10px] text-white/40 uppercase tracking-[1.5px] font-medium">
              Admin Portal
            </p>
          </div>
        </div>

        {/* Hero */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 mb-6 border border-white/10">
            <div className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-pulse" />
            <span className="text-[11px] text-white/70 font-medium tracking-[0.02em]">System Online</span>
          </div>
          <h1 className="text-[36px] xl:text-[40px] font-medium tracking-[-0.01em] leading-[1.2]">
            <span className="text-white block">Your ride,</span>
            <span className="text-white/50 block">your way.</span>
          </h1>
          <p className="mt-5 text-[14px] text-white/55 leading-[1.7] tracking-[-0.01em] max-w-[340px]">
            Admin dashboard for managing fleet operations, drivers, passengers, and ride analytics — all in one place.
          </p>
          <div className="flex gap-2.5 mt-6 flex-wrap">
            <PChip icon={<MapPin className="w-3.5 h-3.5" />} label="Live Tracking" />
            <PChip icon={<Clock className="w-3.5 h-3.5" />} label="24/7 Operations" />
            <PChip icon={<Shield className="w-3.5 h-3.5" />} label="Secure Platform" />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between relative z-10">
          <p className="text-[11px] text-white/30 tracking-[0.01em]">
            &copy; 2026 InnoTaxi Service. Graduation Project.
          </p>
          <div className="flex gap-1.5 items-center">
            <div className="w-5 h-1.5 bg-white rounded-full" />
            <div className="w-1.5 h-1.5 bg-white/25 rounded-full" />
            <div className="w-1.5 h-1.5 bg-white/25 rounded-full" />
          </div>
        </div>
      </div>

      {/* ─── Right Panel (PrimeVue Card / Surface) ─── */}
      <div className="flex-1 bg-[#f1f5f9] flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-[440px]">
          {/* PrimeVue-style Card */}
          <div className="bg-white rounded-xl shadow-[0_1px_3px_0_rgba(0,0,0,0.06),0_1px_2px_-1px_rgba(0,0,0,0.06)] border border-[#e2e8f0] p-7 sm:p-8">
            {/* Card Header */}
            <div className="flex items-center gap-2.5 mb-1">
              <img src={imgImage} alt="" className="w-8 h-8 rounded-lg object-cover" />
              <div>
                <p className="text-[11px] text-[#e53935] font-medium uppercase tracking-[0.08em]">Admin Portal</p>
              </div>
            </div>
            <h2 className="text-[24px] font-medium text-[#0f172a] tracking-[-0.02em] mt-3">
              Welcome back
            </h2>
            <p className="text-[13.5px] text-[#64748b] tracking-[-0.01em] mt-1">
              Sign in to the InnoTaxi Service admin dashboard
            </p>

            <div className="mt-7">
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && <PMessage severity="error" text={error} />}

                {/* Email - PrimeVue FloatLabel InputText */}
                <PInputText
                  id="email"
                  type="email"
                  value={email}
                  onChange={(v) => { setEmail(v); setError(""); }}
                  label="Email Address"
                  icon={
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2.667 2.667h10.666c.734 0 1.334.6 1.334 1.333v8c0 .733-.6 1.333-1.334 1.333H2.667c-.734 0-1.334-.6-1.334-1.333V4c0-.733.6-1.333 1.334-1.333z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.667 4L8 8.667 1.333 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  }
                />

                {/* Password - PrimeVue FloatLabel Password */}
                <div>
                  <PInputText
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(v) => { setPassword(v); setError(""); }}
                    label="Password"
                    icon={
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="3.333" y="7.333" width="9.333" height="6" rx="1.333" stroke="currentColor" strokeWidth="1.2"/><path d="M5.333 7.333V5.333a2.667 2.667 0 015.334 0v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                    }
                    trailing={
                      <button type="button" onClick={() => setShowPassword(!showPassword)}
                        className="text-[#94a3b8] hover:text-[#64748b] transition-colors cursor-pointer p-0.5">
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    }
                  />
                  <div className="flex items-center justify-end mt-1.5">
                    <button type="button" className="text-[12px] text-[#e53935] hover:text-[#c62828] font-medium transition-colors cursor-pointer">
                      Forgot password?
                    </button>
                  </div>
                </div>

                {/* PrimeVue Checkbox */}
                <PCheckbox
                  checked={rememberMe}
                  onChange={setRememberMe}
                  label="Keep me signed in for 30 days"
                />

                {/* PrimeVue Button - Primary */}
                <PButton
                  type="submit"
                  label="Sign In"
                  icon={<ArrowRight className="w-4 h-4" />}
                  loading={isLoading}
                  severity="primary"
                  className="w-full"
                />
              </form>

              {/* PrimeVue Divider */}
              <PDivider label="Demo Access" />

              {/* Demo Credentials - PrimeVue Card-style */}
              <div className="bg-[#fef2f2] rounded-lg border border-[#fecaca]/60 p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-[#e53935] flex items-center justify-center">
                      <Info className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-[12px] font-semibold text-[#e53935] tracking-[0.01em]">Demo Credentials</span>
                  </div>
                  <PButton
                    label="Auto Fill"
                    severity="help"
                    onClick={handleAutoFill}
                    className="!h-7 !text-[11px] px-3"
                  />
                </div>
                <div className="space-y-1 bg-white/60 rounded-md px-3 py-2.5 border border-[#fecaca]/30">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-[#94a3b8] w-[58px]">Email</span>
                    <span className="text-[12px] font-mono font-medium text-[#991b1b]">admin@innotaxi.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-[#94a3b8] w-[58px]">Password</span>
                    <span className="text-[12px] font-mono font-medium text-[#991b1b]">admin123</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PrimeVue-style footer attribution */}
          <div className="mt-5 text-center">
            <p className="text-[11px] text-[#94a3b8]">
              Styled with <span className="font-semibold text-[#64748b]">PrimeVue</span> Aura Theme &middot; Built with React + Tailwind
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
