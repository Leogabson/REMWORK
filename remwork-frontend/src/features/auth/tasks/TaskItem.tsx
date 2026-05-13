import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Trash2, Pencil, Check, X, Loader2 } from "lucide-react";
import { updateTask, deleteTask } from "../../../api/tasks";
import type { Task } from "../../../types";

interface Props {
  task: Task;
}

export default function TaskItem({ task }: Props) {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(task.description);

  // ── Toggle completed ──────────────────────────────────
  const toggleMutation = useMutation({
    mutationFn: () =>
      updateTask(task.id, {
        title: task.title,
        description: task.description,
        completed: !task.completed,
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  // ── Save edit ─────────────────────────────────────────
  const editMutation = useMutation({
    mutationFn: () =>
      updateTask(task.id, {
        title: editTitle,
        description: editDesc,
        completed: task.completed,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      setEditing(false);
    },
  });

  // ── Delete ────────────────────────────────────────────
  const deleteMutation = useMutation({
    mutationFn: () => deleteTask(task.id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  const isBusy =
    toggleMutation.isPending ||
    editMutation.isPending ||
    deleteMutation.isPending;

  return (
    <div
      className="card p-4 flex gap-3 group transition-all"
      style={{
        opacity: deleteMutation.isPending ? 0.4 : 1,
        borderColor: task.completed
          ? "var(--color-border)"
          : "var(--color-border)",
      }}
    >
      {/* Checkbox */}
      <button
        onClick={() => toggleMutation.mutate()}
        disabled={isBusy}
        className="mt-0.5 shrink-0 w-5 h-5 rounded flex items-center justify-center border transition-colors"
        style={{
          backgroundColor: task.completed
            ? "var(--color-cyan-500)"
            : "transparent",
          borderColor: task.completed
            ? "var(--color-cyan-500)"
            : "var(--color-border-strong)",
        }}
      >
        {toggleMutation.isPending ? (
          <Loader2 size={11} className="animate-spin text-white" />
        ) : task.completed ? (
          <Check size={11} color="white" strokeWidth={3} />
        ) : null}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {editing ? (
          <div className="space-y-2">
            <input
              className="input text-sm"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              autoFocus
            />
            <input
              className="input text-sm"
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
              placeholder="Description (optional)"
            />
          </div>
        ) : (
          <>
            <p
              className="text-sm font-medium leading-snug"
              style={{
                color: task.completed
                  ? "var(--color-ink-muted)"
                  : "var(--color-ink)",
                textDecoration: task.completed ? "line-through" : "none",
              }}
            >
              {task.title}
            </p>
            {task.description && (
              <p
                className="text-xs mt-0.5 truncate"
                style={{ color: "var(--color-ink-muted)" }}
              >
                {task.description}
              </p>
            )}
          </>
        )}
      </div>

      {/* Status badge */}
      {!editing && (
        <span className={task.completed ? "badge-done" : "badge-pending"}>
          {task.completed ? "Done" : "Pending"}
        </span>
      )}

      {/* Actions */}
      <div className="flex items-center gap-1 shrink-0">
        {editing ? (
          <>
            <button
              onClick={() => editMutation.mutate()}
              disabled={isBusy || !editTitle.trim()}
              className="p-1.5 rounded-md transition-colors"
              style={{ color: "var(--color-cyan-400)" }}
              title="Save"
            >
              {editMutation.isPending ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <Check size={15} />
              )}
            </button>
            <button
              onClick={() => {
                setEditing(false);
                setEditTitle(task.title);
                setEditDesc(task.description);
              }}
              className="p-1.5 rounded-md transition-colors"
              style={{ color: "var(--color-ink-muted)" }}
              title="Cancel"
            >
              <X size={15} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setEditing(true)}
              disabled={isBusy}
              className="p-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ color: "var(--color-ink-muted)" }}
              title="Edit"
            >
              <Pencil size={15} />
            </button>
            <button
              onClick={() => deleteMutation.mutate()}
              disabled={isBusy}
              className="p-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ color: "#f87171" }}
              title="Delete"
            >
              {deleteMutation.isPending ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <Trash2 size={15} />
              )}
            </button>
          </>
        )}
      </div>
    </div>
  );
}