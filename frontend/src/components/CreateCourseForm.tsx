"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateCourseForm() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const payload = {
      title: String(form.get("title")),
      description: String(form.get("description") || ""),
      price: Math.round(Number(form.get("price") || 0) * 100),
      published: form.get("published") === "on",
    };
    try {
      const res = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create course");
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
      <button onClick={() => setOpen(true)} className="btn-primary">
        + New course
      </button>
    );
  }

  return (
    <div className="card w-full max-w-xl">
      <h3 className="text-lg font-semibold">Create a course</h3>
      <form onSubmit={onSubmit} className="mt-4 space-y-4">
        <div>
          <label className="label" htmlFor="title">Title</label>
          <input id="title" name="title" required className="input" placeholder="Intro to Python" />
        </div>
        <div>
          <label className="label" htmlFor="description">Description</label>
          <textarea id="description" name="description" rows={3} className="input" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label" htmlFor="price">Price (USD, 0 = free)</label>
            <input id="price" name="price" type="number" min={0} step="0.01" defaultValue={0} className="input" />
          </div>
          <label className="mt-7 flex items-center gap-2 text-sm text-slate-700">
            <input type="checkbox" name="published" defaultChecked /> Publish now
          </label>
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex gap-2">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? "Creating…" : "Create course"}
          </button>
          <button type="button" onClick={() => setOpen(false)} className="btn-ghost">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
