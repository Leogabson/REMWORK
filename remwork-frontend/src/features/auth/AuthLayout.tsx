import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function AuthLayout({ children }: Props) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden"
         style={{ backgroundColor: "var(--color-surface-900)" }}>

      {/* Dot-grid background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--color-border-strong) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Cyan glow — top left */}
      <div
        className="absolute -top-40 -left-40 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Cyan glow — bottom right */}
      <div
        className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-md px-4">
        {/* Brand mark */}
        <div className="text-center mb-8">
          <span
            className="text-3xl font-bold tracking-tight"
            style={{ color: "var(--color-cyan-400)" }}
          >
            Rem<span style={{ color: "var(--color-ink)" }}>Work</span>
          </span>
          <p className="mt-1 text-sm" style={{ color: "var(--color-ink-muted)" }}>
            Remote work, organised.
          </p>
        </div>

        {children}
      </div>
    </div>
  );
}