import { getSession } from "@/lib/session";
import StudentOverview from "@/components/dashboards/StudentOverview";
import ParentOverview from "@/components/dashboards/ParentOverview";
import AdminOverview from "@/components/dashboards/AdminOverview";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) return null;

  if (session.role === "ADMIN") return <AdminOverview />;
  if (session.role === "PARENT") return <ParentOverview userId={session.sub} />;
  return <StudentOverview userId={session.sub} name={session.name} />;
}
