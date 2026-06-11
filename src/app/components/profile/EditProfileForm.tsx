"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/app/dashboard/Navbar";
import { updateProfile } from "@/app/actions/profile";

interface Props {
  user: {
    id: string;
    name: string | null;
    email: string | null;
    bio: string | null;
    location: string | null;
    role: string;
    freelancerProfile?: {
      title: string | null;
      skills: string[];
      hourlyRate: number | null;
      portfolio: string | null;
    } | null;
  };
}

export default function EditProfileForm({ user }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    await updateProfile({
      userId: user.id,
      name: formData.get("name") as string,
      bio: formData.get("bio") as string,
      location: formData.get("location") as string,
      role: user.role,
      title: formData.get("title") as string,
      skills: formData.get("skills") as string,
      hourlyRate: formData.get("hourlyRate")
        ? Number(formData.get("hourlyRate"))
        : undefined,
      portfolio: formData.get("portfolio") as string,
    });

    setSuccess(true);
    setLoading(false);
    setTimeout(() => router.push("/dashboard"), 1500);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-2xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Editar perfil</h2>
          <p className="text-gray-500 mt-1">
            Completa tu información para destacar en la plataforma
          </p>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Avatar placeholder */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-2xl font-bold text-green-600">
                {user.name?.charAt(0).toUpperCase() ?? "U"}
              </div>
              <div>
                <p className="font-medium text-gray-800">{user.name}</p>
                <p className="text-sm text-gray-400">{user.email}</p>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full mt-1 inline-block">
                  {user.role === "CLIENT" ? "Cliente" : "Freelancer"}
                </span>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Datos básicos */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre completo
              </label>
              <input
                name="name"
                type="text"
                defaultValue={user.name ?? ""}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ubicación
              </label>
              <input
                name="location"
                type="text"
                defaultValue={user.location ?? ""}
                placeholder="Ej: Ciudad de México, México"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Biografía
              </label>
              <textarea
                name="bio"
                rows={3}
                defaultValue={user.bio ?? ""}
                placeholder="Cuéntanos sobre ti..."
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
              />
            </div>

            {/* Campos solo para Freelancer */}
            {user.role === "FREELANCER" && (
              <>
                <hr className="border-gray-100" />
                <p className="text-sm font-semibold text-gray-700">
                  Perfil profesional
                </p>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Título profesional
                  </label>
                  <input
                    name="title"
                    type="text"
                    defaultValue={user.freelancerProfile?.title ?? ""}
                    placeholder="Ej: Desarrollador Full Stack"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Habilidades
                  </label>
                  <input
                    name="skills"
                    type="text"
                    defaultValue={user.freelancerProfile?.skills.join(", ") ?? ""}
                    placeholder="Ej: React, Node.js, TypeScript"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    Separa las habilidades con comas
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tarifa por hora (USD)
                  </label>
                  <input
                    name="hourlyRate"
                    type="number"
                    defaultValue={user.freelancerProfile?.hourlyRate ?? ""}
                    placeholder="Ej: 25"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Portfolio (URL)
                  </label>
                  <input
                    name="portfolio"
                    type="url"
                    defaultValue={user.freelancerProfile?.portfolio ?? ""}
                    placeholder="https://tu-portfolio.com"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </>
            )}

            {success && (
              <p className="text-green-600 text-sm text-center font-medium">
                ✅ Perfil actualizado correctamente
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-50"
            >
              {loading ? "Guardando..." : "Guardar cambios"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}