"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface UserRow {
  id: string;
  name: string;
  email: string;
  role: string;
  parentId?: string | null;
}

export default function UsersManager({
  students,
  parents,
}: {
  students: UserRow[];
  parents: UserRow[];
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function createUser(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      (e.target as HTMLFormElement).reset();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error");
    } finally {
      setLoading(false);
    }
  }

  async function linkParent(studentId: string, parentId: string) {
    await fetch("/api/users/link", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ studentId, parentId: parentId || null }),
    });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <section className="card">
        <h2 className="mb-4 text-lg font-semibold">Create user</h2>
        <form onSubmit={createUser} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <input name="name" required placeholder="Full name" className="input" />
          <input name="email" type="email" required placeholder="Email" className="input" />
          <input name="password" type="password" required minLength={8} placeholder="Password (8+)" className="input" />
          <select name="role" className="input" defaultValue="STUDENT">
            <option value="STUDENT">Student</option>
            <option value="PARENT">Parent</option>
            <option value="ADMIN">Admin</option>
          </select>
          <div className="sm:col-span-2 lg:col-span-4">
            {error && <p className="mb-2 text-sm text-red-600">{error}</p>}
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? "Creating…" : "Create user"}
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <h2 className="mb-4 text-lg font-semibold">Students &amp; parent links</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                <th className="py-2">Student</th>
                <th className="py-2">Email</th>
                <th className="py-2">Linked parent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((s) => (
                <tr key={s.id}>
                  <td className="py-2 font-medium text-slate-800">{s.name}</td>
                  <td className="py-2 text-slate-600">{s.email}</td>
                  <td className="py-2">
                    <select
                      defaultValue={s.parentId ?? ""}
                      onChange={(e) => linkParent(s.id, e.target.value)}
                      className="input max-w-[220px]"
                    >
                      <option value="">— none —</option>
                      {parents.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.email})
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr>
                  <td colSpan={3} className="py-3 text-slate-500">
                    No students yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
