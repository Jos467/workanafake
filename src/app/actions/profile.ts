"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateProfile(data: {
  userId: string;
  name: string;
  bio: string;
  location: string;
  role: string;
  title?: string;
  skills?: string;
  hourlyRate?: number;
  portfolio?: string;
}) {
  await prisma.user.update({
    where: { id: data.userId },
    data: {
      name: data.name,
      bio: data.bio,
      location: data.location,
    },
  });

  if (data.role === "FREELANCER") {
    await prisma.freelancerProfile.upsert({
      where: { userId: data.userId },
      update: {
        title: data.title,
        skills: data.skills ? data.skills.split(",").map((s) => s.trim()) : [],
        hourlyRate: data.hourlyRate,
        portfolio: data.portfolio,
      },
      create: {
        userId: data.userId,
        title: data.title,
        skills: data.skills ? data.skills.split(",").map((s) => s.trim()) : [],
        hourlyRate: data.hourlyRate,
        portfolio: data.portfolio,
      },
    });
  }

  revalidatePath("/dashboard");
  revalidatePath("/profile/edit");

  return { success: true };
}