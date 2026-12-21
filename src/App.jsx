import { useState } from "react";
import TarjetaReceta from "./components/TarjetaReceta";
import { recetas } from "./data/datos";
import { armarOpciones } from "./utils/sorteo";
import { recetasDisponibles } from "./utils/reglas";
import { MODOS } from "./utils/constantes";

function App() {

  const hoy = new Date("2026-12-21T12:00:00");

  const disponibles = recetasDisponibles(recetas, hoy);
  const deHoy = disponibles.filter((r) => r.cocineroId === "c1");

  const [voto, setVoto] = useState(null);
  const [votoConfirmado, setVotoConfirmado] = useState(false);
  const [modo, setModo] = useState(MODOS.SORTEO);
  const [opciones, setOpciones] = useState([]);

  const [elegidas, setElegidas] = useState([]);
  const limite = modo === MODOS.FORZADA ? 1 : 3;

  function agregar(id) {

    const receta = deHoy.find((r) => r.id === id);

    if (!receta) return;

    if (modo === MODOS.FORZADA) {

      setElegidas([receta]);

      return;

    }

    if (elegidas.some((r) => r.id === receta.id) || elegidas.length >= limite) return;

    setElegidas([...elegidas, receta]);

  }

  function quitar(id) {

    setElegidas(elegidas.filter((r) => r.id !== id));

  }

  function confirmar() {

    if (modo !== MODOS.SORTEO && elegidas.length <= 0) return;

    setOpciones(armarOpciones(modo, deHoy, elegidas));
    setElegidas([]);
    setVoto(null);
    setVotoConfirmado(false);

  }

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

          setModo(e.target.value);
          setElegidas([]);
          setOpciones([]);
          setVoto(null);
          setVotoConfirmado(false);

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

        <button onClick={() => confirmar()}>Confirmar</button>

      </section>

      <section>

        {opciones.map(receta => (

          <TarjetaReceta

            key = {receta.id}
            receta = {receta}
            sePuedeVotar = {modo !== MODOS.FORZADA}
            bloqueado = {votoConfirmado}
            alVotar = {(opcion) => setVoto({ recetaId: receta.id, opcion })}
            elegida = {voto?.recetaId === receta.id}
            opcionElegida = {voto?.opcion}

          />

        ))}

        {voto && modo !== MODOS.FORZADA && (

          <>

            <p>{votoConfirmado ? "✓ Voto confirmado": "✗ Voto sin confirmar"}</p>

            <button onClick={() => setVotoConfirmado(true)} disabled={votoConfirmado}>

              Confirmar voto

            </button>

          </>

        )}

      </section>
        
    </main>

  );

}

export default App;