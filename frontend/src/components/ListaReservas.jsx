export default function ListaReservas({ reservas = [] }) {
  if (!reservas || reservas.length === 0) {
    return (
      <section className="mt-6 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Reservas</h2>
        <p className="mt-2 text-sm text-slate-600">Aún no tienes reservas.</p>
      </section>
    );
  }

  return (
    <section className="mt-6 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Reservas</h2>
      <ul className="mt-2 space-y-1 text-sm text-slate-700">
        {reservas.map((reserva, indice) => (
          <li key={reserva.id ?? indice}>
            {reserva.cancha} · {reserva.hora} · {reserva.equipo}
          </li>
        ))}
      </ul>
    </section>
  );
}
