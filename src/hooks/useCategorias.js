import { useState, useEffect } from "react";
import { supabase } from "../utils/supabase";

export function useCategorias(sesion) {

    const [categorias, setCategorias] = useState(null);

    useEffect(() => {

        if (!sesion) return;

        async function cargar() {
            
            const { data, error } = await supabase
                .from("categorias")
                .select("*")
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

        setCategorias([...categorias, data]);

        return data;

    }

    async function eliminarCategoria(id) {

        const { error } = await supabase
            .from("categorias")
            .delete()
            .eq("id", id);

        if (error) {

            console.log(error);

            return error;

        }

        setCategorias(categorias.filter((c) => c.id !== id));

        return null;

    }

    async function editarCategoria(id, nombre) {

        const { data, error } = await supabase
            .from("categorias")
            .update({ nombre })
            .eq("id", id)
            .select()
            .single();

        if (error) {

            console.log(error);

            return null;

        }

        setCategorias(categorias.map((c) => (

            c.id === id
            ? data
            : c

        )))

        return data;

    }

    return { categorias, 
        agregarCategoria, eliminarCategoria, editarCategoria };

}
