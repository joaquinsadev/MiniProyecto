export type FamiliaInstrumento = "cuerda" | "viento" | "percusion" | "teclado";

export type EstadoConservacion = "nuevo" | "bueno" | "a_reparar";

export interface Instrumento {
  id: number;
  nombre: string;
  familia: FamiliaInstrumento;
  anioFabricacion: number;
  estadoConservacion: EstadoConservacion;
  enEstuche: boolean;
  notas: string;
}

export type NuevoInstrumento = Omit<Instrumento, "id">;

export type ActualizacionInstrumento = Partial<NuevoInstrumento>;