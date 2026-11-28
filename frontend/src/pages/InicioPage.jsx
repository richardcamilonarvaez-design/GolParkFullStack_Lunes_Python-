import { Link } from "react-router";

export default function InicioPage() {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-900">
        Reserva tu cancha en segundos
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        Consulta los turnos disponibles de fútbol 5 y reserva el horario de tu equipo.
      </p>
      <div className="mt-4">
        <Link
          to="/turnos"
          className="inline-block rounded bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
        >
          Ver turnos
        </Link>
      </div>
    </section>
  );
}
