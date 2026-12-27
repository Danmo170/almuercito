import SelectorModo from "./components/SelectorModo";
import ListaOpciones from "./components/ListaOpciones";
import Login from "./components/Login";
import FormReceta from "./components/FormReceta";

import { recetasDisponibles } from "./utils/reglas";

import { useVoto } from "./hooks/useVoto";
import { useMenu } from "./hooks/useMenu";
import { useSesion } from "./hooks/useSesion";
import { useRecetas } from "./hooks/useRecetas";
import { usePlatos } from "./hooks/usePlatos";

import { supabase } from "./utils/supabase";

function App() {

  const hoy = new Date("2026-12-21T12:00:00");

  const sesion = useSesion();
  const { recetas, agregarReceta } = useRecetas(sesion);
  const { platos, agregarPlato } = usePlatos(sesion);

  const disponibles = recetasDisponibles(recetas ?? [], hoy);
  const deHoy = disponibles.filter((r) => r.cocinero_id === sesion?.user.id);

  const { voto, votoConfirmado, votar, confirmarVoto, reiniciarVoto } = useVoto();
  const { modo, opciones, elegidas, agregar, quitar, confirmar, cambiarModo } = useMenu(deHoy);

  if (sesion === undefined) {

    return <p> Cargando... </p>

  } else if (!sesion) {

    return <Login/>

  }

  if (recetas === undefined) {

    return <p> Cargando... </p>

  }

  if (hoy.getDay() === 0) {

    return <main> <p> Hoy no se cocina. ¡Hasta mañana! </p> </main>

  }

  if (deHoy.length === 0) {

    return <main> <p> No quedan platos disponibles esta semana. </p> </main>

  }

  return (

    <main>

      <SelectorModo

        modo = {modo}
        recetas = {deHoy}
        elegidas = {elegidas}
        alCambiarModo = {(nuevo) => {

          cambiarModo(nuevo);
          reiniciarVoto();

        }}
        alAgregar = {agregar}
        alQuitar ={quitar}
        alConfirmar = {() => {
          
          if (confirmar()) reiniciarVoto()

        }}

      />

      <ListaOpciones
      
        opciones = {opciones}
        modo = {modo}
        voto = {voto}
        votoConfirmado = {votoConfirmado}
        alVotar = {votar}
        alConfirmarVoto = {confirmarVoto}
      
      />

      <button onClick={() => supabase.auth.signOut()}>Salir</button>

      <FormReceta
      
        platos = {platos ?? []}
        misRecetas = {recetas.filter((r) => r.cocinero_id === sesion?.user.id)}
        alCrearReceta = {agregarReceta}
        alCrearPlato = {agregarPlato}
      
      />
        
    </main>

  );

}

export default App;