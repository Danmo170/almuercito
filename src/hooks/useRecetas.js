import { useState, useEffect } from "react";
import { supabase } from "../utils/supabase";

export function useRecetas(sesion) {

    const [recetas, setRecetas] = useState(undefined);

    useEffect(() => {

        if (!sesion) return;

        async function cargar() {

            const { data, error } = await supabase.from("recetas").select("*, platos(nombre, principal)");

            if (error) {

                console.log(error);

                return;

            }

            setRecetas(data.map((r) => ({

                ...r,
                nombre: r.platos.nombre,
                principal: r.platos.principal

            })));

        }

        cargar();

    }, [sesion]);

    async function agregarReceta(datos) {

        const { data, error} = await supabase
            .from("recetas")
            .insert({ ...datos, cocinero_id: sesion.user.id })
            .select("*, platos(nombre, principal)")
            .single();

        if (error) {

                console.log(error);

                return false;

        }

        setRecetas([...recetas, { ...data, nombre: data.platos.nombre, principal: data.platos.principal} ]);

        return true;

    }

    return { recetas, agregarReceta };

}
