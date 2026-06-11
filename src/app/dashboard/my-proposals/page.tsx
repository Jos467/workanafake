import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getMyProposals } from "@/app/actions/proposals";
import Navbar from "@/app/dashboard/Navbar";
import Link from "next/link";

export default async function MyProposalsPage() {
  const session = await auth();
  if (!session) redirect("/login");
  const proposals = await getMyProposals(session.user.id);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Mis propuestas</h2>
        {proposals.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
            <p className="text-4xl mb-4">📨</p>
            <p className="text-gray-500 mb-4">Aún no has enviado propuestas</p>
            <Link href="/projects" className="bg-green-600 text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-green-700">
              Ver proyectos
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {proposals.map((p) => (
              <div key={p.id} className="bg-white border border-gray-100 rounded-2xl p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                      {p.project.category.name}
                    </span>
                    <h3 className="font-semibold text-gray-900 mt-2">{p.project.title}</h3>
                    <p className="text-sm text-gray-400 mt-1 line-clamp-2">{p.coverLetter}</p>
                  </div>
                  <div className="text-right ml-4 shrink-0">
                    <p className="font-bold text-green-600">${p.bidAmount}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block ${
                      p.status === "PENDING" ? "bg-yellow-100 text-yellow-700" :
                      p.status === "ACCEPTED" ? "bg-green-100 text-green-700" :
                      "bg-red-100 text-red-700"}`}>
                      {p.status === "PENDING" ? "Pendiente" : p.status === "ACCEPTED" ? "Aceptada" : "Rechazada"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}