import FormCategoria from "../components/FormCategoria";
import FormIngrediente from "../components/FormIngrediente";

import { capitalizar } from "../utils/texto";

function Ingredientes({ categorias, alCrearCategoria, alEliminarCategoria, alCrearIngrediente, alEliminarIngrediente }) {

    if (!categorias) {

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

    async function eliminarCategoria(categoria) {

        if (window.confirm("¿Eliminar categoría...?") === false) return;

        const error = await alEliminarCategoria(categoria.id);

        if (!error) return;

        if (error.code === "23503") {

            alert("La categoría aún tiene ingredientes");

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

                    <h2>{capitalizar(c.nombre)}</h2>
                    <button onClick={() => eliminarCategoria(c)}>Eliminar</button>

                    <ul>

                        {c.ingredientes.map((i) => (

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
