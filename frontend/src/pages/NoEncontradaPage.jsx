export default function NoEncontradaPage() {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">Página no encontrada</h2>
      <p className="mt-2 text-sm text-slate-600">
        La ruta solicitada no existe en GolPark.
      </p>
    </section>
  );
}
