export function mensajeDeError(error) {
  if (!error || !error.response) {
    return "No pudimos conectar con el servidor. Intenta más tarde.";
  }
  const status = error.response.status;
  if (status === 404) return "Ese turno no existe.";
  if (status === 409) return error.response.data?.detail || "Ese turno ya está ocupado.";
  return "Ocurrió un error inesperado. Intenta de nuevo.";
}
