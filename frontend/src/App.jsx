import { useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router";
import Encabezado from "./components/Encabezado";
import PiePagina from "./components/PiePagina";
import DetalleTurnoPage from "./pages/DetalleTurnoPage";
import InicioPage from "./pages/InicioPage";
import NoEncontradaPage from "./pages/NoEncontradaPage";
import ReservasPage from "./pages/ReservasPage";
import TurnosPage from "./pages/TurnosPage";
import { listarReservas } from "./services/reservasService";

export default function App() {
  const [reservas, setReservas] = useState([]);

  useEffect(() => {
    let activo = true;
    listarReservas()
      .then((data) => {
        if (activo && Array.isArray(data)) {
          setReservas(data);
        }
      })
      .catch(() => {});

    return () => {
      activo = false;
    };
  }, []);

  const agregarReserva = (nuevaReserva) => {
    setReservas((prev) => [...prev, nuevaReserva]);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Encabezado totalReservas={reservas.length} />
      <nav className="border-b border-slate-200 bg-white px-4 py-2 text-sm">
        <div className="mx-auto flex max-w-5xl gap-4">
          <Link to="/" className="font-medium text-emerald-700 hover:underline">
            Inicio
          </Link>
          <Link to="/turnos" className="font-medium text-emerald-700 hover:underline">
            Turnos
          </Link>
          <Link to="/reservas" className="font-medium text-emerald-700 hover:underline">
            Mis reservas
          </Link>
        </div>
      </nav>
      <main className="mx-auto max-w-5xl p-6">
        <Routes>
          <Route path="/" element={<InicioPage />} />
          <Route path="/turnos" element={<TurnosPage />} />
          <Route
            path="/turnos/:id"
            element={<DetalleTurnoPage onReservaCreada={agregarReserva} />}
          />
          <Route path="/reservas" element={<ReservasPage reservas={reservas} />} />
          <Route path="*" element={<NoEncontradaPage />} />
        </Routes>
      </main>
      <PiePagina />
    </div>
  );
}
