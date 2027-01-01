import Login from "./components/Login";
import FormReceta from "./components/FormReceta";
import Menu from "./pages/Menu";
import Ingredientes from "./pages/Ingredientes";

import { Routes, Route, Link } from "react-router";

import { recetasDisponibles } from "./utils/reglas";

import { useVoto } from "./hooks/useVoto";
import { useMenu } from "./hooks/useMenu";
import { useSesion } from "./hooks/useSesion";
import { useRecetas } from "./hooks/useRecetas";
import { usePlatos } from "./hooks/usePlatos";
import { useCategorias } from "./hooks/useCategorias";
import { useIngredientes } from "./hooks/useIngredientes";

import { supabase } from "./utils/supabase";

function App() {

  const hoy = new Date("2026-12-21T12:00:00");

  const sesion = useSesion();
  const { recetas, agregarReceta } = useRecetas(sesion);
  const { platos, agregarPlato } = usePlatos(sesion);
  const { categorias, agregarCategoria, eliminarCategoria, editarCategoria } = useCategorias(sesion);
  const { ingredientes, agregarIngrediente, eliminarIngrediente, editarIngrediente } = useIngredientes(sesion);

  const disponibles = recetasDisponibles(recetas ?? [], hoy);
  const deHoy = disponibles.filter((r) => r.cocinero_id === sesion?.user.id);

  const votacion = useVoto();
  const menu = useMenu(deHoy);

  if (sesion === undefined) {

    return <p> Cargando... </p>

  } else if (!sesion) {

    return <Login/>

  }

  if (recetas === undefined) {

    return <p> Cargando... </p>

  }

  return (

    <main>

      <nav>

        <Link to={"/"}>Menú</Link>
        <Link to={"/mis-recetas"}>Mis recetas</Link>
        <Link to={"/ingredientes"}>Ingredientes</Link>

      </nav>

      <Routes>

        <Route
          path="/"
          element={

            <Menu 
              hoy = {hoy}
              deHoy = {deHoy}
              menu = {menu}
              votacion = {votacion}
            />

          }

        />

        <Route 
          path="/mis-recetas" 
          element={

            <FormReceta
              platos={platos ?? []}
              misRecetas={recetas.filter((r) => r.cocinero_id === sesion?.user.id)}
              alCrearReceta={agregarReceta}
              alCrearPlato={agregarPlato}
            />

          }
          
        />

        <Route
          path="/ingredientes"
          element={

            <Ingredientes
              categorias = {categorias}
              ingredientes = {ingredientes}
              alCrearCategoria = {agregarCategoria}
              alEliminarCategoria = {eliminarCategoria}
              alEditarCategoria = {editarCategoria}
              alCrearIngrediente = {agregarIngrediente}
              alEliminarIngrediente = {eliminarIngrediente}
              alEditarIngrediente = {editarIngrediente}
            />

          }
        />

      </Routes>

      <button onClick={() => supabase.auth.signOut()}>Salir</button>

    </main>

  );

}

export default App;