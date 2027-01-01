import FormCategoria from "../components/FormCategoria";
import FormIngrediente from "../components/FormIngrediente";
import TituloCategoria from "../components/TituloCategoria";
import FilaIngrediente from "../components/FilaIngrediente";

function Ingredientes({ categorias, ingredientes,
    alCrearCategoria, alEliminarCategoria, alEditarCategoria,
    alCrearIngrediente, alEliminarIngrediente, alEditarIngrediente }) {

    if (!categorias || !ingredientes) {

        return <p> Cargando... </p>

    }

    return (

        <>

            <FormCategoria
                alCrear = {alCrearCategoria}
            />

            <FormIngrediente
                categorias = {categorias}
                alGuardar = {alCrearIngrediente}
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

                            <FilaIngrediente key = {i.id}
                                ingrediente = {i}
                                categorias = {categorias}
                                alEditar = {alEditarIngrediente}
                                alEliminar = {alEliminarIngrediente}
                            />

                        ))}

                    </ul>

                </section>

            ))}

        </>

    )

}

export default Ingredientes;
