# GolPark · Reserva de canchas sintéticas

## Cómo correr el proyecto

### Backend (FastAPI)

```bash
cd backend
uvicorn main:app --reload
```

### Frontend (React + Vite)

```bash
cd frontend
npm run dev
```

## Endpoints de la API

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/turnos` | Lista los turnos del día |
| `GET` | `/turnos/{turno_id}` | Obtiene un turno por ID |
| `GET` | `/reservas` | Lista las reservas |
| `POST` | `/reservas` | Crea una reserva |
