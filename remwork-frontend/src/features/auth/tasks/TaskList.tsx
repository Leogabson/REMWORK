import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Plus, ClipboardList } from "lucide-react";
import { getTasks } from "../../../api/tasks";
import type { Task } from "../../../types";
import TaskItem from "./TaskItem";
import AddTaskModal from "./AddTaskModal";

// ── Skeleton row shown while loading ─────────────────────
function SkeletonRow() {
  return (
    <div
      className="card p-4 flex gap-3 animate-pulse"
      aria-hidden="true"
    >
      <div
        className="mt-0.5 w-5 h-5 rounded shrink-0"
        style={{ backgroundColor: "var(--color-surface-600)" }}
      />
      <div className="flex-1 space-y-2">
        <div
          className="h-3 rounded w-2/3"
          style={{ backgroundColor: "var(--color-surface-600)" }}
        />
        <div
          className="h-3 rounded w-1/3"
          style={{ backgroundColor: "var(--color-surface-700)" }}
        />
      </div>
    </div>
  );
}

export default function TaskList() {
  const [showModal, setShowModal] = useState(false);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

  const tasks: Task[] = data?.tasks ?? [];
  const pending = tasks.filter((t) => !t.completed);
  const completed = tasks.filter((t) => t.completed);

  return (
    <div className="max-w-2xl mx-auto">
      {/* ── Page header ── */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1
            className="text-2xl font-bold"
            style={{ color: "var(--color-ink)" }}
          >
            My Tasks
          </h1>
          {!isLoading && (
            <p
              className="text-sm mt-0.5"
              style={{ color: "var(--color-ink-muted)" }}
            >
              {pending.length} pending · {completed.length} completed
            </p>
          )}
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary">
          <Plus size={16} />
          New task
        </button>
      </div>

      {/* ── Loading state ── */}
      {isLoading && (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonRow key={i} />
          ))}
        </div>
      )}

      {/* ── Error state ── */}
      {isError && (
        <div
          className="card p-6 text-center"
          style={{ borderColor: "rgba(239,68,68,0.3)" }}
        >
          <p
            className="text-sm font-medium"
            style={{ color: "#f87171" }}
          >
            Could not load tasks.
          </p>
          <p
            className="text-xs mt-1"
            style={{ color: "var(--color-ink-muted)" }}
          >
            Make sure the backend is running and you're logged in.
          </p>
        </div>
      )}

      {/* ── Empty state ── */}
      {!isLoading && !isError && tasks.length === 0 && (
        <div className="card p-12 text-center">
          <ClipboardList
            size={36}
            className="mx-auto mb-3"
            style={{ color: "var(--color-ink-faint)" }}
          />
          <p
            className="font-medium"
            style={{ color: "var(--color-ink)" }}
          >
            No tasks yet
          </p>
          <p
            className="text-sm mt-1 mb-5"
            style={{ color: "var(--color-ink-muted)" }}
          >
            Create your first task to get started.
          </p>
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary mx-auto"
          >
            <Plus size={15} />
            New task
          </button>
        </div>
      )}

      {/* ── Pending tasks ── */}
      {pending.length > 0 && (
        <section className="space-y-2 mb-6">
          {pending.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </section>
      )}

      {/* ── Completed tasks ── */}
      {completed.length > 0 && (
        <section>
          <p
            className="text-xs font-semibold uppercase tracking-wider mb-2 px-1"
            style={{ color: "var(--color-ink-faint)" }}
          >
            Completed
          </p>
          <div className="space-y-2">
            {completed.map((task) => (
              <TaskItem key={task.id} task={task} />
            ))}
          </div>
        </section>
      )}

      {/* ── Modal ── */}
      {showModal && (
        <AddTaskModal onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}