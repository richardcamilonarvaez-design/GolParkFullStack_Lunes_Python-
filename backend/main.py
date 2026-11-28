from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator

from datos import reservas, turnos

app = FastAPI(title="GolPark API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ReservaCreate(BaseModel):
    turno_id: int
    equipo: str = Field(..., min_length=3)
    celular: str = Field(..., pattern=r"^3\d{9}$")

    @field_validator("equipo")
    @classmethod
    def validar_equipo_sin_espacios(cls, valor: str) -> str:
        limpio = valor.strip()
        if len(limpio) < 3:
            raise ValueError("El nombre del equipo debe tener al menos 3 letras.")
        return limpio


def _buscar_turno(turno_id: int):
    for turno in turnos:
        if turno["id"] == turno_id:
            return turno
    return None


@app.get("/turnos")
def listar_turnos():
    return turnos


@app.get("/turnos/{turno_id}")
def obtener_turno(turno_id: int):
    turno = _buscar_turno(turno_id)
    if not turno:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Ese turno no existe.",
        )
    return turno


@app.get("/reservas")
def listar_reservas():
    return reservas


@app.post("/reservas", status_code=status.HTTP_201_CREATED)
def crear_reserva(datos: ReservaCreate):
    turno = _buscar_turno(datos.turno_id)
    if not turno:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Ese turno no existe.",
        )

    if not turno["disponible"]:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Ese turno ya está ocupado.",
        )

    turno["disponible"] = False
    nueva_reserva = {
        "id": len(reservas) + 1,
        "turno_id": turno["id"],
        "equipo": datos.equipo,
        "celular": datos.celular,
        "cancha": turno["cancha"],
        "hora": turno["hora"],
    }
    reservas.append(nueva_reserva)
    return nueva_reserva
