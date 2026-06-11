import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Navbar */}
      <nav className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-green-600">Workana</h1>
          <div className="flex items-center gap-4">
            <Link href="/projects" className="text-sm text-gray-600 hover:text-gray-900">
              Ver proyectos
            </Link>
            <Link href="/login" className="text-sm text-gray-600 hover:text-gray-900">
              Ingresar
            </Link>
            <Link
              href="/register"
              className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Registrarse gratis
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-green-50 to-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
            Conectamos empresas con los mejores{" "}
            <span className="text-green-600">freelancers</span>
          </h2>
          <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
            Publica tu proyecto, recibe propuestas y contrata al profesional ideal.
            Todo en un solo lugar.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/register"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors"
            >
              Publicar un proyecto
            </Link>
            <Link
              href="/projects"
              className="border-2 border-green-600 text-green-600 hover:bg-green-50 font-semibold px-8 py-4 rounded-xl text-lg transition-colors"
            >
              Buscar proyectos
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-6 border-b border-gray-100">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8 text-center">
          {[
            { number: "2M+", label: "Freelancers registrados" },
            { number: "500K+", label: "Proyectos completados" },
            { number: "150+", label: "Países activos" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-4xl font-bold text-green-600">{stat.number}</p>
              <p className="text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categorías */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Encuentra expertos en cualquier área
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: "💻", name: "Desarrollo Web", count: "12,400 freelancers" },
              { icon: "🎨", name: "Diseño Gráfico", count: "8,200 freelancers" },
              { icon: "📱", name: "Apps Móviles", count: "5,600 freelancers" },
              { icon: "✍️", name: "Redacción", count: "9,100 freelancers" },
              { icon: "📊", name: "Marketing Digital", count: "7,300 freelancers" },
              { icon: "🎬", name: "Video y Animación", count: "4,800 freelancers" },
              { icon: "🔧", name: "Soporte IT", count: "3,900 freelancers" },
              { icon: "📐", name: "Arquitectura", count: "2,100 freelancers" },
            ].map((cat) => (
              <Link
                key={cat.name}
                href="/projects"
                className="bg-gray-50 hover:bg-green-50 border border-gray-100 hover:border-green-200 rounded-xl p-4 transition-all group"
              >
                <span className="text-2xl">{cat.icon}</span>
                <p className="font-medium text-gray-800 mt-2 group-hover:text-green-700">
                  {cat.name}
                </p>
                <p className="text-xs text-gray-400 mt-1">{cat.count}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-12 text-center">
            ¿Cómo funciona?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Publica tu proyecto",
                desc: "Describe lo que necesitas y define tu presupuesto en minutos.",
              },
              {
                step: "2",
                title: "Recibe propuestas",
                desc: "Freelancers calificados te enviarán sus propuestas y cotizaciones.",
              },
              {
                step: "3",
                title: "Contrata y trabaja",
                desc: "Elige al mejor candidato y gestiona el proyecto desde la plataforma.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <p className="text-green-600 font-bold text-lg">Workana</p>
          <p className="text-gray-400 text-sm">© 2024 Workana Clone — Proyecto académico</p>
        </div>
      </footer>

    </div>
  );
}