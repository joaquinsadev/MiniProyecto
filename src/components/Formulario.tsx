import React, { useEffect, useState, type ChangeEvent } from 'react'
import type { EstadoConservacion, FamiliaInstrumento, Instrumento, NuevoInstrumento } from '../models/Tipos'
import RadioButons from './RadioButons'

interface FormularioProps{
    instrumentoEditar:Instrumento | undefined,
    crear:(ins:NuevoInstrumento)=>void
    editar:(id:number,ins:NuevoInstrumento)=>void
    cancelar:()=>void
}

/*
  nombre: string;
  familia: FamiliaInstrumento;
  anioFabricacion: number;
  estadoConservacion: EstadoConservacion;
  enEstuche: boolean;
  notas: string;
*/

export default function Formulario({cancelar,crear,editar,instrumentoEditar}:FormularioProps) {
    const [pruebacheck,setpruebackeck] = useState<FamiliaInstrumento>("cuerda")
    const [pruebaEstado,setpruebaEstado] = useState<EstadoConservacion>("a_reparar")
    const [Intrumentoform,setInstrumentoform] = useState<NuevoInstrumento>({
      nombre:"",
      anioFabricacion:0,
      enEstuche:false,
      estadoConservacion:"a_reparar",
      familia:'cuerda',
      notas:"nada"
    })
    const [errores,seterrores] = useState<string[]>([])

    function ActualizarEstadoCrear({target:{value,name}}:ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
      setInstrumentoform((anterior)=> ({
        ...anterior,
        [name]:(name == "anioFabricacion")?Number(value):value
      }))
    }

    function restablecerParametros() {
      if (instrumentoEditar != undefined) {
        setInstrumentoform(instrumentoEditar)
        setpruebaEstado(instrumentoEditar.estadoConservacion)
        setpruebackeck(instrumentoEditar.familia)
      }else{
        setInstrumentoform({
          nombre:"",
          anioFabricacion:0,
          enEstuche:false,
          estadoConservacion:"a_reparar",
          familia:'cuerda',
          notas:"nada"
        })
        setpruebaEstado("a_reparar")
        setpruebackeck("cuerda")
      }
    }

    function validarForm():boolean {
      //quitar todos los errores
      seterrores([])
      const nuevosErrores:string[] = []
      //validar y poner errores

      const regexNombre = /^[a-zA-ZÀ-ÿ0-9\s\-]{2,50}$/;
      if (!Intrumentoform.nombre || !regexNombre.test(Intrumentoform.nombre.trim())) {
        nuevosErrores.push("El nombre debe tener entre 2 y 50 caracteres válidos (letras, números, espacios o guiones).")
      }

      const regexFamilia = /^(Cuerda|Viento|Percusión|Teclado|Electrónico)$/i;
      if (!Intrumentoform.familia || !regexFamilia.test(String(Intrumentoform.familia))) {
        nuevosErrores.push("La familia del instrumento no es válida.")
      }

      const regexAnio = /^(1[5-9]\d{2}|20[0-2]\d)$/;
      if (
        Intrumentoform.anioFabricacion === undefined ||
        !regexAnio.test(String(Intrumentoform.anioFabricacion)) ||
        Intrumentoform.anioFabricacion > new Date().getFullYear()
      ) {
        nuevosErrores.push("El año de fabricación debe ser un año válido de 4 dígitos y no mayor al actual.")
      }

      const regexEstado = /^(nuevo|bueno|a_reparar)$/i;
      if (!Intrumentoform.estadoConservacion || !regexEstado.test(String(Intrumentoform.estadoConservacion))) {
        nuevosErrores.push("El estado de conservación no es válido.")
      }

      const regexBooleano = /^(true|false)$/;
      if (typeof Intrumentoform.enEstuche !== "boolean" || !regexBooleano.test(String(Intrumentoform.enEstuche))) {
        nuevosErrores.push("El campo 'enEstuche' debe ser verdadero o falso.")
      }

      const regexNotas = /^[^<>]{0,300}$/;
      if (Intrumentoform.notas !== undefined && !regexNotas.test(Intrumentoform.notas)) {
        nuevosErrores.push("Las notas no pueden superar los 300 caracteres ni contener los símbolos < o >.")
      }

      //devolver bool si errores lenght > 0
      seterrores(nuevosErrores)
      return (nuevosErrores.length == 0)?true:false
    }

    /*useEffect(()=>{
      console.log(Intrumentoform)
    },[Intrumentoform])*/

    //effecto de actualizacion de checkbox
    useEffect(()=>{
        setInstrumentoform((anterior)=>({
          ...anterior,
          familia:pruebacheck,
          estadoConservacion:pruebaEstado
        }))
    },[pruebaEstado,pruebacheck])
    
    useEffect(()=>{
      //poner datos
      restablecerParametros()
    },[instrumentoEditar])

    return (
    <div>
        <br />
        <h2>{(instrumentoEditar == undefined)?"Creando":"editando"}</h2>

        <input type="text" placeholder='pon el nombre' name='nombre' value={Intrumentoform.nombre} onChange={(e)=>ActualizarEstadoCrear(e)}/>
        <RadioButons CambiarValor={setpruebackeck} nombre='familia' Opciones={['cuerda','percusion','teclado','viento']} Valor={pruebacheck}></RadioButons>
        
        <br />
        <input type="number" name='anioFabricacion' value={Intrumentoform.anioFabricacion} onChange={(e)=> ActualizarEstadoCrear(e)} placeholder='pon el año de fabricacion'/>
        <br /><br />

        <RadioButons CambiarValor={setpruebaEstado} nombre='estado' Opciones={["a_reparar","bueno","nuevo"]} Valor={pruebaEstado}></RadioButons>
        <br />
        Tiene estuche ? <input type="checkbox" name='d' checked={Intrumentoform.enEstuche} onChange={(e)=> setInstrumentoform((anterior)=>({...anterior,enEstuche:e.target.checked}))} />
        <br /><br />
        <textarea name="notas" value={Intrumentoform.notas} onChange={(e)=> ActualizarEstadoCrear(e)} placeholder='Pon las notas' id=""></textarea>
        <br />
        <button onClick={()=>{
          console.log(errores.length)
          if(!validarForm()){
            return
          }

          if (instrumentoEditar == undefined){
            crear(Intrumentoform)
            restablecerParametros()
          }else{
            editar(instrumentoEditar.id,Intrumentoform)
            cancelar()
          }
        }}>{(instrumentoEditar == undefined)?"crear":"editar"}</button>
        {(instrumentoEditar != undefined) && <button onClick={()=> cancelar()}>Cancelar</button> }

        <div>
          <ul>
            {errores.map((error)=>{
              return <li key={error}>{error}</li>
            })}
          </ul>
        </div>
    </div>
  )
}
