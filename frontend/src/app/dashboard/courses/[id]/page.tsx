import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { parseCourseDescription, parseLessonContent } from "@/lib/lessonContent";
import EnrollButton from "@/components/EnrollButton";
import SubmitAssignment from "@/components/SubmitAssignment";
import CreateAssignmentForm from "@/components/CreateAssignmentForm";
import GradePanel from "@/components/GradePanel";
import ChatBox from "@/components/ChatBox";
import CourseRoadmap from "@/components/CourseRoadmap";
import LessonMaterials from "@/components/LessonMaterials";

export const dynamic = "force-dynamic";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getSession();
  if (!session) return null;

  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      createdBy: { select: { name: true } },
      modules: {
        orderBy: { order: "asc" },
        include: { lessons: { orderBy: { order: "asc" } } },
      },
      assignments: { orderBy: { createdAt: "desc" } },
      _count: { select: { enrollments: true } },
    },
  });
  if (!course) notFound();

  const { description, references } = parseCourseDescription(course.description);
  const roadmapWeeks = course.modules.map((m) => ({
    id: m.id,
    title: m.title,
    order: m.order,
    lessonCount: m.lessons.length,
    lessonTitles: m.lessons.map((l) => l.title),
  }));

  const isAdmin = session.role === "ADMIN";
  const enrollment =
    session.role === "STUDENT"
      ? await prisma.enrollment.findUnique({
          where: { studentId_courseId: { studentId: session.sub, courseId: id } },
        })
      : null;
  const hasAccess = isAdmin || Boolean(enrollment);

  // Submissions: students see their own; admins see all (for grading).
  const mySubs =
    session.role === "STUDENT"
      ? await prisma.submission.findMany({ where: { studentId: session.sub } })
      : [];
  const mySubByAssignment = new Map(mySubs.map((s) => [s.assignmentId, s]));

  const allSubs = isAdmin
    ? await prisma.submission.findMany({
        where: { assignment: { courseId: id } },
        include: { student: { select: { name: true } } },
      })
    : [];

  return (
    <div className="space-y-6">
      <Link href="/dashboard/courses" className="text-sm text-brand-600 hover:underline">
        ← Back to courses
      </Link>

      <header className="card flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{course.title}</h1>
          <p className="mt-1 text-slate-600">{description}</p>
          {references.length > 0 && (
            <div className="mt-3 rounded-lg bg-slate-50 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Supplementary references
              </p>
              <ul className="mt-1 space-y-1 text-sm">
                {references.map((ref) => (
                  <li key={ref.url}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-600 hover:underline"
                    >
                      {ref.label}
                    </a>
                    <span className="text-slate-400"> · external video</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="mt-2 text-xs text-slate-500">
            By {course.createdBy.name} · {course._count.enrollments} enrolled ·{" "}
            {course.price > 0 ? `$${(course.price / 100).toFixed(2)}` : "Free"}
          </p>
        </div>
        {session.role === "STUDENT" && (
          <EnrollButton courseId={course.id} price={course.price} enrolled={hasAccess} />
        )}
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <CourseRoadmap weeks={roadmapWeeks} />

          {/* ---- Weekly topics & learning materials ---- */}
          <section className="card">
            <h2 className="mb-4 text-lg font-semibold">Learning materials</h2>
            {course.modules.length === 0 ? (
              <p className="text-sm text-slate-500">No materials added yet.</p>
            ) : !hasAccess ? (
              <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
                🔒 Enroll to unlock {course.modules.reduce((n, m) => n + m.lessons.length, 0)}{" "}
                topics with reading notes, objectives, and practice exercises.
              </p>
            ) : (
              <div className="space-y-8">
                {course.modules.map((m) => (
                  <div key={m.id}>
                    <h3 className="mb-3 border-b border-slate-100 pb-2 font-semibold text-slate-800">
                      {m.title}
                    </h3>
                    <ul className="space-y-5">
                      {m.lessons.map((l) => {
                        const material = parseLessonContent(l.content);
                        return (
                          <li
                            key={l.id}
                            className="rounded-lg border border-slate-200 bg-white p-4"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <p className="font-medium text-slate-900">{l.title}</p>
                              {l.duration > 0 && (
                                <span className="text-xs text-slate-400">
                                  ~{Math.round(l.duration / 60)} min
                                </span>
                              )}
                            </div>
                            {material ? (
                              <LessonMaterials material={material} />
                            ) : (
                              <p className="mt-2 text-sm text-slate-600">{l.content}</p>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* ---- Assignments ---- */}
          <section className="card">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Assignments</h2>
              {isAdmin && <CreateAssignmentForm courseId={course.id} />}
            </div>
            {course.assignments.length === 0 ? (
              <p className="text-sm text-slate-500">No assignments yet.</p>
            ) : (
              <ul className="space-y-5">
                {course.assignments.map((a) => {
                  const sub = mySubByAssignment.get(a.id);
                  const subsForA = allSubs
                    .filter((s) => s.assignmentId === a.id)
                    .map((s) => ({
                      id: s.id,
                      studentName: s.student.name,
                      text: s.text,
                      fileUrl: s.fileUrl,
                      marks: s.marks,
                      feedback: s.feedback,
                      maxMarks: a.maxMarks,
                    }));
                  return (
                    <li key={a.id} className="border-b border-slate-100 pb-5 last:border-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-slate-800">{a.title}</p>
                        <span className="text-xs text-slate-500">
                          {a.dueDate
                            ? `Due ${new Date(a.dueDate).toLocaleDateString()}`
                            : "No due date"}{" "}
                          · {a.maxMarks} marks
                        </span>
                      </div>
                      {a.description && (
                        <p className="mt-1 text-sm text-slate-600">{a.description}</p>
                      )}

                      {/* Student view */}
                      {session.role === "STUDENT" && hasAccess && (
                        <div className="mt-2">
                          {sub?.marks != null ? (
                            <span className="badge bg-green-100 text-green-700">
                              Graded: {sub.marks}/{a.maxMarks}
                              {sub.feedback ? ` · ${sub.feedback}` : ""}
                            </span>
                          ) : sub ? (
                            <span className="badge bg-amber-100 text-amber-700">
                              Submitted · awaiting grade
                            </span>
                          ) : null}
                          <SubmitAssignment assignmentId={a.id} existingText={sub?.text} />
                        </div>
                      )}

                      {/* Admin grading view */}
                      {isAdmin && (
                        <div className="mt-3">
                          <GradePanel submissions={subsForA} />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>

        {/* ---- Live chat sidebar ---- */}
        <div className="lg:col-span-1">
          <section className="card">
            <h2 className="mb-3 text-lg font-semibold">Course chat</h2>
            {hasAccess ? (
              <ChatBox courseId={course.id} currentUserId={session.sub} />
            ) : (
              <p className="text-sm text-slate-500">Enroll to join the conversation.</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
