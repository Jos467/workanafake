import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getProjectById } from "@/app/actions/projects";
import ProposeForm from "@/components/proposals/ProposeForm";

export default async function ProposePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  if (!session || session.user.role !== "FREELANCER") redirect("/dashboard");
  const project = await getProjectById(id);
  if (!project) redirect("/projects");
  return <ProposeForm project={project} freelancerId={session.user.id} />;
}