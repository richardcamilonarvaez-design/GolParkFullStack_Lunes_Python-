import axios from "axios";

const API_URL = "http://localhost:8000";

export async function crearReserva(datos) {
  const respuesta = await axios.post(`${API_URL}/reservas`, datos);
  return respuesta.data;
}

export async function listarReservas() {
  const respuesta = await axios.get(`${API_URL}/reservas`);
  return respuesta.data;
}
