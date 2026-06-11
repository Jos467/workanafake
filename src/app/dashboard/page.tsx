import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import ClientDashboard from "@/app/components/dashboard/ClientDashboard";
import FreelancerDashboard from "@/app/components/FreelancerDashboard";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) redirect("/login");

  return (
    <div>
      {session.user.role === "CLIENT" ? (
        <ClientDashboard user={session.user} />
      ) : (
        <FreelancerDashboard user={session.user} />
      )}
    </div>
  );
}