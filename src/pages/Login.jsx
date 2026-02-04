import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { User, Lock, Mail, ChevronRight, Activity, ShieldCheck, Stethoscope, HeartPulse } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("admin"); // admin | doctor | patient
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const baseURL = "https://main-project-backend-files.onrender.com/api/auth";
      
      /* ========= REGISTER ========= */
      if (isRegister) {
        if (role === "doctor") {
          alert("Doctor registration is only allowed by Admin.");
          setLoading(false);
          return;
        }

        const endpoint = role === "admin" ? "/register-admin" : "/register-patient";
        await axios.post(`${baseURL}${endpoint}`, form);
        
        alert(`${role.charAt(0).toUpperCase() + role.slice(1)} registered successfully. Please login.`);
        setIsRegister(false);
        setForm({ name: "", email: "", password: "" });
        setLoading(false);
        return;
      }

      /* ========= LOGIN ========= */
      const res = await axios.post(`${baseURL}/login`, {
        email: form.email,
        password: form.password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      // Add a small delay for better UX
      setTimeout(() => {
        if (res.data.role === "admin") navigate("/admin/dashboard");
        else if (res.data.role === "doctor") navigate("/doctor/dashboard");
        else navigate("/patient/dashboard");
      }, 500);

    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
      setLoading(false);
    }
  };

  const getRoleIcon = (r) => {
    switch(r) {
      case "admin": return <ShieldCheck size={20} />;
      case "doctor": return <Stethoscope size={20} />;
      case "patient": return <HeartPulse size={20} />;
      default: return <User size={20} />;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 min-h-[600px]">
        
        {/* LEFT SIDE - BRANDING & VISUALS */}
        <div className="hidden md:flex flex-col justify-between bg-blue-600 text-white p-12 relative overflow-hidden">
          {/* Abstract Shapes */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-64 h-64 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-blue-600">
                <Activity size={24} />
              </div>
              <h1 className="text-2xl font-bold tracking-wider">ANBU HOSPITAL</h1>
            </div>
            
            <h2 className="text-4xl font-bold leading-tight mb-6">
              Advanced Care,<br/>
              Trusted by All.
            </h2>
            <p className="text-blue-100 text-lg leading-relaxed max-w-sm">
              Experience the future of healthcare management with our secure, efficient, and user-friendly platform.
            </p>
          </div>

          <div className="relative z-10 text-sm text-blue-200">
            © 2026 Anbu Hospital Management System
          </div>
        </div>

        {/* RIGHT SIDE - FORM */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            <div className="mb-10 text-center md:text-left">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {isRegister ? "Create Account" : "Welcome Back"}
              </h2>
              <p className="text-gray-500">
                {isRegister ? "Join us to manage your healthcare journey." : "Please enter your details to sign in."}
              </p>
            </div>

            {/* ROLE SELECTOR */}
            <div className="grid grid-cols-3 gap-2 mb-8 bg-gray-50 p-1 rounded-xl border border-gray-100">
              {["admin", "doctor", "patient"].map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    setRole(r);
                    if (r === 'doctor') setIsRegister(false); // Doctors can't self-register
                  }}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    role === r 
                      ? "bg-white text-blue-600 shadow-sm border border-gray-200" 
                      : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {getRoleIcon(r)}
                  <span className="capitalize">{r}</span>
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {isRegister && (
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700 ml-1">Full Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <User size={18} />
                    </div>
                    <input
                      type="text"
                      name="name"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700 ml-1">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Mail size={18} />
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700 ml-1">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Lock size={18} />
                  </div>
                  <input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <span className="animate-pulse">Processing...</span>
                ) : (
                  <>
                    {isRegister ? "Create Account" : "Sign In"} <ChevronRight size={18} />
                  </>
                )}
              </button>
            </form>

            {role !== 'doctor' && (
              <div className="mt-8 text-center">
                <p className="text-gray-500 text-sm">
                  {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
                  <button
                    onClick={() => {
                      setIsRegister(!isRegister);
                      setForm({ name: "", email: "", password: "" });
                    }}
                    className="text-blue-600 font-bold hover:underline"
                  >
                    {isRegister ? "Sign In" : "Register Now"}
                  </button>
                </p>
              </div>
            )}
            
            {role === 'doctor' && (
               <div className="mt-8 text-center">
                <p className="text-gray-400 text-xs bg-gray-50 p-3 rounded-lg border border-gray-100">
                  Note: Doctor accounts must be created by the Hospital Administrator.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
