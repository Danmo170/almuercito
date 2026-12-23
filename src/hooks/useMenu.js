import { useState } from "react";
import { armarOpciones } from "../utils/sorteo";
import { MODOS } from "../utils/constantes";

export function useMenu(deHoy) {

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

        if (modo !== MODOS.SORTEO && elegidas.length <= 0) return false;

        setOpciones(armarOpciones(modo, deHoy, elegidas));
        setElegidas([]);

        return true;

    }

    function cambiarModo(nuevoModo) {

        setModo(nuevoModo);
        setElegidas([]);
        setOpciones([]);

    }

    return { modo, opciones, elegidas, agregar, quitar, confirmar, cambiarModo };

}
