import TarjetaReceta from "./components/TarjetaReceta";
import { recetas } from "./data/datos";
import { recetasDisponibles } from "./utils/reglas";
import { MODOS } from "./utils/constantes";

import { useVoto } from "./hooks/useVoto";
import { useMenu } from "./hooks/useMenu";

function App() {

  const hoy = new Date("2026-12-21T12:00:00");

  const disponibles = recetasDisponibles(recetas, hoy);
  const deHoy = disponibles.filter((r) => r.cocineroId === "c1");

  const { voto, votoConfirmado, votar, confirmarVoto, reiniciarVoto } = useVoto();
  const { modo, opciones, elegidas, agregar, quitar, confirmar, cambiarModo } = useMenu(deHoy);

  if (hoy.getDay() === 0) {

    return <main> <p> Hoy no se cocina. ¡Hasta mañana! </p> </main>

  }

  if (deHoy.length === 0) {

    return <main> <p> No quedan platos disponibles esta semana. </p> </main>

  }

  return (

    <main>

      <section>

        <select value={modo} onChange={(e) => {

          cambiarModo(e.target.value);
          reiniciarVoto();

        }}>

          <option value={MODOS.SORTEO}>No sé que cocinar</option>
          <option value={MODOS.FORZADA}>Forzar opción</option>
          <option value={MODOS.INCLUIDA}>Sugerir receta</option>

        </select>

        {modo !== MODOS.SORTEO && (

          <>

            <select value="" onChange={(e) => agregar(Number(e.target.value))}>

              <option value="">Sugerir receta...</option>

              {deHoy
               .filter((r) => !elegidas.some((e) => e.id === r.id))
               .map((r) => (

                <option key={r.id} value={r.id}>{r.nombre}</option>

              ))}

            </select>

            {elegidas.map((r) => (

              <p key={r.id}>

                {r.nombre} <button onClick={() => quitar(r.id)}>Quitar</button>

              </p>

            ))}

          </>

        )}

        <button onClick={() => {

          if (confirmar()) reiniciarVoto();

        }}>Confirmar</button>

      </section>

      <section>

        {opciones.map((receta) => (

          <TarjetaReceta

            key = {receta.id}
            receta = {receta}
            sePuedeVotar = {modo !== MODOS.FORZADA}
            bloqueado = {votoConfirmado}
            alVotar = {(opcion) => votar(receta.id, opcion)}
            elegida = {voto?.recetaId === receta.id}
            opcionElegida = {voto?.opcion}

          />

        ))}

        {voto && modo !== MODOS.FORZADA && (

          <>

            <p>{votoConfirmado ? "✓ Voto confirmado": "✗ Voto sin confirmar"}</p>

            <button onClick={() => confirmarVoto()} disabled={votoConfirmado}>

              Confirmar voto

            </button>

          </>

        )}

      </section>
        
    </main>

  );

}

export default App;