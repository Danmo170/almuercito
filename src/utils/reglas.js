export function inicioDeSemana(fecha) {

    const distancia = fecha.getDay() - 1;

    const lunes = new Date(fecha);
    lunes.setDate(lunes.getDate() - distancia);
    lunes.setHours(0, 0, 0, 0);

    return lunes;

}

export function recetasDisponibles(recetas, hoy) {

    const lunes = inicioDeSemana(hoy);

    const cocinadas = recetas.filter(
        (r) => r.ultima_vez && new Date(r.ultima_vez + "T00:00:00") >= lunes
    );

    const principalesUsados = cocinadas.map((r) => r.principal).filter((p) => p != null);

    return recetas.filter(
        (r) => 
            !cocinadas.includes(r) &&
            (r.principal === null || !principalesUsados.includes(r.principal))
    );

}

export function recetasMasVotadas(votos, opciones) {

    const conteos = opciones.map((receta) => ({
        receta, 
        cantidad: votos.filter((v) => v.receta_id === receta.id).length
    }));

    const maxVotos = Math.max(...conteos.map((c) => c.cantidad));

    return conteos.filter((c) => c.cantidad === maxVotos).map((c) => c.receta);

}
