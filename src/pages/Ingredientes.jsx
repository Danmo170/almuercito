import { capitalizar } from "../utils/texto";

function Ingredientes({ categorias }) {

    if (!categorias) {

        return <p> Cargando... </p>

    }

    return (

        <>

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
