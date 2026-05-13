import { useState } from "react";
import type { ReactNode } from "react";
import {
  CheckSquare, LogOut, Menu, X, ChevronDown,
} from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

interface Props {
  children: ReactNode;
}

export default function DashboardLayout({ children }: Props) {
  const { user, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div
      className="min-h-screen flex"
      style={{ backgroundColor: "var(--color-surface-900)" }}
    >
      {/* ── Mobile overlay ── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={`
          fixed top-0 left-0 z-30 h-full w-64 flex flex-col
          border-r transition-transform duration-200 lg:translate-x-0 lg:static lg:z-auto
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        style={{
          backgroundColor: "var(--color-surface-800)",
          borderColor: "var(--color-border)",
        }}
      >
        {/* Brand */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: "var(--color-border)" }}
        >
          <span className="text-xl font-bold tracking-tight">
            <span style={{ color: "var(--color-cyan-400)" }}>Rem</span>
            <span style={{ color: "var(--color-ink)" }}>Work</span>
          </span>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden btn-ghost p-1"
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          <NavItem icon={<CheckSquare size={17} />} label="Tasks" active />
        </nav>

        {/* User profile block */}
        <div
          className="border-t p-3"
          style={{ borderColor: "var(--color-border)" }}
        >
          <button
            onClick={() => setProfileOpen((p) => !p)}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors"
            style={{ color: "var(--color-ink)" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor =
                "var(--color-surface-600)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "transparent")
            }
          >
            {/* Avatar */}
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold"
              style={{
                backgroundColor: "rgba(6,182,212,0.15)",
                color: "var(--color-cyan-400)",
              }}
            >
              {user?.email?.[0]?.toUpperCase() ?? "U"}
            </div>

            <div className="flex-1 text-left overflow-hidden">
              <p
                className="text-xs font-medium truncate"
                style={{ color: "var(--color-ink)" }}
              >
                {user?.email ?? "User"}
              </p>
              <p className="text-xs" style={{ color: "var(--color-ink-muted)" }}>
                Free plan
              </p>
            </div>

            <ChevronDown
              size={14}
              className={`shrink-0 transition-transform ${profileOpen ? "rotate-180" : ""}`}
              style={{ color: "var(--color-ink-muted)" }}
            />
          </button>

          {/* Dropdown */}
          {profileOpen && (
            <div
              className="mt-1 rounded-lg border overflow-hidden"
              style={{
                backgroundColor: "var(--color-surface-700)",
                borderColor: "var(--color-border)",
              }}
            >
              <button
                onClick={logout}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm transition-colors"
                style={{ color: "#f87171" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor =
                    "rgba(239,68,68,0.08)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "transparent")
                }
              >
                <LogOut size={15} />
                Sign out
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* ── Main area ── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile topbar */}
        <header
          className="lg:hidden flex items-center gap-3 px-4 py-3 border-b"
          style={{
            backgroundColor: "var(--color-surface-800)",
            borderColor: "var(--color-border)",
          }}
        >
          <button
            onClick={() => setSidebarOpen(true)}
            className="btn-ghost p-1.5"
          >
            <Menu size={20} />
          </button>
          <span className="text-lg font-bold">
            <span style={{ color: "var(--color-cyan-400)" }}>Rem</span>
            <span style={{ color: "var(--color-ink)" }}>Work</span>
          </span>
        </header>

        <main className="flex-1 p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}

// ── Small helper ──────────────────────────────────────────
function NavItem({
  icon,
  label,
  active = false,
}: {
  icon: ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <button
      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
      style={{
        backgroundColor: active
          ? "rgba(6,182,212,0.12)"
          : "transparent",
        color: active
          ? "var(--color-cyan-400)"
          : "var(--color-ink-muted)",
      }}
    >
      {icon}
      {label}
    </button>
  );
}