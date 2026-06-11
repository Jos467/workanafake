import { prisma } from "@/lib/prisma";
import Navbar from "@/app/dashboard/Navbar";
import { notFound } from "next/navigation";

export default async function PublicProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await prisma.user.findUnique({
    where: { id },
    include: { freelancerProfile: true, _count: { select: { projects: true, proposals: true } } },
  });
  if (!user) notFound();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-10">
        <div className="bg-white border border-gray-100 rounded-2xl p-8">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-3xl font-bold text-green-600">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
              {user.freelancerProfile?.title && (
                <p className="text-gray-500 mt-1">{user.freelancerProfile.title}</p>
              )}
              <div className="flex items-center gap-3 mt-2">
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                  {user.role === "CLIENT" ? "Cliente" : "Freelancer"}
                </span>
                {user.location && (
                  <span className="text-xs text-gray-400">📍 {user.location}</span>
                )}
              </div>
            </div>
          </div>

          {user.bio && (
            <div className="mt-6">
              <h3 className="font-semibold text-gray-700 mb-2">Sobre mí</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{user.bio}</p>
            </div>
          )}

          {user.freelancerProfile && (
            <>
              {user.freelancerProfile.skills.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-semibold text-gray-700 mb-3">Habilidades</h3>
                  <div className="flex flex-wrap gap-2">
                    {user.freelancerProfile.skills.map((skill) => (
                      <span key={skill} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {user.freelancerProfile.hourlyRate && (
                <div className="mt-6 p-4 bg-green-50 rounded-xl">
                  <p className="text-green-700 font-semibold">
                    ${user.freelancerProfile.hourlyRate} USD / hora
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}