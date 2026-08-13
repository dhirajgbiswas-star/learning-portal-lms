import Link from "next/link";
import { getSession } from "@/lib/session";

const features = [
  {
    title: "For Students",
    points: ["Browse & enroll in courses", "Watch video lectures", "Submit assignments & track progress"],
  },
  {
    title: "For Parents",
    points: ["Monitor your child's progress", "View grades & attendance", "Get notified automatically"],
  },
  {
    title: "For Admins",
    points: ["Manage users & roles", "Create courses & content", "Grade work & message learners"],
  },
];

export default async function HomePage() {
  const session = await getSession();

  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2 text-lg font-bold text-brand-700">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white">
            L
          </span>
          Learning Portal
        </div>
        <nav className="flex items-center gap-3">
          {session ? (
            <Link href="/dashboard" className="btn-primary">
              Go to dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className="btn-ghost">
                Log in
              </Link>
              <Link href="/register" className="btn-primary">
                Get started
              </Link>
            </>
          )}
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-10 pt-12 text-center">
        <span className="badge bg-brand-100 text-brand-700">
          Modern LMS · Students · Parents · Admins
        </span>
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Learn, teach, and stay in the loop — all in one portal.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          Courses, video lectures, assignments, grading, parent dashboards,
          live chat, and payments. Everything your learning community needs.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link href={session ? "/dashboard" : "/register"} className="btn-primary px-6 py-3 text-base">
            {session ? "Open dashboard" : "Create your account"}
          </Link>
          <Link href="/login" className="btn-ghost px-6 py-3 text-base">
            I already have an account
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-6 pb-20 md:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="card">
            <h3 className="text-lg font-semibold text-slate-900">{f.title}</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {f.points.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
        Built with Next.js · Prisma · PostgreSQL · Tailwind CSS
      </footer>
    </main>
  );
}
