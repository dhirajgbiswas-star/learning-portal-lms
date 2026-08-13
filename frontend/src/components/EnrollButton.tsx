"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function EnrollButton({
  courseId,
  price,
  enrolled,
}: {
  courseId: string;
  price: number;
  enrolled: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (enrolled) {
    return <span className="badge bg-green-100 text-green-700">Enrolled</span>;
  }

  async function enroll() {
    setLoading(true);
    setError(null);
    try {
      if (price > 0) {
        const res = await fetch("/api/payments/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ courseId }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Checkout failed");
        window.location.href = data.url; // redirect to (simulated) checkout
        return;
      }
      const res = await fetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Enrollment failed");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button onClick={enroll} disabled={loading} className="btn-primary">
        {loading
          ? "Processing…"
          : price > 0
            ? `Enroll · $${(price / 100).toFixed(2)}`
            : "Enroll for free"}
      </button>
      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
}
