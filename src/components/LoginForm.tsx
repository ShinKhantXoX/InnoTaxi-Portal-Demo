import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "./auth-context";
import imgImage from "/Logo.svg";
import { Mail, Lock, Eye, EyeOff, ArrowRight, MapPin, Clock, Shield } from "lucide-react";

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
      {/* Left Panel - Red branded section */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#e53935] relative overflow-hidden flex-col justify-between p-12">
        {/* Decorative circles */}
        <div className="absolute top-[-96px] right-[100px] w-[384px] h-[384px] rounded-full bg-white/5" />
        <div className="absolute bottom-[-50px] left-[-128px] w-[500px] h-[500px] rounded-full bg-white/5" />
        <div className="absolute bottom-[200px] right-[200px] w-[256px] h-[256px] rounded-full bg-white/5" />

        {/* Logo */}
        <div className="flex items-center gap-3 relative z-10">
          <img
            src={imgImage}
            alt="InnoTaxi"
            className="w-11 h-11 rounded-[14px] object-cover"
          />
          <div>
            <p className="text-[22px] tracking-[-0.26px]">
              <span className="text-white">Inno</span>
              <span className="text-[#ffc9c9]">Taxi</span>
            </p>
            <p className="text-[11px] text-white/50 uppercase tracking-[1.16px]">
              Service
            </p>
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10">
          <h1 className="text-[38px] font-medium tracking-[0.37px] leading-[47.5px]">
            <span className="text-white block">Your ride,</span>
            <span className="text-[#ffe2e2] block">your way.</span>
          </h1>
          <p className="mt-6 text-[15px] text-white/70 leading-[22.5px] tracking-[-0.23px] max-w-[345px]">
            Admin dashboard for managing fleet operations, drivers, passengers,
            and ride analytics — all in one place.
          </p>
          <div className="flex gap-3 mt-6 flex-wrap">
            <span className="flex items-center gap-2 bg-white/15 rounded-full px-4 py-2">
              <MapPin className="w-3.5 h-3.5 text-[#ffe2e2]" />
              <span className="text-[12px] text-white/90">Live Tracking</span>
            </span>
            <span className="flex items-center gap-2 bg-white/15 rounded-full px-4 py-2">
              <Clock className="w-3.5 h-3.5 text-[#ffe2e2]" />
              <span className="text-[12px] text-white/90">24/7 Operations</span>
            </span>
            <span className="flex items-center gap-2 bg-white/15 rounded-full px-4 py-2">
              <Shield className="w-3.5 h-3.5 text-[#ffe2e2]" />
              <span className="text-[12px] text-white/90">Secure Platform</span>
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between relative z-10">
          <p className="text-[12px] text-white/40">
            &copy; 2026 InnoTaxi Service. Graduation Project.
          </p>
          <div className="flex gap-1 items-center">
            <div className="w-5 h-1.5 bg-white rounded-full" />
            <div className="w-1.5 h-1.5 bg-white/30 rounded-full" />
            <div className="w-1.5 h-1.5 bg-white/30 rounded-full" />
          </div>
        </div>
      </div>

      {/* Right Panel - Login form */}
      <div className="flex-1 bg-[#f9fafb] flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-[420px]">
          {/* Admin Portal badge */}
          <div className="inline-flex items-center gap-2 bg-[#fef2f2] rounded-full px-3 py-1 mb-4">
            <img
              src={imgImage}
              alt=""
              className="w-3.5 h-3.5 rounded-[6px] object-cover"
            />
            <span className="text-[12px] text-[#e53935]">Admin Portal</span>
          </div>

          <h2 className="text-[26px] font-medium text-[#0a0a0a] tracking-[0.22px] leading-[39px]">
            Welcome back
          </h2>
          <p className="text-[14px] text-[#717182] tracking-[-0.15px] mt-1 mb-8">
            Sign in to the InnoTaxi Service admin dashboard
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-[#fef2f2] border border-[#ffc9c9] rounded-[10px] p-3">
                <p className="text-[13px] text-[#c10007]">{error}</p>
              </div>
            )}
            {/* Email field */}
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-[#717182] tracking-[-0.08px]">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#717182]/60" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@innotaxi.com"
                  className="w-full h-12 pl-10 pr-3 bg-white border border-[#e5e7eb] rounded-[14px] text-[14px] text-[#0a0a0a] tracking-[-0.15px] placeholder:text-[#717182] outline-none focus:border-[#e53935] focus:ring-1 focus:ring-[#e53935]/20 transition-all"
                />
              </div>
            </div>

            {/* Password field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[13px] font-medium text-[#717182] tracking-[-0.08px]">
                  Password
                </label>
                <button
                  type="button"
                  className="text-[12px] text-[#e53935] hover:text-[#c62828] transition-colors cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#717182]/60" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full h-12 pl-10 pr-10 bg-white border border-[#e5e7eb] rounded-[14px] text-[14px] text-[#0a0a0a] tracking-[-0.15px] placeholder:text-[#717182] outline-none focus:border-[#e53935] focus:ring-1 focus:ring-[#e53935]/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#717182]/60 hover:text-[#717182] transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRememberMe(!rememberMe)}
                className={`w-4 h-4 rounded flex items-center justify-center border transition-all cursor-pointer ${
                  rememberMe
                    ? "bg-[#e53935] border-[#e53935]"
                    : "bg-[#f3f3f5] border-black/10 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
                }`}
              >
                {rememberMe && (
                  <svg
                    width="10"
                    height="8"
                    viewBox="0 0 10 8"
                    fill="none"
                  >
                    <path
                      d="M1 4L3.5 6.5L9 1"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
              <span className="text-[13px] font-medium text-[#717182] tracking-[-0.08px]">
                Keep me signed in for 30 days
              </span>
            </div>

            {/* Sign In button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-[#e53935] hover:bg-[#c62828] text-white rounded-[14px] text-[14px] font-medium tracking-[-0.15px] flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-70"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Sign In to Dashboard
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 border-t border-[#e5e7eb]" />

          {/* Demo Credentials */}
          <div className="bg-[rgba(254,242,242,0.8)] border border-[#ffe2e2] rounded-[14px] p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <img
                  src={imgImage}
                  alt=""
                  className="w-3.5 h-3.5 rounded-[6px] object-cover"
                />
                <span className="text-[12px] font-medium text-[#e53935]">
                  Demo Credentials
                </span>
              </div>
              <button
                onClick={handleAutoFill}
                className="bg-white border border-[#ffc9c9] rounded-lg px-3 py-1 text-[11px] font-medium text-[#e53935] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)] hover:bg-[#fef2f2] transition-colors cursor-pointer tracking-[0.06px]"
              >
                Auto Fill
              </button>
            </div>
            <p className="text-[12px] text-[rgba(193,0,7,0.6)]">
              Email:{" "}
              <span className="font-medium text-[#9f0712]">
                admin@innotaxi.com
              </span>
            </p>
            <p className="text-[12px] text-[rgba(193,0,7,0.6)]">
              Password:{" "}
              <span className="font-medium text-[#9f0712]">admin123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}