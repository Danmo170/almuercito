function TarjetaReceta({ receta, alVotar, elegida }) {

    return (

        <article>

            <h2> {receta.nombre} </h2>

            {receta.extras.length > 0 ? (

                <ul>

                    {receta.extras.map(extra => (

                        <li key={extra}>{extra}</li>

                    ))}

                </ul>

            ) : null}

            <button onClick={() => alVotar(receta.id)}>
                {elegida ? "✓ Elegida" : "Votar"}
            </button>

        </article>

    );

}

export default TarjetaReceta;
