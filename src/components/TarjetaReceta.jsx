import { useState } from "react";
import { capitalizar } from "../utils/texto";

function TarjetaReceta({ receta, sePuedeVotar, bloqueado, alVotar, elegida, opcionElegida }) {

    const [eligiendo, setEligiendo] = useState(false);
    const variable = receta.ingredientes.find((ing) => ing.opciones);

    function alTocarVotar() {

        if (variable) {

            setEligiendo(true);

        } else {

            alVotar(null);

        }

    }

    function alTocarOpcion(nombre) {

        alVotar(nombre);
        setEligiendo(false);

    }

    return (

        <article>

            <h2> {receta.nombre} </h2>

            {receta.principal &&(

                <p>{capitalizar(receta.principal)}</p>

            )}

            {receta.extras.length > 0 ? (

                <ul>

                    {receta.extras.map(extra => (

                        <li key={extra}>{extra}</li>

                    ))}

                </ul>

            ) : null}

                {sePuedeVotar && (
                    eligiendo ? (

                    <div>

                        <p>¿Con qué lo quieres?</p>
                        {variable.opciones.map((o) => (

                            <button 
                                key = {o.nombre}
                                onClick = {() => alTocarOpcion(o.nombre)}
                            >
                                {o.nombre}
                            </button>

                        ))}

                        <button onClick={() => setEligiendo(false)}>Cancelar</button>

                    </div>

                ) : (

                    <button onClick = {alTocarVotar} disabled = {bloqueado}>

                        {elegida ? `✓ Elegida${opcionElegida ? ` (${opcionElegida})` : ""}` : "Votar"}

                    </button>

                ))}

        </article>

    );

}

export default TarjetaReceta;
