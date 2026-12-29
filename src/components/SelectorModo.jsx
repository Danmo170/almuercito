import { useState } from "react";

import { MODOS } from "../utils/constantes";
import { PRINCIPALES } from "../utils/constantes";
import { capitalizar } from "../utils/texto";

function SelectorModo({
  modo,
  recetas,
  elegidas,
  alCambiarModo,
  alAgregar,
  alQuitar,
  alConfirmar,
}) {

  const [filtro, setFiltro] = useState("");

  const recetasFiltradas = filtro === ""
    ? recetas
    : recetas.filter((r) => r.principal === filtro);

  return (

    <section>

      <select

        value={modo}
        onChange={(e) => alCambiarModo(e.target.value)}

      >

        <option value={MODOS.SORTEO}>No sé que cocinar</option>
        <option value={MODOS.FORZADA}>Forzar opción</option>
        <option value={MODOS.INCLUIDA}>Sugerir receta</option>

      </select>

      {modo !== MODOS.SORTEO && (

        <>

          <select value={filtro} onChange={(e) => setFiltro(e.target.value)}>

            <option value="">Todos</option>

            {PRINCIPALES.map((p) => (

              <option key={p} value={p}>{capitalizar(p)}</option>

            ))}

          </select>

          <select value="" onChange={(e) => alAgregar(Number(e.target.value))}>

            <option value="">{modo === MODOS.FORZADA ? "Receta..." : "Sugerir receta..."}</option>

            {recetasFiltradas
              .filter((r) => !elegidas.some((e) => e.id === r.id))
              .map((r) => (

                <option key={r.id} value={r.id}>
                  {r.nombre}
                </option>

              ))}

          </select>

          {elegidas.map((r) => (

            <p key={r.id}>

              {r.nombre} <button onClick={() => alQuitar(r.id)}>Quitar</button>
              
            </p>

          ))}

        </>

      )}

      <button onClick={() => alConfirmar()}>

        Confirmar

      </button>

    </section>

  );

}

export default SelectorModo;
