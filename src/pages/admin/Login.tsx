import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldAlert, Lock, Mail, Eye, EyeOff, Loader } from "lucide-react";
import { apiCall } from "../../services/apiCall";

export const Login: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Check if already authenticated
  useEffect(() => {
    const token = localStorage.getItem('imfoods_admin_token');
    if (token) {
      navigate("/admin");
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email.trim() || !password.trim()) {
      setErrorMsg("Please provide both email and password.");
      return;
    }

    setSubmitting(true);
    
    try {
      const res = await apiCall.auth.login(email, password);
      
      if (res.success && res.token) {
        navigate("/admin");
      } else {
        setErrorMsg(res.error || "Invalid credentials. Please try again.");
      }
    } catch (err: any) {
      console.error('Login error:', err);
      setErrorMsg("Unable to connect to server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070b13] flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans select-none relative overflow-hidden">
      
      {/* Decorative corporate ambient background blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-brand-gold-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-25%] right-[-10%] w-[60%] h-[60%] bg-brand-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        {/* Core Corporate Branding */}
        <div className="flex flex-col items-center text-center">
          <div className="h-12 w-12 bg-brand-gold-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-brand-gold-500/25 border border-white/10">
            <ShieldAlert className="w-6 h-6 text-white" />
          </div>
          <h2 className="mt-5 text-xl font-display font-extrabold tracking-tight text-white uppercase sm:text-2xl">
            IM INTEGRATED MULTISERVICES
          </h2>
          <p className="mt-2 text-xs text-gray-400 max-w-xs leading-relaxed">
            Enterprise Administrative Management Hub
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-[#0c111e] py-8 px-4 border border-white/5 shadow-2xl rounded-2xl sm:px-10">
          
          <form className="space-y-5" onSubmit={handleSubmit}>
            {errorMsg && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs font-medium text-center animate-fadeIn">
                {errorMsg}
              </div>
            )}

            {/* Email Address */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-[11px] font-mono font-bold text-gray-400 uppercase tracking-wider">
                Authorized Email
              </label>
              <div className="relative rounded-xl shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 text-xs md:text-sm border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-gold-500 focus:border-brand-gold-500 transition-all font-sans"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-[11px] font-mono font-bold text-gray-400 uppercase tracking-wider">
                  Admin Passkey
                </label>
              </div>
              <div className="relative rounded-xl shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-10 py-2.5 text-xs md:text-sm border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-gold-500 focus:border-brand-gold-500 transition-all font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Trigger */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full flex justify-center items-center gap-2 py-2.5 px-4 border border-transparent rounded-xl shadow-lg text-xs md:text-sm font-semibold text-white bg-brand-gold-500 hover:bg-brand-gold-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-gold-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer font-sans"
              >
                {submitting ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin text-white" />
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <span>Enter Hub</span>
                )}
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

export default Login;