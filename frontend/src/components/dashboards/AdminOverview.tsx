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

export default async function AdminOverview() {
  const [students, parents, courses, submissions, ungraded] = await Promise.all([
    prisma.user.count({ where: { role: "STUDENT" } }),
    prisma.user.count({ where: { role: "PARENT" } }),
    prisma.course.count(),
    prisma.submission.count(),
    prisma.submission.count({ where: { marks: null } }),
  ]);

  const recentCourses = await prisma.course.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
    include: { _count: { select: { enrollments: true } } },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin dashboard</h1>
          <p className="text-slate-500">Manage users, courses, and grading.</p>
        </div>
        <Link href="/dashboard/courses" className="btn-primary">
          + New course
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Students" value={students} />
        <StatCard label="Parents" value={parents} />
        <StatCard label="Courses" value={courses} />
        <StatCard label="Submissions" value={submissions} />
      </div>

      {ungraded > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          You have <strong>{ungraded}</strong> submission(s) waiting to be graded.
        </div>
      )}

      <section className="card">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent courses</h2>
          <Link href="/dashboard/courses" className="text-sm font-medium text-brand-600 hover:underline">
            Manage all →
          </Link>
        </div>
        {recentCourses.length === 0 ? (
          <p className="text-sm text-slate-500">No courses yet. Create your first one.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {recentCourses.map((c) => (
              <li key={c.id} className="flex items-center justify-between py-3">
                <div>
                  <Link
                    href={`/dashboard/courses/${c.id}`}
                    className="font-medium text-slate-800 hover:text-brand-700"
                  >
                    {c.title}
                  </Link>
                  <p className="text-xs text-slate-500">
                    {c._count.enrollments} enrolled ·{" "}
                    {c.price > 0 ? `$${(c.price / 100).toFixed(2)}` : "Free"}
                  </p>
                </div>
                <span
                  className={`badge ${
                    c.published
                      ? "bg-green-100 text-green-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {c.published ? "Published" : "Draft"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
