export default function Encabezado({ totalReservas = 0 }) {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white p-4">
      <h1 className="text-2xl font-bold text-emerald-700">GolPark</h1>
      <p className="text-sm font-semibold text-slate-700">
        Reservas realizadas: <span>{totalReservas}</span>
      </p>
    </header>
  );
}
