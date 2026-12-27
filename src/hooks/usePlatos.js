import { useState, useEffect } from "react";
import { supabase } from "../utils/supabase";

export function usePlatos(sesion) {

    const [platos, setPlatos] = useState(null);

    useEffect(() => {

        if (!sesion) return;

        async function cargar() {
            
            const { data, error } = await supabase.from("platos").select("*").order("nombre");

            if (error) {

                console.log(error);

                return;

            }

            setPlatos(data);

        }

        cargar();

    }, [sesion]);

    async function agregarPlato(nombre, principal) {

        const { data, error } = await supabase
            .from("platos")
            .insert({ nombre, principal })
            .select()
            .single();

        if (error) {

            console.log(error);

            return null;

        }

        setPlatos([...platos, data]);

        return data;

    }

    return { platos, agregarPlato };

}
