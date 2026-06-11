import { getProjectById } from "@/app/actions/projects";
import { auth } from "@/lib/auth";
import Navbar from "@/app/dashboard/Navbar";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await getProjectById(id);
  if (!project) notFound();
  const session = await auth();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-3 gap-6">

          {/* Main */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white border border-gray-100 rounded-2xl p-6">
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                {project.category.name}
              </span>
              <h1 className="text-2xl font-bold text-gray-900 mt-3">{project.title}</h1>
              <p className="text-gray-500 mt-4 leading-relaxed">{project.description}</p>
            </div>

            {/* Propuestas si es el dueño */}
            {session?.user.id === project.clientId && project.proposals.length > 0 && (
              <div className="bg-white border border-gray-100 rounded-2xl p-6">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Propuestas recibidas ({project.proposals.length})
                </h3>
                <div className="space-y-3">
                  {project.proposals.map((prop) => (
                    <div key={prop.id} className="border border-gray-100 rounded-xl p-4">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-gray-800">{prop.freelancer.name}</p>
                        <p className="font-bold text-green-600">${prop.bidAmount}</p>
                      </div>
                      <p className="text-sm text-gray-400 mt-1 line-clamp-2">{prop.coverLetter}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full mt-2 inline-block ${
                        prop.status === "PENDING" ? "bg-yellow-100 text-yellow-700" :
                        prop.status === "ACCEPTED" ? "bg-green-100 text-green-700" :
                        "bg-red-100 text-red-700"}`}>
                        {prop.status === "PENDING" ? "Pendiente" : prop.status === "ACCEPTED" ? "Aceptada" : "Rechazada"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="bg-white border border-gray-100 rounded-2xl p-6">
              <p className="text-3xl font-bold text-green-600">${project.budget}</p>
              <p className="text-gray-400 text-sm mt-1">Presupuesto</p>
              {project.deadline && (
                <p className="text-gray-400 text-sm mt-2">
                  Fecha límite: {new Date(project.deadline).toLocaleDateString("es")}
                </p>
              )}
              <p className="text-gray-400 text-sm mt-1">
                {project.proposals.length} propuestas recibidas
              </p>

              {session && session.user.role === "FREELANCER" && (
                <Link href={`/projects/${project.id}/propose`}
                  className="block mt-4 bg-green-600 hover:bg-green-700 text-white text-center font-semibold py-3 rounded-xl transition-colors">
                  Enviar propuesta
                </Link>
              )}
              {!session && (
                <Link href="/login"
                  className="block mt-4 bg-green-600 hover:bg-green-700 text-white text-center font-semibold py-3 rounded-xl transition-colors">
                  Ingresar para postular
                </Link>
              )}
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-6">
              <p className="text-sm font-medium text-gray-700 mb-2">Cliente</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center font-bold text-green-600">
                  {project.client.name?.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-gray-800">{project.client.name}</p>
                  <p className="text-xs text-gray-400">{project.client.location ?? "Sin ubicación"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}