import React, { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import toast from "react-hot-toast";
import { useAdminAuth } from "../../context/AdminAuthContext";
import Button from "../../components/Button";
import Logo from "../../components/Logo";

export default function AdminLogin() {
  const { user, login, loading } = useAdminAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@sola-way.com");
  const [password, setPassword] = useState("admin1234");
  const [submitting, setSubmitting] = useState(false);

  if (!loading && user) return <Navigate to="/admin" replace />;

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await login(email, password);
      navigate("/admin");
    } catch (err) {
      toast.error(err.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bone flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[480px] h-[480px] bg-sun-radial rounded-full blur-3xl opacity-25 pointer-events-none" />
      <div className="bg-white rounded-3xl shadow-card-lg w-full max-w-md p-8 lg:p-10 relative">
        <Logo variant="full" size="md" />
        <h1 className="mt-8 font-display text-2xl font-extrabold tracking-tight">Admin login</h1>
        <p className="text-grey-500 text-sm mt-1">Manage products, quotes and settings.</p>

        <form onSubmit={onSubmit} className="mt-8 grid gap-3">
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="label">Password</label>
            <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <Button type="submit" variant="dark" size="lg" loading={submitting} className="w-full justify-center mt-2">
            <LogIn size={16} /> Sign in
          </Button>
        </form>
        <p className="mt-6 text-xs text-grey-400 text-center">
          Default seed: admin@sola-way.com / admin1234
        </p>
      </div>
    </div>
  );
}
