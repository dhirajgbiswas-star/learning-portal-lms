import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import LogoutButton from "@/components/LogoutButton";

const NAV: Record<string, { href: string; label: string }[]> = {
  STUDENT: [
    { href: "/dashboard", label: "Overview" },
    { href: "/dashboard/courses", label: "Courses" },
  ],
  PARENT: [
    { href: "/dashboard", label: "Overview" },
    { href: "/dashboard/courses", label: "Catalog" },
  ],
  ADMIN: [
    { href: "/dashboard", label: "Overview" },
    { href: "/dashboard/courses", label: "Courses" },
    { href: "/dashboard/users", label: "Users" },
  ],
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) redirect("/login");

  const nav = NAV[session.role] ?? [];

  return (
    <div className="min-h-screen md:flex">
      <aside className="border-b border-slate-200 bg-white md:min-h-screen md:w-64 md:border-b-0 md:border-r">
        <div className="flex items-center gap-2 px-5 py-5 text-lg font-bold text-brand-700">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white">
            L
          </span>
          Learning Portal
        </div>
        <nav className="space-y-1 px-3">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-6 border-t border-slate-200 px-3 py-4">
          <div className="mb-3 px-2">
            <p className="text-sm font-semibold text-slate-900">{session.name}</p>
            <p className="text-xs text-slate-500">{session.email}</p>
            <span className="badge mt-2 bg-brand-100 text-brand-700">
              {session.role}
            </span>
          </div>
          <LogoutButton />
        </div>
      </aside>

      <main className="flex-1 px-6 py-8">{children}</main>
    </div>
  );
}
