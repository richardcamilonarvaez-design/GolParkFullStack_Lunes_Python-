const BASE_URL = import.meta.env.VITE_API_URL || "/api";

export async function obtenerTurnos() {
  const res = await fetch(`${BASE_URL}/turnos`);
  if (!res.ok) {
    throw new Error("No se pudieron cargar los turnos.");
  }
  return res.json();
}

export async function obtenerReservas() {
  const res = await fetch(`${BASE_URL}/reservas`);
  if (!res.ok) {
    throw new Error("No se pudieron cargar las reservas.");
  }
  return res.json();
}

export async function crearReserva(payload) {
  const res = await fetch(`${BASE_URL}/reservas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const mensaje =
      data?.detail ||
      data?.mensaje ||
      data?.error ||
      (res.status === 409
        ? "Ese turno ya está ocupado."
        : "No se pudo realizar la reserva.");
    const error = new Error(mensaje);
    error.status = res.status;
    throw error;
  }
  return data;
}
