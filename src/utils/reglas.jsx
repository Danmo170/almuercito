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
        (r) => r.ultimaVez && new Date(r.ultimaVez + "T00:00:00") >= lunes
    );

    const principalesUsados = cocinadas.map((r) => r.principal).filter((p) => p != null);

    return recetas.filter(
        (r) => 
            !cocinadas.includes(r) &&
            (r.principal === null || !principalesUsados.includes(r.principal))
    );

}
