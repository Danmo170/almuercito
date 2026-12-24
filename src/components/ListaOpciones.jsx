import TarjetaReceta from "./TarjetaReceta";
import { MODOS } from "../utils/constantes";

function ListaOpciones({ opciones, modo, voto, votoConfirmado, alVotar, alConfirmarVoto }) {

  return (

    <section>

      {opciones.map((receta) => (

        <TarjetaReceta

          key={receta.id}
          receta={receta}
          sePuedeVotar={modo !== MODOS.FORZADA}
          bloqueado={votoConfirmado}
          alVotar={(opcion) => alVotar(receta.id, opcion)}
          elegida={voto?.receta_id === receta.id}
          opcionElegida={voto?.opcion}

        />

      ))}

      {voto && modo !== MODOS.FORZADA && (

        <>

          <p>{votoConfirmado ? "✓ Voto confirmado" : "✗ Voto sin confirmar"}</p>

          <button onClick={() => alConfirmarVoto()} disabled={votoConfirmado}>

            Confirmar voto

          </button>

        </>

      )}

    </section>

  );

}

export default ListaOpciones;
