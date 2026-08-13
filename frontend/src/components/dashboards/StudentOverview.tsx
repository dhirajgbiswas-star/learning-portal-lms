import Link from "next/link";
import { prisma } from "@/lib/prisma";

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="card">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
      <div
        className="h-full rounded-full bg-brand-600"
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}

export default async function StudentOverview({
  userId,
  name,
}: {
  userId: string;
  name: string;
}) {
  const [enrollments, progress, submissions] = await Promise.all([
    prisma.enrollment.findMany({
      where: { studentId: userId },
      include: { course: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.progress.findMany({
      where: { studentId: userId },
      include: { course: { select: { title: true } } },
    }),
    prisma.submission.findMany({
      where: { studentId: userId },
      include: { assignment: { select: { title: true, maxMarks: true } } },
      orderBy: { submittedAt: "desc" },
      take: 5,
    }),
  ]);

  const avg =
    progress.length > 0
      ? Math.round(progress.reduce((s, p) => s + p.completion, 0) / progress.length)
      : 0;
  const graded = submissions.filter((s) => s.marks != null).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Hi, {name.split(" ")[0]} 👋</h1>
        <p className="text-slate-500">Here's your learning at a glance.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Enrolled courses" value={enrollments.length} />
        <StatCard label="Average progress" value={`${avg}%`} />
        <StatCard label="Graded submissions" value={graded} />
      </div>

      <section className="card">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">My courses</h2>
          <Link href="/dashboard/courses" className="text-sm font-medium text-brand-600 hover:underline">
            Browse catalog →
          </Link>
        </div>
        {enrollments.length === 0 ? (
          <p className="text-sm text-slate-500">
            You're not enrolled yet. Visit the{" "}
            <Link href="/dashboard/courses" className="text-brand-600 hover:underline">
              catalog
            </Link>{" "}
            to get started.
          </p>
        ) : (
          <ul className="space-y-4">
            {enrollments.map((e) => {
              const p = progress.find((pr) => pr.courseId === e.courseId);
              return (
                <li key={e.id}>
                  <div className="mb-1 flex items-center justify-between">
                    <Link
                      href={`/dashboard/courses/${e.courseId}`}
                      className="font-medium text-slate-800 hover:text-brand-700"
                    >
                      {e.course.title}
                    </Link>
                    <span className="text-sm text-slate-500">
                      {Math.round(p?.completion ?? 0)}%
                    </span>
                  </div>
                  <ProgressBar value={p?.completion ?? 0} />
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="card">
        <h2 className="mb-4 text-lg font-semibold">Recent submissions</h2>
        {submissions.length === 0 ? (
          <p className="text-sm text-slate-500">No submissions yet.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {submissions.map((s) => (
              <li key={s.id} className="flex items-center justify-between py-2 text-sm">
                <span className="text-slate-700">{s.assignment.title}</span>
                {s.marks != null ? (
                  <span className="badge bg-green-100 text-green-700">
                    {s.marks}/{s.assignment.maxMarks}
                  </span>
                ) : (
                  <span className="badge bg-amber-100 text-amber-700">Pending</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
