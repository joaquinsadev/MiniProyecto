// Cliente api: GET, POST, PUT y DELETE — §15.1.1
import type { Instrumento, NuevoInstrumento  } from "./models/Tipos.ts";

const URL_INSTRUMENTOS = "http://localhost:3000/instrumentos";

async function peticion<T>(url: string, opciones?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...opciones,
  });
  if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export const api = {
  listar: (signal?: AbortSignal) => peticion<Instrumento[]>(URL_INSTRUMENTOS, { signal }),

  crear: (datos: NuevoInstrumento) =>
    peticion<Instrumento>(URL_INSTRUMENTOS, {
      method: "POST",
      body: JSON.stringify(datos),
    }),

  actualizar: (id: number, datos: NuevoInstrumento) =>
    peticion<Instrumento>(`${URL_INSTRUMENTOS}/${id}`, {
      method: "PUT",
      body: JSON.stringify({ ...datos, id }),
    }),

  eliminar: (id: number) =>
    peticion<unknown>(`${URL_INSTRUMENTOS}/${id}`, { method: "DELETE" }),
};