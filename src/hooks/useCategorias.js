import { useState, useEffect } from "react";
import { supabase } from "../utils/supabase";

export function useCategorias(sesion) {

    const [categorias, setCategorias] = useState(null);

    useEffect(() => {

        if (!sesion) return;

        async function cargar() {
            
            const { data, error } = await supabase.from("categorias").select("*, ingredientes(*)").order("nombre");

            if (error) {

                console.log(error);

                return;

            }

            setCategorias(data);

        }

        cargar();

    }, [sesion]);

    async function agregarCategoria(nombre) {

        const { data, error } = await supabase
            .from("categorias")
            .insert({ nombre })
            .select()
            .single();

        if (error) {

            console.log(error);

            return null;

        }

        setCategorias([...categorias, { ...data, ingredientes: [] }]);

        return data;

    }

    return { categorias, agregarCategoria };

}
