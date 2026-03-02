import { useState } from "react";
import { Navigate } from "react-router-dom";
import { Activity, Lock, Mail } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../components/common/ToastProvider";

export function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const { toast } = useToast();
  const [form, setForm] = useState({
    email: "admin@shms.so",
    password: "ChangeMe123!"
  });
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/app" replace />;
  }

  const onSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await login(form);
      toast({
        type: "success",
        title: "Welcome back",
        description: "Secure sign-in completed."
      });
    } catch (error) {
      const status = error?.response?.status;
      const rawPayload = error?.response?.data;
      const payloadMessage =
        typeof rawPayload === "object" && rawPayload !== null
          ? rawPayload.message
          : "";
      const isBackendUnavailable =
        !error?.response || [502, 503, 504].includes(status);

      toast({
        type: "error",
        title: "Authentication failed",
        description: isBackendUnavailable
          ? "Backend lama gaarin. Hubi server-ka backend inuu socdo port 5000."
          : payloadMessage || "Check your credentials and try again."
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bg px-4">
      <div className="absolute inset-0 opacity-60 [background:radial-gradient(circle_at_top_right,rgba(11,79,108,0.12),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(76,181,174,0.12),transparent_40%)]" />
      <div className="card-vigma relative w-full max-w-md p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-action bg-brand/10 p-2 text-brand">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold">SHMS Portal</h1>
            <p className="text-xs text-muted">Somali private healthcare operations</p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-muted">Email</span>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="email"
                required
                className="input-vigma !pl-10"
                value={form.email}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, email: event.target.value }))
                }
              />
            </div>
          </label>

          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-muted">Password</span>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="password"
                required
                className="input-vigma !pl-10"
                value={form.password}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, password: event.target.value }))
                }
              />
            </div>
          </label>

          <button type="submit" className="btn-primary w-full" disabled={submitting}>
            {submitting ? "Signing in..." : "Sign In Securely"}
          </button>
        </form>
      </div>
    </div>
  );
}
