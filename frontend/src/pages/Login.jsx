import { useState } from "react";

export default function Login() {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");

  return (
    <section className="mx-auto max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-bold text-slate-900">Ingresar</h2>
      <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Correo
            <input type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm text-slate-900" />
          </label>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Contraseña
            <input type="password" value={contrasena} onChange={(e) => setContrasena(e.target.value)} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm text-slate-900" />
          </label>
        </div>
        <button type="submit" className="rounded bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700">Entrar</button>
      </form>
    </section>
  );
}
