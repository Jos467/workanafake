import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import EditProfileForm from "../../components/profile/EditProfileForm";

export default async function EditProfilePage() {
  const session = await auth();
  if (!session) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: { freelancerProfile: true },
  });

  if (!user) redirect("/login");

  return <EditProfileForm user={user} />;
}