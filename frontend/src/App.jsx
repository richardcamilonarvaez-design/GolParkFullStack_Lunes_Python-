import Encabezado from "./components/Encabezado";
import ListaTurnos from "./components/ListaTurnos";
import PiePagina from "./components/PiePagina";
import { turnos } from "./data/turnos";

export default function App() {
  const handleReservar = (turnoId) => {
    console.log("Turno seleccionado:", turnoId);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Encabezado />
      <main className="mx-auto max-w-5xl p-6">
        <ListaTurnos turnos={turnos} onReservar={handleReservar} />
      </main>
      <PiePagina />
    </div>
  );
}
