import React, { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, UserCog, GraduationCap } from "lucide-react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON
);

// Debug environment variables
console.log("LoginForm: VITE_SUPABASE_URL:", import.meta.env.VITE_SUPABASE_URL);
console.log("LoginForm: VITE_SUPABASE_ANON:", import.meta.env.VITE_SUPABASE_ANON ? "Present" : "Missing");



const roleMeta = {
  admin: { label: "Admin", icon: Shield, accent: "from-blue-600 to-indigo-600" },
  faculty: { label: "Faculty", icon: UserCog, accent: "from-cyan-600 to-blue-600" },
  student: { label: "Student", icon: GraduationCap, accent: "from-emerald-600 to-teal-600" },
};

const LoginForm = () => {
  const { role } = useParams();
  const navigate = useNavigate();

  // Safely resolve role or default to null
  const meta = useMemo(() => roleMeta[role] ?? null, [role]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      console.log("Login: Attempting to sign in with email:", email);
      console.log("Login: Role:", role);
      
      //  Sign in with Supabase Auth
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      console.log("Login: Auth response data:", data);
      console.log("Login: Auth error:", error);
      
      if (error) throw error;

      const user = data.user;
      if (!user) throw new Error("No user found.");

      console.log("Login: User found:", user.id);
      console.log("Login: Fetching profile from profiles table...");

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      console.log("Login: Profile data:", profile);
      console.log("Login: Profile error:", profileError);

      if (profileError || !profile) throw new Error("User profile not found.");

      console.log("Login: Profile role:", profile.role, "Expected role:", role);
      if (profile.role !== role) {
        await supabase.auth.signOut();
        throw new Error(`Access denied. You are registered as a ${profile.role}.`);
      }

      console.log("Login: Role verified, navigating to dashboard");
      navigate(`/${role}/dashboard`);
    } catch (err) {
      console.error("Login Error:", err.message);
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  //  If role is invalid, show fallback screen
  if (!meta) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center">
        <h2 className="text-2xl font-bold text-gray-800">Invalid role</h2>
        <p className="text-gray-600 mt-2">Please select a valid role to continue.</p>
        <button
          onClick={() => navigate("/auth")}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Go Back
        </button>
      </div>
    );
  }

  const Icon = meta.icon;

  return (
    <div
      className="min-h-screen relative text-gray-800"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.85), rgba(255,255,255,0.92)), url('https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1960&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="mx-auto max-w-xl px-6 py-16 min-h-screen flex flex-col items-center justify-center">
        {/* Header */}
        <div className="text-center">
          <div
            className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r ${meta.accent} px-4 py-2 text-white`}
          >
            <Icon className="h-5 w-5" />
            <span className="font-semibold">{meta.label} Login</span>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold text-blue-900">
            Welcome back
          </h1>
          <p className="mt-1 text-gray-600">Sign in to continue.</p>
        </div>

        {/* Login Form */}
        <motion.form
          onSubmit={handleLogin}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-8 w-full rounded-2xl bg-white p-8 md:p-10 shadow-sm ring-1 ring-blue-100"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-blue-900">
                Email
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                placeholder="you@college.edu"
                className="mt-1 w-full rounded-lg border border-blue-200 bg-white px-3 py-3 text-base text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-blue-900">
                Password
              </label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                required
                placeholder="••••••••"
                className="mt-1 w-full rounded-lg border border-blue-200 bg-white px-3 py-3 text-base text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="mt-3 text-sm text-red-600 font-medium bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {errorMsg}
            </div>
          )}

          <button
            disabled={loading}
            type="submit"
            className="mt-6 w-full rounded-lg bg-blue-600 py-3 text-white font-semibold hover:bg-blue-700 transition disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/auth")}
            className="mt-3 w-full text-sm text-blue-700 hover:underline"
          >
            Choose a different role
          </button>
        </motion.form>
      </div>
    </div>
  );
};

export default LoginForm;
