import SelectorModo from "../components/SelectorModo";
import ListaOpciones from "../components/ListaOpciones";

function Menu({ hoy, deHoy, menu, votacion }) {

    const { modo, opciones, elegidas, agregar, quitar, confirmar, cambiarModo } = menu;
    const { voto, votoConfirmado, votar, confirmarVoto, reiniciarVoto } = votacion;

    if (hoy.getDay() === 0) {

        return <p> Hoy no se cocina. ¡Hasta mañana! </p>

    }

    if (deHoy.length === 0) {

        return <p> No quedan platos disponibles esta semana. </p>

    }

    return (

        <>

            <SelectorModo
                    modo={modo}
                    recetas={deHoy}
                    elegidas={elegidas}
                    alCambiarModo={(nuevo) => {
                    cambiarModo(nuevo);
                    reiniciarVoto();
                    }}
                    alAgregar={agregar}
                    alQuitar={quitar}
                    alConfirmar={() => {
                    if (confirmar()) reiniciarVoto();
                    }}

                />

                <ListaOpciones
                    opciones={opciones}
                    modo={modo}
                    voto={voto}
                    votoConfirmado={votoConfirmado}
                    alVotar={votar}
                    alConfirmarVoto={confirmarVoto}
                />

        </>

    )
    
}

export default Menu;
