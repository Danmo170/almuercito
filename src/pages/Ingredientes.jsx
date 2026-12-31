import FormCategoria from "../components/FormCategoria";
import FormIngrediente from "../components/FormIngrediente";

import { capitalizar } from "../utils/texto";

function Ingredientes({ categorias, alCrearCategoria, alCrearIngrediente }) {

    if (!categorias) {

        return <p> Cargando... </p>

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

                    <ul>

                        {c.ingredientes.map((i) => (

                            <li key={i.id}>

                                {capitalizar(i.nombre)}
                                {i.corte && ` (${i.corte})`}
                                {i.tipo && ` (${i.tipo})`}

                            </li>

                        ))}

                    </ul>

                </section>

            ))}

        </>

    )

}

export default Ingredientes;
