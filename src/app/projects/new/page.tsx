import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import NewProjectForm from "@/components/projects/NewProjectForm";

export default async function NewProjectPage() {
  const session = await auth();
  if (!session || session.user.role !== "CLIENT") redirect("/dashboard");
  const categories = await prisma.category.findMany();
  return <NewProjectForm userId={session.user.id} categories={categories} />;
}