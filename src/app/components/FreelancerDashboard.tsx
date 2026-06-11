//src\app\components\FreelancerDashboard.tsx
"use client";

import Link from "next/link";
import Navbar from "@/app/dashboard/Navbar";

interface Props {
  user: {
    name?: string | null;
    email?: string | null;
    role?: string;
  };
}

export default function FreelancerDashboard({ user }: Props) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* Bienvenida */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Bienvenido, {user.name} 👋
          </h2>
          <p className="text-gray-500 mt-1">
            Encuentra proyectos y haz crecer tu carrera freelance
          </p>
        </div>

        {/* Acciones rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Link
            href="/projects"
            className="bg-green-600 hover:bg-green-700 text-white rounded-2xl p-6 transition-colors"
          >
            <div className="text-3xl mb-3">🔍</div>
            <h3 className="font-semibold text-lg">Buscar proyectos</h3>
            <p className="text-green-100 text-sm mt-1">
              Explora proyectos disponibles y envía propuestas
            </p>
          </Link>

          <Link
            href="/dashboard/my-proposals"
            className="bg-white hover:bg-gray-50 border border-gray-100 rounded-2xl p-6 transition-colors"
          >
            <div className="text-3xl mb-3">📨</div>
            <h3 className="font-semibold text-lg text-gray-800">Mis propuestas</h3>
            <p className="text-gray-400 text-sm mt-1">
              Revisa el estado de tus propuestas enviadas
            </p>
          </Link>

          <Link
            href="/profile/edit"
            className="bg-white hover:bg-gray-50 border border-gray-100 rounded-2xl p-6 transition-colors"
          >
            <div className="text-3xl mb-3">👤</div>
            <h3 className="font-semibold text-lg text-gray-800">Mi perfil</h3>
            <p className="text-gray-400 text-sm mt-1">
              Completa tu perfil para atraer más clientes
            </p>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Propuestas enviadas", value: "0" },
            { label: "Propuestas aceptadas", value: "0" },
            { label: "Proyectos completados", value: "0" },
            { label: "Calificación promedio", value: "—" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-gray-100 rounded-xl p-4 text-center"
            >
              <p className="text-3xl font-bold text-green-600">{stat.value}</p>
              <p className="text-gray-500 text-xs mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Proyectos sugeridos vacío */}
        <div className="bg-white border border-gray-100 rounded-2xl p-8 text-center">
          <div className="text-5xl mb-4">🎯</div>
          <h3 className="font-semibold text-gray-800 mb-2">
            Empieza a enviar propuestas
          </h3>
          <p className="text-gray-400 text-sm mb-6">
            Explora los proyectos disponibles y postula a los que más te interesen
          </p>
          <Link
            href="/projects"
            className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-xl transition-colors inline-block"
          >
            Ver proyectos disponibles
          </Link>
        </div>

      </div>
    </div>
  );
}