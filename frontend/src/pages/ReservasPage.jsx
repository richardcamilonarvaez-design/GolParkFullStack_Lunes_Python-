import ListaReservas from "../components/ListaReservas";

export default function ReservasPage({ reservas = [] }) {
  return (
    <section>
      <h2 className="text-xl font-bold text-slate-900">Mis reservas</h2>
      <ListaReservas reservas={reservas} />
    </section>
  );
}
