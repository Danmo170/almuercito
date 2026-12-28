import { useState } from "react";

const INGREDIENTE_VACIO = { nombre: "", corte: "", tipo: "", coccion: "" };

function EditorIngredientes({ ingredientes, alCambiar }) {

    const [nuevo, setNuevo] = useState(INGREDIENTE_VACIO);

    function agregar() {
        
        if (!nuevo.nombre.trim()) return;

        const limpio = Object.fromEntries(

          Object.entries(nuevo)
            .map(([k, v]) => [k, v.trim().toLowerCase()])
            .filter(([, v]) => v),

        );

        alCambiar([...ingredientes, limpio]);

        setNuevo(INGREDIENTE_VACIO);

    }

    function quitar(indice) {

        const nuevaLista = ingredientes.filter((_, i) => i !== indice);

        alCambiar(nuevaLista);

    }

    return (

        <fieldset>
            
            <legend>Ingredientes</legend>

            <ul>

                {ingredientes.map((ing, indice) => (

                    <li key={indice}>
                        {ing.nombre}
                        {ing.corte && ` (${ing.corte})`}
                        {ing.tipo && ` (${ing.tipo})`}
                        {ing.coccion && ` (${ing.coccion})`}

                        <button type="button" onClick={() => quitar(indice)}>Quitar</button>

                    </li>

                ))}

            </ul>

            <input
                placeholder="Nombre"
                value={nuevo.nombre}
                onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
            />

            <input
                placeholder="Corte"
                value={nuevo.corte}
                onChange={(e) => setNuevo({ ...nuevo, corte: e.target.value })}
            />

            <input
                placeholder="Tipo"
                value={nuevo.tipo}
                onChange={(e) => setNuevo({ ...nuevo, tipo: e.target.value })}
            />

            <input
                placeholder="Coccion"
                value={nuevo.coccion}
                onChange={(e) => setNuevo({ ...nuevo, coccion: e.target.value })}
            />

            <button type="button" onClick={agregar}>Agregar ingrediente</button>

        </fieldset>

    );

}

export default EditorIngredientes;
