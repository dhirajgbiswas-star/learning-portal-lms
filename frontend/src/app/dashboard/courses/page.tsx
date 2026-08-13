import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import EnrollButton from "@/components/EnrollButton";
import CreateCourseForm from "@/components/CreateCourseForm";

export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  const session = await getSession();
  if (!session) return null;
  const isAdmin = session.role === "ADMIN";

  const courses = await prisma.course.findMany({
    where: isAdmin ? {} : { published: true },
    orderBy: { createdAt: "desc" },
    include: {
      _count: { select: { enrollments: true, assignments: true } },
    },
  });

  const myEnrollments =
    session.role === "STUDENT"
      ? await prisma.enrollment.findMany({
          where: { studentId: session.sub },
          select: { courseId: true },
        })
      : [];
  const enrolledIds = new Set(myEnrollments.map((e) => e.courseId));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {isAdmin ? "Manage courses" : "Course catalog"}
          </h1>
          <p className="text-slate-500">
            {isAdmin
              ? "Create and publish courses for your learners."
              : "Browse available courses and enroll."}
          </p>
        </div>
        {isAdmin && <CreateCourseForm />}
      </div>

      {courses.length === 0 ? (
        <div className="card text-sm text-slate-500">No courses available yet.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <div key={c.id} className="card flex flex-col">
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold text-slate-900">{c.title}</h3>
                <span
                  className={`badge ${
                    c.price > 0
                      ? "bg-brand-100 text-brand-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {c.price > 0 ? `$${(c.price / 100).toFixed(2)}` : "Free"}
                </span>
              </div>
              <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-600">
                {c.description || "No description provided."}
              </p>
              <div className="mt-3 flex items-center gap-3 text-xs text-slate-500">
                <span>{c._count.enrollments} enrolled</span>
                <span>·</span>
                <span>{c._count.assignments} assignments</span>
                {isAdmin && !c.published && (
                  <span className="badge bg-slate-100 text-slate-600">Draft</span>
                )}
              </div>
              <div className="mt-4 flex items-center justify-between">
                <Link
                  href={`/dashboard/courses/${c.id}`}
                  className="text-sm font-medium text-brand-600 hover:underline"
                >
                  View details →
                </Link>
                {session.role === "STUDENT" && (
                  <EnrollButton
                    courseId={c.id}
                    price={c.price}
                    enrolled={enrolledIds.has(c.id)}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
