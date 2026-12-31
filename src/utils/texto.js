
export function capitalizar(texto) {
    
    return texto[0].toUpperCase() + texto.slice(1);

}

export function normalizar(texto) {

    return texto.trim().toLowerCase();

}
