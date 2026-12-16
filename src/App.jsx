import { useState } from "react";
import TarjetaReceta from "./components/TarjetaReceta";
import { recetas } from "./data/datos";
import { sortear } from "./utils/sorteo";
import { recetasDisponibles } from "./utils/reglas";

function App() {

  const hoy = new Date();
  const disponibles = recetasDisponibles(recetas, hoy);

  const deHoy = disponibles.filter((r) => r.cocineroId === "c1");

  const [opciones] = useState(() => sortear(deHoy, 3));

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