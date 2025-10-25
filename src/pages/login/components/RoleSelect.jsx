import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, UserCog, GraduationCap } from "lucide-react";

const roles = [
  { key: "admin", label: "Admin", desc: "Institute administration and departments", icon: Shield },
  { key: "faculty", label: "Faculty", desc: "Teachers and instructors", icon: UserCog },
  { key: "student", label: "Student", desc: "Learners and batch members", icon: GraduationCap },
];

const RoleSelect = () => {
  const navigate = useNavigate();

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
      <div className="mx-auto max-w-5xl px-6 py-16 min-h-screen flex flex-col items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900">Choose your role</h1>
          <p className="mt-2 text-gray-600">Select a role to continue to secure login.</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3 w-full">
          {roles.map(({ key, label, desc, icon: Icon }) => (
            <motion.button
              key={key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              onClick={() => navigate(`/auth/${key}`)}
              whileHover={{ y: -4, scale: 1.01 }}
              whileTap={{ scale: 0.995 }}
              className="group rounded-2xl bg-white/95 backdrop-blur p-6 text-left shadow-sm ring-1 ring-blue-100 hover:shadow-md transition"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-600/10 p-3 text-blue-700">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-lg font-semibold text-blue-900">{label}</div>
                  <div className="text-sm text-gray-600">{desc}</div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RoleSelect;


