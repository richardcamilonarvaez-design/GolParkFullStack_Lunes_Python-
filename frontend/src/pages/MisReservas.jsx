import { useEffect, useState } from "react";
import ListaReservas from "../components/ListaReservas";
import { listarReservas } from "../services/reservasService";
import { mensajeDeError } from "../utils/errores";

export default function MisReservas({ reservas: reservasExternas }) {
  const [reservas, setReservas] = useState(reservasExternas || []);
  const [error, setError] = useState("");

  useEffect(() => {
    if (Array.isArray(reservasExternas)) setReservas(reservasExternas);
  }, [reservasExternas]);

  useEffect(() => {
    let activo = true;
    listarReservas()
      .then((data) => {
        if (activo && Array.isArray(data)) {
          setReservas((prev) => (data.length > 0 ? data : prev));
        }
      })
      .catch((err) => {
        if (activo) setError(mensajeDeError(err));
      });
    return () => { activo = false; };
  }, []);

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-bold text-slate-900">Mis reservas</h2>
      {error && <p className="mb-3 text-sm font-medium text-red-600">{error}</p>}
      <ListaReservas reservas={reservas} />
    </section>
  );
}
