"use server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createProject(data: {
  clientId: string;
  title: string;
  description: string;
  budget: number;
  categoryId: string;
  deadline?: string;
}) {
  await prisma.project.create({ data: {
    clientId: data.clientId,
    title: data.title,
    description: data.description,
    budget: data.budget,
    categoryId: data.categoryId,
    deadline: data.deadline ? new Date(data.deadline) : null,
  }});
  revalidatePath("/projects");
  return { success: true };
}

export async function getProjects() {
  return prisma.project.findMany({
    where: { status: "OPEN" },
    include: { client: true, category: true, _count: { select: { proposals: true } } },
    orderBy: { createdAt: "desc" },
  });
}

export async function getProjectById(id: string) {
  return prisma.project.findUnique({
    where: { id },
    include: { client: true, category: true, proposals: { include: { freelancer: true } } },
  });
}