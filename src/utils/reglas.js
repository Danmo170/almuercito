import { SIN_REPETIR } from "./constantes";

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

    const platosCocinados = cocinadas.map((r) => r.plato_id);

    const principalesUsados = cocinadas
      .map((r) => r.principal)
      .filter((p) => SIN_REPETIR.includes(p));

    return recetas.filter(
        (r) => 
            !platosCocinados.includes(r.plato_id) &&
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
