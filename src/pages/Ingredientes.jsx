import FormCategoria from "../components/FormCategoria";
import FormIngrediente from "../components/FormIngrediente";
import TituloCategoria from "../components/TituloCategoria";

import { capitalizar } from "../utils/texto";

function Ingredientes({ categorias, ingredientes,
    alCrearCategoria, alEliminarCategoria, alEditarCategoria,
    alCrearIngrediente, alEliminarIngrediente, alEditarIngrediente }) {

    if (!categorias || !ingredientes) {

        return <p> Cargando... </p>

    }

    async function eliminarIngrediente(ingrediente) {

        if (window.confirm("¿Eliminar ingrediente...?") === false) return;

        const error = await alEliminarIngrediente(ingrediente.id);

        if (!error) return;

        if (error.code === "23503") {

            alert("Una receta usa este ingrediente");

        } else {

            alert("Algo salió mal...");

        }

    }

    return (

        <>

            <FormCategoria
                alCrear = {alCrearCategoria}
            />

            <FormIngrediente
                categorias = {categorias}
                alCrear = {alCrearIngrediente}
            />

            {categorias.map((c) => (

                <section key={c.id}>

                    <TituloCategoria
                        categoria = {c}
                        alEditar = {alEditarCategoria}
                        alEliminar={alEliminarCategoria}
                    />

                    <ul>

                        {ingredientes
                            .filter((i) => i.categoria_id === c.id)
                            .map((i) => (

                                <li key={i.id}>

                                    {capitalizar(i.nombre)}
                                    {i.corte && ` (${i.corte})`}
                                    {i.tipo && ` (${i.tipo})`}

                                    <button onClick={() => eliminarIngrediente(i)}>Eliminar</button>

                                </li>

                        ))}

                    </ul>

                </section>

            ))}

        </>

    )

}

export default Ingredientes;
