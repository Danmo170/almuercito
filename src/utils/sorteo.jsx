export function sortear(lista, cantidad) {

    const copia = [...lista]
    const elegidas = []

    while (elegidas.length < cantidad && copia.length > 0) {

        const posicion = Math.floor(Math.random() * copia.length);

        elegidas.push(copia.splice(posicion, 1)[0])

    };

    return elegidas;

}