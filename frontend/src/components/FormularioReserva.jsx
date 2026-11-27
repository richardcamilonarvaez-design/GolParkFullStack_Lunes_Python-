import { useState } from "react";
import { validarReserva } from "../utils/validaciones";

export default function FormularioReserva({
  onReservar,
  onConfirmarReserva,
  deshabilitado = false,
}) {
  const [equipo, setEquipo] = useState("");
  const [celular, setCelular] = useState("");
  const [errores, setErrores] = useState({});
  const [confirmado, setConfirmado] = useState(false);

  const manejarEnvio = async (e) => {
    e.preventDefault();
    if (deshabilitado) return;

    const erroresValidacion = validarReserva({ equipo, celular });
    setErrores(erroresValidacion);

    if (Object.keys(erroresValidacion).length > 0) {
      setConfirmado(false);
      return;
    }

    const datosReserva = {
      equipo: equipo.trim(),
      celular: celular.trim(),
    };

    const callback = onReservar || onConfirmarReserva;
    const respuesta = callback ? await callback(datosReserva) : true;

    if (respuesta === false) {
      setConfirmado(false);
      return;
    }

    setEquipo("");
    setCelular("");
    setErrores({});
    setConfirmado(true);
  };

  return (
    <form
      onSubmit={manejarEnvio}
      noValidate
      className="mt-6 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
    >
      <h2 className="text-lg font-semibold text-slate-900">Reservar turno</h2>

      <div className="mt-3">
        <label htmlFor="equipo" className="block text-sm font-medium text-slate-700">
          Nombre del equipo
        </label>
        <input
          id="equipo"
          name="equipo"
          type="text"
          value={equipo}
          onChange={(e) => setEquipo(e.target.value)}
          className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
        />
        {errores.equipo && (
          <p className="mt-1 text-sm text-red-600">{errores.equipo}</p>
        )}
      </div>

      <div className="mt-3">
        <label htmlFor="celular" className="block text-sm font-medium text-slate-700">
          Celular
        </label>
        <input
          id="celular"
          name="celular"
          type="tel"
          value={celular}
          onChange={(e) => setCelular(e.target.value)}
          className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
        />
        {errores.celular && (
          <p className="mt-1 text-sm text-red-600">{errores.celular}</p>
        )}
      </div>

      <div className="mt-4">
        <button
          type="submit"
          disabled={Boolean(deshabilitado)}
          className="rounded bg-emerald-600 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {deshabilitado ? "Ocupado" : "Reservar"}
        </button>
      </div>

      {confirmado && (
        <p className="mt-3 text-sm font-medium text-emerald-700">¡Turno reservado!</p>
      )}
    </form>
  );
}
