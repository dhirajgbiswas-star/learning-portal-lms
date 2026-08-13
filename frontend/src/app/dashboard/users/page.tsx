import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import UsersManager from "@/components/UsersManager";

export const dynamic = "force-dynamic";

export default async function UsersPage() {
  const session = await getSession();
  if (!session) return null;
  if (session.role !== "ADMIN") redirect("/dashboard");

  const [studentRecords, parents] = await Promise.all([
    prisma.user.findMany({
      where: { role: "STUDENT" },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        studentProfile: { select: { parentId: true } },
      },
    }),
    prisma.user.findMany({
      where: { role: "PARENT" },
      orderBy: { name: "asc" },
      select: { id: true, name: true, email: true, role: true },
    }),
  ]);

  const students = studentRecords.map((s) => ({
    id: s.id,
    name: s.name,
    email: s.email,
    role: s.role,
    parentId: s.studentProfile?.parentId ?? null,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">User management</h1>
        <p className="text-slate-500">Create users and link parents to students.</p>
      </div>
      <UsersManager students={students} parents={parents} />
    </div>
  );
}
