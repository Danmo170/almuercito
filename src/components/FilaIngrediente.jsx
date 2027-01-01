import { useState } from "react";
import { capitalizar } from "../utils/texto";
import FormIngrediente from "./FormIngrediente";

function FilaIngrediente({ ingrediente, categorias, alEditar, alEliminar }) {

    const [editando, setEditando] = useState(false);

    async function guardar(datos) {

        const editado = await alEditar(ingrediente.id, datos)

        if (editado) setEditando(false);

        return editado;

    }

    async function eliminar(ingrediente) {

        if (window.confirm("¿Eliminar ingrediente...?") === false) return;

        const error = await alEliminar(ingrediente.id);

        if (!error) return;

        if (error.code === "23503") {

            alert("Una receta usa este ingrediente");

        } else {

            alert("Algo salió mal...");

        }

    }

    if (editando) {

        const inicial = {
            categoria_id: ingrediente.categoria_id,
            nombre: ingrediente.nombre,
            corte: ingrediente.corte ?? "",
            tipo: ingrediente.tipo ?? "",
        };

        return (

            <li>

                <FormIngrediente
                    categorias = {categorias}
                    inicial = {inicial}
                    alGuardar = {guardar}
                    alCancelar = {() => setEditando(false)}
                />

            </li>

        );

    }

    return (

        <li key={ingrediente.id}>

            {capitalizar(ingrediente.nombre)}
            {ingrediente.corte && ` (${ingrediente.corte})`}
            {ingrediente.tipo && ` (${ingrediente.tipo})`}

            <button onClick={() => setEditando(true)}>Editar</button>
            <button onClick={() => eliminar(ingrediente)}>Eliminar</button>

        </li>

    );

}

export default FilaIngrediente;