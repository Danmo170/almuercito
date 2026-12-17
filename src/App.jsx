import { useState } from "react";
import TarjetaReceta from "./components/TarjetaReceta";
import { recetas } from "./data/datos";
import { armarOpciones, sortear } from "./utils/sorteo";
import { recetasDisponibles } from "./utils/reglas";
import { MODOS } from "./utils/constantes";

function App() {

  const hoy = new Date();
  const disponibles = recetasDisponibles(recetas, hoy);

  const deHoy = disponibles.filter((r) => r.cocineroId === "c1");

  const modo = MODOS.INCLUIDA;

  const [opciones] = useState(() => armarOpciones(modo, deHoy, deHoy[0]));

  const [voto, setVoto] = useState(null);

  if (hoy.getDay() <= 0) {

    return <main> <p> Hoy no se cocina. ¡Hasta mañana! </p> </main>

  }

  if (opciones.length === 0) {

    return <main> <p> No quedan platos disponibles esta semana. </p> </main>

  }

  return (

    <main>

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