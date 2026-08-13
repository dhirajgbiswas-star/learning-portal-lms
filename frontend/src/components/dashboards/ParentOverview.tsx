import { prisma } from "@/lib/prisma";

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

export default async function ParentOverview({ userId }: { userId: string }) {
  const profiles = await prisma.studentProfile.findMany({
    where: { parentId: userId },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          progress: { include: { course: { select: { title: true } } } },
          submissions: {
            where: { marks: { not: null } },
            include: { assignment: { select: { title: true, maxMarks: true } } },
            orderBy: { gradedAt: "desc" },
            take: 5,
          },
          _count: { select: { enrollments: true } },
        },
      },
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Parent dashboard</h1>
        <p className="text-slate-500">Read-only view of your children's progress.</p>
      </div>

      {profiles.length === 0 ? (
        <div className="card text-sm text-slate-500">
          No students are linked to your account yet. Ask an admin to link a
          student to your email, or have your child register with you as their
          parent.
        </div>
      ) : (
        profiles.map((p) => {
          const child = p.user;
          const avg =
            child.progress.length > 0
              ? Math.round(
                  child.progress.reduce((s, pr) => s + pr.completion, 0) /
                    child.progress.length
                )
              : 0;
          return (
            <section key={p.id} className="card">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">{child.name}</h2>
                  <p className="text-sm text-slate-500">
                    {child.email} {p.grade ? `· ${p.grade}` : ""}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-500">Avg progress</p>
                  <p className="text-xl font-bold text-brand-700">{avg}%</p>
                </div>
              </div>

              <h3 className="mb-2 text-sm font-semibold text-slate-700">Course progress</h3>
              {child.progress.length === 0 ? (
                <p className="text-sm text-slate-500">Not enrolled in any course yet.</p>
              ) : (
                <ul className="space-y-3">
                  {child.progress.map((pr) => (
                    <li key={pr.id}>
                      <div className="mb-1 flex justify-between text-sm">
                        <span className="text-slate-700">{pr.course.title}</span>
                        <span className="text-slate-500">{Math.round(pr.completion)}%</span>
                      </div>
                      <ProgressBar value={pr.completion} />
                    </li>
                  ))}
                </ul>
              )}

              <h3 className="mb-2 mt-5 text-sm font-semibold text-slate-700">Recent grades</h3>
              {child.submissions.length === 0 ? (
                <p className="text-sm text-slate-500">No graded work yet.</p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {child.submissions.map((s) => (
                    <li key={s.id} className="flex items-center justify-between py-2 text-sm">
                      <span className="text-slate-700">{s.assignment.title}</span>
                      <span className="badge bg-green-100 text-green-700">
                        {s.marks}/{s.assignment.maxMarks}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })
      )}
    </div>
  );
}
