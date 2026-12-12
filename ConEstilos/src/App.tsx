import React, { useEffect, useMemo, useState } from 'react'
import type { Instrumento, NuevoInstrumento } from './models/Tipos'
import { api } from './Api'
import type { Columna } from './components/Tabla'
import Tabla from './components/Tabla'
import Buscador from './components/Buscador'
import Formulario from './components/Formulario'
import InstrumentoCard from './components/InstrumentoCard'

export default function App() {
  const [Instrumentos,setInstrumentos] = useState<Instrumento[]>([])
  const [busqueda,setBusqueda] = useState("")
  const [render,setRender] = useState(0)
  const [InstrumentoEditar,setInstrumentoEditart] = useState<Instrumento | undefined>(undefined)
  const [modo,setmodo] = useState("tabla")

  const FiltroInstrumentos:Instrumento[] = useMemo(()=>{
    return Instrumentos.filter((ins)=>ins.nombre.toLocaleLowerCase().includes(busqueda.toLocaleLowerCase()))
  },[Instrumentos,busqueda])

  function EliminarInstrumento(id:number) {
    api.eliminar(id)
    .then((e)=> {
      setRender((ultimo)=> ultimo + 1)
    })
  }

  function CrearInstrumento(nuevo:NuevoInstrumento) {
    api.crear(nuevo)
    .then((e)=>{
      console.log("creado")
      setRender((ultimo)=> ultimo +1)
    })
  }

  function EditarInstrumento(id:number,inst:NuevoInstrumento) {
    api.actualizar(id,inst)
    .then(()=>{
      setRender((anterior)=>anterior+1)
    })
  }

  useEffect(()=>{
    const senalabt:AbortController = new AbortController

    api.listar(senalabt.signal)
    .then((ins)=> setInstrumentos(ins))

    return ()=>{
      senalabt.abort()
    }

  },[render])

  const ColumnasTablaInstrumentos:Columna<Instrumento>[] = [
    {key:"id",titulo:"id"},
    {key:"nombre",titulo:"nombre"},
    {key:"familia",titulo:"familia"},
    {key:"anioFabricacion",titulo:"anioFabricacion"},
    {key:"estadoConservacion",titulo:"estadoConservacion"},
    {key:"enEstuche",titulo:"enEstuche"},
    {key:"notas",titulo:"notas"},
    {key:"borrar",titulo:"borrar",render(item) {
      return <button onClick={()=> EliminarInstrumento(item.id)}>Eliminar</button>
    },},
    {key:"editart",titulo:"editar",render(item) {
      return <button onClick={(e)=> setInstrumentoEditart(item)}>Editar</button>
    },}
  ]

  return (
    <div>
      <h2 >Gestor Musical</h2>
      <Buscador Retardo={1000} cambiarvalor={setBusqueda}></Buscador>

      <div>
        <button onClick={()=> setmodo("card")} type="button">Card</button>
        <button onClick={()=> setmodo("tabla")} type="button">Tabla</button>
      </div>

      {(modo == "tabla") && <Tabla columnas={ColumnasTablaInstrumentos} datos={FiltroInstrumentos} keyExtractor={(ins)=>ins.id}></Tabla>}
      {(modo == "card") && FiltroInstrumentos.map((ins)=><InstrumentoCard key={ins.id} instrumento={ins} eliminar={EliminarInstrumento} seteditado={setInstrumentoEditart}></InstrumentoCard>)}
      <Formulario crear={CrearInstrumento} editar={EditarInstrumento} cancelar={()=> setInstrumentoEditart(undefined)} instrumentoEditar={InstrumentoEditar}></Formulario>
    </div>
  )
}
