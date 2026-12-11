import React from 'react'



interface RadioButonsProps<T>{
    Valor:T
    Opciones:T[]
    CambiarValor:(Valor:T)=>void
    nombre:string
}

export default function RadioButons<T>({nombre,CambiarValor,Opciones,Valor}:RadioButonsProps<T>) {
  return (
    <div>
        {Opciones.map((i)=>{
            return <span key={String(i)}> <input type="radio" name={nombre} value={String(i)} checked={i==Valor} onChange={(e)=>{
                if(e.target.checked) CambiarValor(e.target.value as T)
            }}/>{String(i)}</span>
        })}
    </div>
  )
}
