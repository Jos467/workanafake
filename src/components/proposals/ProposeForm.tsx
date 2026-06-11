"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/app/dashboard/Navbar";
import { createProposal } from "@/app/actions/proposals";

export default function ProposeForm({ project, freelancerId }: {
  project: { id: string; title: string; budget: number };
  freelancerId: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const f = new FormData(e.currentTarget);
    const result = await createProposal({
      projectId: project.id,
      freelancerId,
      coverLetter: f.get("coverLetter") as string,
      bidAmount: Number(f.get("bidAmount")),
    });
    if (result.error) { setError(result.error); setLoading(false); return; }
    router.push("/dashboard/my-proposals");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Enviar propuesta</h2>
        <p className="text-gray-500 mb-8">Proyecto: <span className="font-medium text-gray-700">{project.title}</span></p>
        <div className="bg-white border border-gray-100 rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tu oferta (USD)</label>
              <input name="bidAmount" type="number" required placeholder={String(project.budget)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Carta de presentación</label>
              <textarea name="coverLetter" required rows={5}
                placeholder="Explica por qué eres el mejor candidato para este proyecto..."
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none" />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button type="submit" disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-50">
              {loading ? "Enviando..." : "Enviar propuesta"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}