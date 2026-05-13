import { useAuthStore } from "./store/useAuthStore";
import AuthPage from "./features/auth/AuthPage";
import DashboardLayout from "./layouts/DashboardLayout";
import TaskList from "./features/auth/tasks/TaskList";

export default function App() {
  const token = useAuthStore((s) => s.token);

  if (!token) return <AuthPage />;

  return (
    <DashboardLayout>
      <TaskList />
    </DashboardLayout>
  );
}