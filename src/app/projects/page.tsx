import { getProjects } from "@/app/actions/projects";
import Navbar from "@/app/dashboard/Navbar";
import Link from "next/link";

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Proyectos disponibles</h2>
          <Link href="/projects/new" className="bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-green-700">
            + Publicar proyecto
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
            <p className="text-4xl mb-4">📭</p>
            <p className="text-gray-500">No hay proyectos disponibles aún</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {projects.map((p) => (
              <Link key={p.id} href={`/projects/${p.id}`}
                className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-green-200 hover:shadow-sm transition-all">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                      {p.category.name}
                    </span>
                    <h3 className="font-semibold text-gray-900 mt-2 text-lg">{p.title}</h3>
                    <p className="text-gray-400 text-sm mt-1 line-clamp-2">{p.description}</p>
                  </div>
                  <div className="text-right ml-4 shrink-0">
                    <p className="text-xl font-bold text-green-600">${p.budget}</p>
                    <p className="text-xs text-gray-400 mt-1">{p._count.proposals} propuestas</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-4">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-xs font-bold text-green-600">
                    {p.client.name?.charAt(0)}
                  </div>
                  <span className="text-xs text-gray-400">{p.client.name}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}