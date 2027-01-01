import { useState } from "react";
import { capitalizar, normalizar } from "../utils/texto";

function TituloCategoria({ categoria, alEditar, alEliminar }) {

    const [editando, setEditando] = useState(false);
    const [nombre, setNombre] = useState("");

    function empezar() {

        setNombre(categoria.nombre);
        setEditando(true);

    }

    async function guardar(e) {

        e.preventDefault();

        const nombreLimpio = normalizar(nombre);

        if (!nombreLimpio) return;
        
        const editada = await alEditar(categoria.id, nombreLimpio);
        
        if (editada) {

            setEditando(false);

        } else {

            alert("Algo salió mal...");

        }

    }

    async function eliminar() {

        if (window.confirm("¿Eliminar categoría...?") === false) return;

        const error = await alEliminar(categoria.id);

        if (!error) return;

        if (error.code === "23503") {

            alert("La categoría aún tiene ingredientes");

        } else {

            alert("Algo salió mal...");

        }

    }

    if (editando) {

        return (

            <form onSubmit={guardar}>

                <input
                    placeholder="Nuevo nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                />

                <button type="submit">Guardar</button>
                <button type="button" onClick={() => setEditando(false)}>Cancelar</button>

            </form>

        );

    }

    return (

        <>


            <h2>{capitalizar(categoria.nombre)}</h2>
            <button onClick={empezar}>Editar</button>
            <button onClick={eliminar}>Eliminar</button>

        </>

    );

}

export default TituloCategoria;