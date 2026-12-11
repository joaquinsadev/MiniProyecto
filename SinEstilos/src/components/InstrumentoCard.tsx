import React from 'react'
import type { Instrumento } from '../models/Tipos'

interface InstrumentoCardProps {
    instrumento:Instrumento
    seteditado:(ins:Instrumento)=>void
    eliminar:(id:number)=>void
}

export default function InstrumentoCard({eliminar,instrumento,seteditado}:InstrumentoCardProps) {
  return (
    <article>
    <header>
        <h2>{instrumento.nombre}</h2>
        <p><strong>Familia:</strong> {instrumento.familia}</p>
    </header>

    <dl>
        <div>
        <dt>Año de fabricación</dt>
        <dd>{instrumento.anioFabricacion}</dd>
        </div>
        <div>
        <dt>Estado de conservación</dt>
        <dd>{instrumento.estadoConservacion}</dd>
        </div>
        <div>
        <dt>En estuche</dt>
        <dd>{(instrumento.enEstuche)?"Si":"No"}</dd>
        </div>
    </dl>

    <section>
        <h3>Notas</h3>
        <p>{instrumento.notas}</p>
    </section>

    <footer>
        <button onClick={()=> seteditado(instrumento)} type="button">Editar</button>
        <button onClick={()=> eliminar(instrumento.id)} type="button">Eliminar</button>
    </footer>

    </article>
  )
}
