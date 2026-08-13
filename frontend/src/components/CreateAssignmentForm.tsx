"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateAssignmentForm({ courseId }: { courseId: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const due = String(form.get("dueDate") || "");
    const payload = {
      courseId,
      title: String(form.get("title")),
      description: String(form.get("description") || ""),
      maxMarks: Number(form.get("maxMarks") || 100),
      dueDate: due ? new Date(due).toISOString() : null,
    };
    try {
      const res = await fetch("/api/assignments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setOpen(false);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error");
    } finally {
      setLoading(false);
    }
  }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="btn-ghost text-sm">
        + Add assignment
      </button>
    );
  }

  return (
    <form onSubmit={submit} className="mt-3 space-y-3 rounded-lg bg-slate-50 p-3">
      <input name="title" required placeholder="Assignment title" className="input" />
      <textarea name="description" rows={2} placeholder="Instructions" className="input" />
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label text-xs">Due date</label>
          <input name="dueDate" type="datetime-local" className="input" />
        </div>
        <div>
          <label className="label text-xs">Max marks</label>
          <input name="maxMarks" type="number" min={1} defaultValue={100} className="input" />
        </div>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="flex gap-2">
        <button type="submit" disabled={loading} className="btn-primary text-sm">
          {loading ? "Saving…" : "Create"}
        </button>
        <button type="button" onClick={() => setOpen(false)} className="btn-ghost text-sm">
          Cancel
        </button>
      </div>
    </form>
  );
}
