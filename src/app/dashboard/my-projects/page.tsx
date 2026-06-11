import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Navbar from "@/app/dashboard/Navbar";
import Link from "next/link";

export default async function MyProjectsPage() {
  const session = await auth();
  if (!session) redirect("/login");

  const projects = await prisma.project.findMany({
    where: { clientId: session.user.id },
    include: { category: true, _count: { select: { proposals: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Mis proyectos</h2>
          <Link href="/projects/new" className="bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-green-700">
            + Nuevo proyecto
          </Link>
        </div>
        {projects.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
            <p className="text-4xl mb-4">📭</p>
            <p className="text-gray-500 mb-4">No tienes proyectos publicados</p>
            <Link href="/projects/new" className="bg-green-600 text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-green-700">
              Publicar proyecto
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {projects.map((p) => (
              <Link key={p.id} href={`/projects/${p.id}`}
                className="block bg-white border border-gray-100 rounded-2xl p-6 hover:border-green-200 transition-all">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">{p.category.name}</span>
                    <h3 className="font-semibold text-gray-900 mt-2">{p.title}</h3>
                  </div>
                  <div className="text-right ml-4 shrink-0">
                    <p className="font-bold text-green-600">${p.budget}</p>
                    <p className="text-xs text-gray-400 mt-1">{p._count.proposals} propuestas</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block ${
                      p.status === "OPEN" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {p.status === "OPEN" ? "Abierto" : p.status}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}