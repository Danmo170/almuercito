import { MODOS } from "./constantes";

export function sortear(lista, cantidad) {

    const copia = [...lista]
    const elegidas = []

    while (elegidas.length < cantidad && copia.length > 0) {

        const posicion = Math.floor(Math.random() * copia.length);

        elegidas.push(copia.splice(posicion, 1)[0])

    };

    return elegidas;

}

export function armarOpciones(modo, deHoy, recetaElegida) {

    if (modo === MODOS.FORZADA) {

        return [recetaElegida];

    }

    if (modo === MODOS.INCLUIDA) {

        const resto = deHoy.filter((r) => r.id !== recetaElegida.id);

        const sorteo = sortear(resto, 2);

        return [recetaElegida, ...sorteo];

    }

    return sortear(deHoy, 3);

}
