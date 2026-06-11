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

export default function ClientDashboard({ user }: Props) {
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
            Gestiona tus proyectos y encuentra al freelancer ideal
          </p>
        </div>

        {/* Acciones rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Link
            href="/projects/new"
            className="bg-green-600 hover:bg-green-700 text-white rounded-2xl p-6 transition-colors group"
          >
            <div className="text-3xl mb-3">📋</div>
            <h3 className="font-semibold text-lg">Publicar proyecto</h3>
            <p className="text-green-100 text-sm mt-1">
              Describe lo que necesitas y recibe propuestas
            </p>
          </Link>

          <Link
            href="/projects"
            className="bg-white hover:bg-gray-50 border border-gray-100 rounded-2xl p-6 transition-colors"
          >
            <div className="text-3xl mb-3">🔍</div>
            <h3 className="font-semibold text-lg text-gray-800">Ver freelancers</h3>
            <p className="text-gray-400 text-sm mt-1">
              Explora perfiles de profesionales
            </p>
          </Link>

          <Link
            href="/dashboard/my-projects"
            className="bg-white hover:bg-gray-50 border border-gray-100 rounded-2xl p-6 transition-colors"
          >
            <div className="text-3xl mb-3">📁</div>
            <h3 className="font-semibold text-lg text-gray-800">Mis proyectos</h3>
            <p className="text-gray-400 text-sm mt-1">
              Revisa el estado de tus proyectos
            </p>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Proyectos activos", value: "0" },
            { label: "Propuestas recibidas", value: "0" },
            { label: "Proyectos completados", value: "0" },
            { label: "Freelancers contratados", value: "0" },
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

        {/* Proyectos recientes vacío */}
        <div className="bg-white border border-gray-100 rounded-2xl p-8 text-center">
          <div className="text-5xl mb-4">📭</div>
          <h3 className="font-semibold text-gray-800 mb-2">
            Aún no tienes proyectos
          </h3>
          <p className="text-gray-400 text-sm mb-6">
            Publica tu primer proyecto y empieza a recibir propuestas
          </p>
          <Link
            href="/projects/new"
            className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-xl transition-colors inline-block"
          >
            Publicar primer proyecto
          </Link>
        </div>

      </div>
    </div>
  );
}