import { useState } from "react";
import Encabezado from "./components/Encabezado";
import FormularioReserva from "./components/FormularioReserva";
import ListaReservas from "./components/ListaReservas";
import ListaTurnos from "./components/ListaTurnos";
import PiePagina from "./components/PiePagina";
import { turnos as turnosIniciales } from "./data/turnos";

export default function App() {
  const [turnos, setTurnos] = useState(turnosIniciales);
  const [reservas, setReservas] = useState([]);
  const [totalReservas, setTotalReservas] = useState(0);
  const [turnoSeleccionadoId, setTurnoSeleccionadoId] = useState(null);

  const handleSeleccionarTurno = (turnoId) => {
    const objetivo = turnos.find((turno) => turno.id === turnoId);
    if (!objetivo || !objetivo.disponible) return;
    setTurnoSeleccionadoId(turnoId);
  };

  const handleReservar = ({ equipo, celular }) => {
    const objetivo =
      turnos.find((turno) => turno.id === turnoSeleccionadoId && turno.disponible) ||
      turnos.find((turno) => turno.disponible);

    if (!objetivo) return false;

    setTurnos((prevTurnos) =>
      prevTurnos.map((turno) =>
        turno.id === objetivo.id ? { ...turno, disponible: false } : turno
      )
    );
    setReservas((prevReservas) => [
      ...prevReservas,
      {
        id: `${objetivo.id}-${prevReservas.length + 1}`,
        turnoId: objetivo.id,
        cancha: objetivo.cancha,
        hora: objetivo.hora,
        equipo,
        celular,
      },
    ]);
    setTotalReservas((prevTotal) => prevTotal + 1);
    setTurnoSeleccionadoId(null);
    return true;
  };

  const hayDisponibles = turnos.some((turno) => turno.disponible);

  return (
    <div className="min-h-screen bg-slate-50">
      <Encabezado totalReservas={totalReservas} />
      <main className="mx-auto max-w-5xl p-6">
        <ListaTurnos turnos={turnos} onReservar={handleSeleccionarTurno} />
        <FormularioReserva
          onReservar={handleReservar}
          deshabilitado={!hayDisponibles}
        />
        <ListaReservas reservas={reservas} />
      </main>
      <PiePagina />
    </div>
  );
}
