"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Sub {
  id: string;
  studentName: string;
  text: string | null;
  fileUrl: string | null;
  marks: number | null;
  feedback: string | null;
  maxMarks: number;
}

export default function GradePanel({ submissions }: { submissions: Sub[] }) {
  if (submissions.length === 0) {
    return <p className="text-sm text-slate-500">No submissions yet.</p>;
  }
  return (
    <ul className="space-y-3">
      {submissions.map((s) => (
        <SubmissionRow key={s.id} sub={s} />
      ))}
    </ul>
  );
}

function SubmissionRow({ sub }: { sub: Sub }) {
  const router = useRouter();
  const [marks, setMarks] = useState<string>(sub.marks?.toString() ?? "");
  const [feedback, setFeedback] = useState(sub.feedback ?? "");
  const [loading, setLoading] = useState(false);

  async function grade() {
    setLoading(true);
    try {
      const res = await fetch("/api/submissions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submissionId: sub.id,
          marks: Number(marks || 0),
          feedback: feedback || undefined,
        }),
      });
      if (res.ok) router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <li className="rounded-lg border border-slate-200 p-3">
      <div className="flex items-center justify-between">
        <p className="font-medium text-slate-800">{sub.studentName}</p>
        {sub.marks != null && (
          <span className="badge bg-green-100 text-green-700">
            {sub.marks}/{sub.maxMarks}
          </span>
        )}
      </div>
      {sub.text && <p className="mt-1 text-sm text-slate-600">{sub.text}</p>}
      {sub.fileUrl && (
        <a href={sub.fileUrl} target="_blank" className="text-sm text-brand-600 hover:underline">
          View attachment
        </a>
      )}
      <div className="mt-2 flex flex-wrap items-end gap-2">
        <div>
          <label className="label text-xs">Marks (/{sub.maxMarks})</label>
          <input
            type="number"
            min={0}
            max={sub.maxMarks}
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
            className="input w-24"
          />
        </div>
        <input
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Feedback (optional)"
          className="input flex-1"
        />
        <button onClick={grade} disabled={loading} className="btn-primary text-sm">
          {loading ? "Saving…" : "Save grade"}
        </button>
      </div>
    </li>
  );
}
