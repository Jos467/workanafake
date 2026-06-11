"use server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createProposal(data: {
  projectId: string;
  freelancerId: string;
  coverLetter: string;
  bidAmount: number;
}) {
  const exists = await prisma.proposal.findFirst({
    where: { projectId: data.projectId, freelancerId: data.freelancerId },
  });
  if (exists) return { error: "Ya enviaste una propuesta a este proyecto" };
  await prisma.proposal.create({ data });
  revalidatePath(`/projects/${data.projectId}`);
  return { success: true };
}

export async function getMyProposals(freelancerId: string) {
  return prisma.proposal.findMany({
    where: { freelancerId },
    include: { project: { include: { category: true } } },
    orderBy: { createdAt: "desc" },
  });
}

export async function updateProposalStatus(proposalId: string, status: "ACCEPTED" | "REJECTED") {
  await prisma.proposal.update({ where: { id: proposalId }, data: { status } });
  revalidatePath("/dashboard");
}