import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import ListaTurnos from "../components/ListaTurnos";
import { listarTurnos } from "../services/turnosService";

export default function TurnosPage() {
  const [turnos, setTurnos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let activo = true;
    setCargando(true);
    setError("");

    listarTurnos()
      .then((data) => {
        if (!activo) return;
        setTurnos(Array.isArray(data) ? data : []);
        setCargando(false);
      })
      .catch(() => {
        if (!activo) return;
        setError("No pudimos conectar con el servidor. Intenta más tarde.");
        setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, []);

  const irAlDetalle = (turnoId) => {
    navigate(`/turnos/${turnoId}`);
  };

  return (
    <section>
      <h2 className="mb-4 text-xl font-bold text-slate-900">Turnos de hoy</h2>
      {cargando && <p className="text-sm text-slate-600">Cargando turnos...</p>}
      {!cargando && error && (
        <p className="text-sm font-medium text-red-600">{error}</p>
      )}
      {!cargando && !error && (
        <ListaTurnos turnos={turnos} onReservar={irAlDetalle} />
      )}
    </section>
  );
}
