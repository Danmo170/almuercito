import { useState, useEffect } from "react";
import { supabase } from "../utils/supabase";

export function useCatalogo(sesion) {

    const [categorias, setCategorias] = useState(null);

    useEffect(() => {

        if (!sesion) return;

        async function cargar() {
            
            const { data, error } = await supabase
                .from("categorias")
                .select("*, ingredientes(*)")
                .order("id");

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

    async function agregarIngrediente(datos) {

        const { data, error } = await supabase
            .from("ingredientes")
            .insert(datos)
            .select()
            .single()

        if (error) {

            console.log(error);

            return null;

        }

        setCategorias(categorias.map((c) => (
            
            c.id === data.categoria_id 
            ? { ...c, ingredientes: [...c.ingredientes, data]}
            : c

        )));

        return data;
    }

    return { categorias, agregarCategoria, agregarIngrediente };

}
