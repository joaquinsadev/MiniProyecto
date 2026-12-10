import React, { useEffect, useRef, useState } from 'react'

interface BuscadorProps{
    Retardo:number
    cambiarvalor:(v:string)=>void
}

export default function Buscador({Retardo,cambiarvalor}:BuscadorProps) {
  const [texto,setTexto] = useState("")

  const retRef = useRef<number|null>(null)

  useEffect(()=>{
    if (retRef.current !== null) window.clearTimeout(retRef.current)
    retRef.current = window.setTimeout(()=> cambiarvalor(texto),Retardo)
  },[texto])
  

    return (
    <div>
        <input type="text" placeholder='pon algo' value={texto} onChange={(e)=> setTexto(e.target.value)}/>
    </div>
  )
}
