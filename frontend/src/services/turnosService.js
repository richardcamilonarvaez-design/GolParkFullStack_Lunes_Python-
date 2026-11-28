import axios from "axios";

const API_URL = "http://localhost:8000";

export async function listarTurnos() {
  const respuesta = await axios.get(`${API_URL}/turnos`);
  return respuesta.data;
}

export async function obtenerTurno(id) {
  const respuesta = await axios.get(`${API_URL}/turnos/${id}`);
  return respuesta.data;
}
