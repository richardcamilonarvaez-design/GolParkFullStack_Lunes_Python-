import { formatearPrecio } from "../utils/formato";

export default function TarjetaTurno({ turno, onReservar }) {
  const disponible = Boolean(turno.disponible);

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">{turno.cancha}</h3>
      <p className="mt-1 text-sm text-slate-700">Hora: {turno.hora}</p>
      <p className="mt-1 text-sm text-slate-700">Precio: {formatearPrecio(turno.precio)}</p>
      <button
        type="button"
        disabled={!disponible}
        onClick={() => onReservar(turno.id)}
        className="mt-3 rounded bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {disponible ? "Reservar" : "Ocupado"}
      </button>
    </article>
  );
}
