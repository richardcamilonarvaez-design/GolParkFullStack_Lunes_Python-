import { NavLink, Outlet } from "react-router";
import Encabezado from "./Encabezado";
import PiePagina from "./PiePagina";

const enlace = ({ isActive }) =>
  isActive ? "font-semibold text-emerald-700 underline" : "font-medium text-slate-700 hover:text-emerald-700";

export default function Layout({ totalReservas = 0 }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Encabezado totalReservas={totalReservas} />
      <nav className="border-b border-slate-200 bg-white px-4 py-2 text-sm">
        <div className="mx-auto flex max-w-5xl gap-4">
          <NavLink to="/" end className={enlace}>Inicio</NavLink>
          <NavLink to="/turnos" className={enlace}>Turnos</NavLink>
          <NavLink to="/mis-reservas" className={enlace}>Mis reservas</NavLink>
          <NavLink to="/login" className={enlace}>Ingresar</NavLink>
        </div>
      </nav>
      <main className="mx-auto max-w-5xl p-6">
        <Outlet />
      </main>
      <PiePagina />
    </div>
  );
}
