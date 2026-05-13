import { useState } from "react";
import { Loader2, LogIn, Mail, Lock, AlertCircle } from "lucide-react";
import { login } from "../../api/auth";
import { useAuthStore } from "../../store/useAuthStore";

interface Props {
  onSwitch: () => void;
}

interface FormState {
  email: string;
  password: string;
}

interface FieldErrors {
  email?: string;
  password?: string;
}

function validate(form: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Enter a valid email address.";
  if (form.password.length < 6)
    errors.password = "Password must be at least 6 characters.";
  return errors;
}

export default function LoginForm({ onSwitch }: Props) {
  const setAuth = useAuthStore((s) => s.setAuth);

  const [form, setForm] = useState<FormState>({ email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    // Clear the field error as the user types
    setFieldErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    setServerError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const errors = validate(form);
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      return;
    }

    setLoading(true);
    setServerError("");

    try {
      const data = await login(form);
      // Backend only returns a token on login — derive a minimal user
      // object from the JWT payload so the store has something to show.
      const payload = JSON.parse(atob(data.token.split(".")[1]));
      setAuth({ id: payload.user_id, email: form.email, created_at: "" }, data.token);
    } catch (err: any) {
      setServerError(err.response?.data?.error ?? "Login failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-8">
      <h2 className="text-xl font-semibold mb-1" style={{ color: "var(--color-ink)" }}>
        Welcome back
      </h2>
      <p className="text-sm mb-6" style={{ color: "var(--color-ink-muted)" }}>
        Sign in to your account
      </p>

      {serverError && (
        <div
          className="flex items-center gap-2 rounded-lg px-3 py-2 mb-4 text-sm"
          style={{
            backgroundColor: "rgba(239,68,68,0.1)",
            border: "1px solid rgba(239,68,68,0.3)",
            color: "#f87171",
          }}
        >
          <AlertCircle size={15} />
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Email */}
        <div>
          <label className="block text-xs font-medium mb-1.5"
                 style={{ color: "var(--color-ink-muted)" }}>
            Email
          </label>
          <div className="relative">
            <Mail
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: "var(--color-ink-faint)" }}
            />
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={form.email}
              onChange={handleChange}
              className="input pl-9"
              style={
                fieldErrors.email
                  ? { borderColor: "#f87171", boxShadow: "0 0 0 1px #f87171" }
                  : {}
              }
            />
          </div>
          {fieldErrors.email && (
            <p className="mt-1 text-xs" style={{ color: "#f87171" }}>
              {fieldErrors.email}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block text-xs font-medium mb-1.5"
                 style={{ color: "var(--color-ink-muted)" }}>
            Password
          </label>
          <div className="relative">
            <Lock
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: "var(--color-ink-faint)" }}
            />
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              className="input pl-9"
              style={
                fieldErrors.password
                  ? { borderColor: "#f87171", boxShadow: "0 0 0 1px #f87171" }
                  : {}
              }
            />
          </div>
          {fieldErrors.password && (
            <p className="mt-1 text-xs" style={{ color: "#f87171" }}>
              {fieldErrors.password}
            </p>
          )}
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full justify-center mt-2">
          {loading ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <LogIn size={16} />
          )}
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm" style={{ color: "var(--color-ink-muted)" }}>
        No account?{" "}
        <button
          onClick={onSwitch}
          className="font-medium transition-colors"
          style={{ color: "var(--color-cyan-400)" }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.color = "var(--color-cyan-500)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "var(--color-cyan-400)")
          }
        >
          Create one
        </button>
      </p>
    </div>
  );
}