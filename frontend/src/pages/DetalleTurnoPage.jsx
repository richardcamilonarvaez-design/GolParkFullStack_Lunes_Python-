import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import FormularioReserva from "../components/FormularioReserva";
import { crearReserva } from "../services/reservasService";
import { obtenerTurno } from "../services/turnosService";

export default function DetalleTurnoPage({ onReservaCreada }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [turno, setTurno] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [noExiste, setNoExiste] = useState(false);
  const [errorServidor, setErrorServidor] = useState("");

  useEffect(() => {
    let activo = true;
    setCargando(true);
    setNoExiste(false);
    setErrorServidor("");

    obtenerTurno(id)
      .then((data) => {
        if (!activo) return;
        if (!data || data.detail) {
          setNoExiste(true);
          setTurno(null);
        } else {
          setTurno(data);
        }
        setCargando(false);
      })
      .catch((err) => {
        if (!activo) return;
        if (err?.response?.status === 404) {
          setNoExiste(true);
        } else {
          setErrorServidor("No pudimos conectar con el servidor. Intenta más tarde.");
        }
        setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, [id]);

  const manejarReserva = async ({ equipo, celular }) => {
    setErrorServidor("");
    if (!turno) return false;

    try {
      const creada = await crearReserva({
        turno_id: turno.id,
        equipo,
        celular,
      });

      const reservaNormalizada = {
        id: creada?.id ?? `${turno.id}-${Date.now()}`,
        turno_id: turno.id,
        cancha: creada?.cancha ?? turno.cancha,
        hora: creada?.hora ?? turno.hora,
        equipo: creada?.equipo ?? equipo,
        celular: creada?.celular ?? celular,
      };

      if (onReservaCreada) {
        onReservaCreada(reservaNormalizada);
      }

      navigate("/reservas");
      return true;
    } catch (err) {
      const mensajeApi =
        err?.response?.data?.detail ||
        err?.response?.data?.mensaje ||
        err?.response?.data?.error;

      if (err?.response?.status === 409) {
        setErrorServidor(mensajeApi || "Ese turno ya está ocupado.");
      } else {
        setErrorServidor(mensajeApi || "No se pudo realizar la reserva.");
      }
      return false;
    }
  };

  if (cargando) {
    return <p className="text-sm text-slate-600">Cargando turno...</p>;
  }

  if (noExiste || !turno) {
    return <p className="text-sm font-medium text-red-600">Ese turno no existe.</p>;
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-slate-900">{turno.cancha}</h2>
      <p className="mt-2 text-sm text-slate-700">Hora: {turno.hora}</p>
      <p className="mt-1 text-sm text-slate-700">
        Precio: ${Number(turno.precio).toLocaleString("es-CO")}
      </p>

      <FormularioReserva
        onReservar={manejarReserva}
        deshabilitado={!turno.disponible}
      />

      {errorServidor && (
        <p className="mt-3 text-sm font-medium text-red-600">{errorServidor}</p>
      )}
    </section>
  );
}
