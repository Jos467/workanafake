"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
  role: "CLIENT" | "FREELANCER";
}) {
  const exists = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (exists) {
    return { error: "Este correo ya está registrado" };
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role: data.role,
    },
  });

  return { success: true };
}