import { useState } from "react";
import TarjetaReceta from "./components/TarjetaReceta";
import { recetas } from "./data/datos";
import { armarOpciones } from "./utils/sorteo";
import { recetasDisponibles } from "./utils/reglas";
import { MODOS } from "./utils/constantes";

function App() {

  const hoy = new Date();
  const disponibles = recetasDisponibles(recetas, hoy);
  const deHoy = disponibles.filter((r) => r.cocineroId === "c1");

  const [voto, setVoto] = useState(null);
  const [modo, setModo] = useState(MODOS.SORTEO);
  const [opciones, setOpciones] = useState([]);
  const [recetaId, setRecetaId] = useState("");

  function confirmar() {

    if (modo !== MODOS.SORTEO && recetaId === "") return;

    const receta = deHoy.find((r) => r.id === Number(recetaId));

    setOpciones(armarOpciones(modo, deHoy, receta))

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

        <select value={modo} onChange={(e) => setModo(e.target.value)}>

          {modo !== MODOS.SORTEO && <select/>}

          <option value={MODOS.SORTEO}>No sé que cocinar</option>
          <option value={MODOS.FORZADA}>Forzar opción</option>
          <option value={MODOS.INCLUIDA}>Sugerir receta</option>

        </select>

        {modo !== MODOS.SORTEO && (

          <select value={recetaId} onChange={(e) => setRecetaId(e.target.value)}>

            <option value="">Elige una receta</option>
            {deHoy.map((r) => (

              <option key={r.id} value={r.id}>{r.nombre}</option>

            ))}

          </select>

        )}

        <button onClick={confirmar}>Confirmar</button>

      </section>

      <section>

        {opciones.map(receta => (

          <TarjetaReceta

            key = {receta.id}
            receta = {receta} 
            alVotar = {(opcion) => setVoto({ recetaId: receta.id, opcion })}
            elegida = {voto?.recetaId === receta.id}
            opcionElegida = {voto?.opcion}

          />

        ))}

      </section>
        
    </main>

  );

}

export default App;