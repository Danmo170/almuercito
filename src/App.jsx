import { useState } from "react";
import TarjetaReceta from "./components/TarjetaReceta";
import { recetas } from "./data/datos";

function App() {

  const recetasC1 = recetas.filter(receta => receta.cocineroId === "c1");
  const opciones = recetasC1.slice(0, 3);

  const [votoId, setVotoId] = useState(null);

  return (

    <main>

      <section>

        {opciones.map(receta => (

          <TarjetaReceta

            key = {receta.id}
            receta = {receta} 
            alVotar = {setVotoId}
            elegida = {votoId === receta.id}

          />

        ))}

      </section>
        
    </main>

  );

}

export default App;