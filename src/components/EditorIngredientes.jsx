import { useState } from "react";
import { INGREDIENTES } from "../utils/ingredientes";
import { capitalizar } from "../utils/texto";
import { normalizar } from "../utils/texto";

const INGREDIENTE_VACIO = { nombre: "", corte: "", tipo: "", coccion: "" };
const OTRO = "otro";

function EditorIngredientes({ ingredientes, alCambiar }) {

    const [nuevo, setNuevo] = useState(INGREDIENTE_VACIO);
    const [otro, setOtro] = useState("");

    const config = INGREDIENTES[nuevo.nombre] ?? {};

    function agregar() {

        const base = nuevo.nombre === OTRO 
          ? { ...nuevo, nombre: otro }
          : nuevo;

        if (!base.nombre.trim()) return;

        const limpio = Object.fromEntries(
            Object.entries(base)
                .map(([k, v]) => [k, normalizar(v)])
                .filter(([, v]) => v)
        );

        alCambiar([...ingredientes, limpio]);
        setNuevo(INGREDIENTE_VACIO);
        setOtro("");
    }

    function quitar(indice) {

        alCambiar(ingredientes.filter((_, i) => i !== indice));
        
    }

    return (

        <fieldset>

            <legend>Ingredientes</legend>

            <ul>

                {ingredientes.map((ing, indice) => (

                    <li key={indice}>

                        {capitalizar(ing.nombre)}
                        {ing.corte && ` (${ing.corte})`}
                        {ing.tipo && ` (${ing.tipo})`}
                        {ing.coccion && ` (${ing.coccion})`}

                        <button type="button" onClick={() => quitar(indice)}>Quitar</button>

                    </li>

                ))}

            </ul>

            <select 
                value={nuevo.nombre} 
                onChange={(e) => {setNuevo({ ...INGREDIENTE_VACIO, nombre: e.target.value })}}>

                <option value="">Ingrediente...</option>

                {Object.keys(INGREDIENTES).map((n) => (

                    <option key={n} value={n}>{capitalizar(n)}</option>

                ))}

                <option value={OTRO}>Otro...</option>

            </select>

            {nuevo.nombre === OTRO && (

                <input 
                    value={otro} 
                    onChange={(e) => setOtro(e.target.value)}
                    placeholder="Nombre del ingrediente"
                />

            )}

            {Object.entries(config).map(([campo, opciones]) => (

                <select 
                    key={campo} 
                    value={nuevo[campo]} 
                    onChange={(e) => {setNuevo({ ...nuevo, [campo]: e.target.value })}}>

                    <option value="">{capitalizar(campo)}...</option>

                    {opciones.map((o) => (

                        <option key= {o} value={o}>{capitalizar(o)}</option>

                    ))}

                </select>

            ))}

            <button type="button" onClick={agregar}>Agregar ingrediente</button>

        </fieldset>

    );

}

export default EditorIngredientes;