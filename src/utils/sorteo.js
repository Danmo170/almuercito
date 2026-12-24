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

export function armarOpciones(modo, deHoy, elegidas) {

    if (modo === MODOS.FORZADA) {

        return elegidas;

    }

    if (modo === MODOS.INCLUIDA) {

        const resto = deHoy.filter((r) => !elegidas.some((e) => e.id === r.id));

        const restantes = 3 - elegidas.length;

        return [...elegidas, ...sortear(resto, restantes)];

    }

    return sortear(deHoy, 3);

}
