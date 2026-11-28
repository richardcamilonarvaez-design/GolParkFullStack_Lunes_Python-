import { useEffect, useState } from "react";
import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import DetalleTurno from "./pages/DetalleTurno";
import Inicio from "./pages/Inicio";
import Login from "./pages/Login";
import MisReservas from "./pages/MisReservas";
import NoEncontrada from "./pages/NoEncontrada";
import Turnos from "./pages/Turnos";
import { listarReservas } from "./services/reservasService";

export default function App() {
  const [reservas, setReservas] = useState([]);

  useEffect(() => {
    let activo = true;
    listarReservas()
      .then((data) => {
        if (activo && Array.isArray(data)) setReservas(data);
      })
      .catch(() => {});
    return () => { activo = false; };
  }, []);

  return (
    <Routes>
      <Route element={<Layout totalReservas={reservas.length} />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/turnos" element={<Turnos />} />
        <Route path="/turnos/:id" element={<DetalleTurno onReservaCreada={(r) => setReservas((prev) => [...prev, r])} />} />
        <Route path="/mis-reservas" element={<MisReservas reservas={reservas} />} />
        <Route path="/reservas" element={<MisReservas reservas={reservas} />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  );
}
