"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/app/dashboard/Navbar";
import { createProject } from "@/app/actions/projects";

interface Props {
  userId: string;
  categories: { id: string; name: string }[];
}

export default function NewProjectForm({ userId, categories }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const f = new FormData(e.currentTarget);
    await createProject({
      clientId: userId,
      title: f.get("title") as string,
      description: f.get("description") as string,
      budget: Number(f.get("budget")),
      categoryId: f.get("categoryId") as string,
      deadline: f.get("deadline") as string,
    });
    router.push("/projects");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Publicar proyecto</h2>
        <div className="bg-white border border-gray-100 rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
              <input name="title" required placeholder="Ej: Necesito desarrollador React"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
              <textarea name="description" required rows={4} placeholder="Describe detalladamente lo que necesitas..."
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Presupuesto (USD)</label>
                <input name="budget" type="number" required placeholder="500"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Fecha límite</label>
                <input name="deadline" type="date"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
              <select name="categoryId" required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
                <option value="">Selecciona una categoría</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <button type="submit" disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-50">
              {loading ? "Publicando..." : "Publicar proyecto"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}