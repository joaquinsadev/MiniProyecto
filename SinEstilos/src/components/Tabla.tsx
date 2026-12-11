// delta: nuevo en 16 — en 15 la tabla era <table> plano en App + PeliculaRow
import type { ReactNode } from 'react';

export interface Columna<T> {
    key: keyof T | string;
    titulo: string;
    render?: (item: T) => ReactNode; //render determina CÓMO se pinta una columna.
    /* el render es modificable      
    render: (fila) => fila.genero.toUpperCase()

    La tabla también es ampliable:
    p. ej. align?: 'left' | 'center' | 'right'; className?: string; 
         
    */
}

export interface TablaProps<T> {
    datos: T[];
    columnas: Columna<T>[];
    keyExtractor: (item: T) => string | number; //Extractor de propiedades
    /* modificable: p. ejempls 
    mensajeVacio?: ReactNode; 
    onFilaClick?: (item: T) => void; 
    */
}

function Tabla<T extends Record<string, any>>({datos, columnas, keyExtractor }: TablaProps<T>) {
    if (datos.length === 0) {
      return <div >No hay datos disponibles</div>; {/*DIV modificable mediante CSS o con TSX*/}
    }
  /*Cualquier etiqueta es Modificable en la tabla genérica, mediante style directo/ClassName o TSX*/
    return (
        <table /* modificable: p. ej. className="w-full border-collapse" */ >
            <thead>
                <tr /* modificable: p. ej. className="bg-gray-100" */ >
                    {columnas.map(col => (
                        <th key={String(col.key)} /* modificable: p. ej. className="px-4 py-3 text-left text-sm font-semibold text-gray-600" */ >
                            {col.titulo}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {datos.map(item => (
                    <tr key={keyExtractor(item)} /* modificable: p. ej. className="border-t hover:bg-gray-50 transition" onClick={() => onFilaClick?.(item)} */ >
                        {columnas.map(col => (
                            <td key={String(col.key)} /* modificable: p. ej. className="px-4 py-3 text-sm" */ >
                                {col.render ? col.render(item) : String(item[col.key as keyof T] ?? "") /* modificable: p. ej. String(item[col.key as keyof T] ?? "—") */ }
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

// [INTACTO] Exportación por defecto del componente
export default Tabla;