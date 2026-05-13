import { useState } from "react";
import AuthLayout from "./AuthLayout";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

type View = "login" | "register";

export default function AuthPage() {
  const [view, setView] = useState<View>("login");

  return (
    <AuthLayout>
      <div
        // Animate the card swap with a fade
        key={view}
        style={{ animation: "fadeIn 200ms ease" }}
      >
        {view === "login" ? (
          <LoginForm onSwitch={() => setView("register")} />
        ) : (
          <RegisterForm onSwitch={() => setView("login")} />
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </AuthLayout>
  );
}