import { useState } from "react";
import TarjetaReceta from "./components/TarjetaReceta";
import { recetas } from "./data/datos";
import { sortear } from "./utils/sorteo";

function App() {

  const recetasC1 = recetas.filter(receta => receta.cocineroId === "c1");

  const [opciones] = useState(() => sortear(recetasC1, 3));

  const [voto, setVoto] = useState(null);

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