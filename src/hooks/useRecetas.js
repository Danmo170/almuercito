import { useState, useEffect } from "react";
import { supabase } from "../utils/supabase";

export function useRecetas(sesion) {

    const [recetas, setRecetas] = useState(undefined);

    useEffect(() => {

        if (!sesion) return;

        async function cargar() {

            const { data, error } = await supabase.from("recetas").select("*");

            if (error) {

                console.log(error);

                return;

            }

            setRecetas(data.map((r) => ({...r, cocineroId: r.cocinero_id, ultimaVez: r.ultima_vez})));

        }

        cargar();

    }, [sesion]);

    return recetas;

}
