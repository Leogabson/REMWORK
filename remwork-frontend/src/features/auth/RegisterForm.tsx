import { useState } from "react";
import { Loader2, UserPlus, Mail, Lock, AlertCircle, CheckCircle2 } from "lucide-react";
import { register } from "../../api/auth";

interface Props {
  onSwitch: () => void;
}

interface FormState {
  email: string;
  password: string;
  confirm: string;
}

interface FieldErrors {
  email?: string;
  password?: string;
  confirm?: string;
}

function validate(form: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Enter a valid email address.";
  if (form.password.length < 6)
    errors.password = "Password must be at least 6 characters.";
  if (form.confirm !== form.password)
    errors.confirm = "Passwords do not match.";
  return errors;
}

export default function RegisterForm({ onSwitch }: Props) {
  const [form, setForm] = useState<FormState>({
    email: "",
    password: "",
    confirm: "",
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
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
      await register({ email: form.email, password: form.password });
      setSuccess(true);
    } catch (err: any) {
      setServerError(err.response?.data?.error ?? "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="card p-8 text-center">
        <CheckCircle2
          size={40}
          className="mx-auto mb-3"
          style={{ color: "var(--color-cyan-400)" }}
        />
        <h2 className="text-lg font-semibold" style={{ color: "var(--color-ink)" }}>
          Account created!
        </h2>
        <p className="mt-1 text-sm mb-6" style={{ color: "var(--color-ink-muted)" }}>
          You can now sign in with your credentials.
        </p>
        <button onClick={onSwitch} className="btn-primary mx-auto">
          Go to Sign in
        </button>
      </div>
    );
  }

  return (
    <div className="card p-8">
      <h2 className="text-xl font-semibold mb-1" style={{ color: "var(--color-ink)" }}>
        Create an account
      </h2>
      <p className="text-sm mb-6" style={{ color: "var(--color-ink-muted)" }}>
        Start organising your remote work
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
              autoComplete="new-password"
              placeholder="Min. 6 characters"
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

        {/* Confirm */}
        <div>
          <label className="block text-xs font-medium mb-1.5"
                 style={{ color: "var(--color-ink-muted)" }}>
            Confirm password
          </label>
          <div className="relative">
            <Lock
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: "var(--color-ink-faint)" }}
            />
            <input
              name="confirm"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              value={form.confirm}
              onChange={handleChange}
              className="input pl-9"
              style={
                fieldErrors.confirm
                  ? { borderColor: "#f87171", boxShadow: "0 0 0 1px #f87171" }
                  : {}
              }
            />
          </div>
          {fieldErrors.confirm && (
            <p className="mt-1 text-xs" style={{ color: "#f87171" }}>
              {fieldErrors.confirm}
            </p>
          )}
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full justify-center mt-2">
          {loading ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <UserPlus size={16} />
          )}
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm" style={{ color: "var(--color-ink-muted)" }}>
        Already have an account?{" "}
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
          Sign in
        </button>
      </p>
    </div>
  );
}