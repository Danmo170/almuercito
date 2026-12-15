import TarjetaReceta from "./components/TarjetaReceta";
import { recetas } from "./data/datos";

function App() {

  return (

    <main>

      <TarjetaReceta receta={recetas[3]} alVotar={(id) => alert(id)} />
        
    </main>

  );

}

export default App;