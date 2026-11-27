import { turnos } from "./datos.js";

const contenedorTurnos = document.querySelector("#lista-turnos");
const contadorElemento = document.querySelector("#contador");

let estadoTurnos = turnos.map((turno) => ({ ...turno }));
let totalReservas = 0;

function pintarTurnos() {
  contenedorTurnos.innerHTML = estadoTurnos
    .map((turno) => {
      const precioFormateado = `$${turno.precio.toLocaleString("es-CO")}`;
      const textoBoton = turno.disponible ? "Reservar" : "Ocupado";
      const atributoDisabled = turno.disponible ? "" : "disabled";

      return `
        <article class="tarjeta-turno">
          <h3>${turno.cancha}</h3>
          <p>Hora: ${turno.hora}</p>
          <p>Precio: ${precioFormateado}</p>
          <button class="btn-reservar" data-id="${turno.id}" ${atributoDisabled}>${textoBoton}</button>
        </article>
      `;
    })
    .join("");

  contadorElemento.textContent = String(totalReservas);
}

contenedorTurnos.addEventListener("click", (evento) => {
  const boton = evento.target.closest(".btn-reservar");
  if (!boton || boton.disabled) return;

  const idTurno = Number(boton.dataset.id);
  const turnoActual = estadoTurnos.find((item) => item.id === idTurno);
  if (!turnoActual || !turnoActual.disponible) return;

  estadoTurnos = estadoTurnos.map((item) =>
    item.id === idTurno ? { ...item, disponible: false } : item
  );
  totalReservas += 1;
  pintarTurnos();
});

pintarTurnos();
