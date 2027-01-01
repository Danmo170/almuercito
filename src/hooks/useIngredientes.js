import { useState, useEffect } from "react";
import { supabase } from "../utils/supabase";

export function useIngredientes(sesion) {

    const [ingredientes, setIngredientes] = useState(null);

    useEffect(() => {

        if (!sesion) return;

        async function cargar() {
            
            const { data, error } = await supabase
                .from("ingredientes")
                .select("*")
                .order("id");

            if (error) {

                console.log(error);

                return;

            }

            setIngredientes(data);

        }

        cargar();

    }, [sesion]);

    async function agregarIngrediente(datos) {

        const { data, error } = await supabase
            .from("ingredientes")
            .insert(datos)
            .select()
            .single();

        if (error) {

            console.log(error);

            return null;

        }

        setIngredientes([...ingredientes, data]);

        return data;
    }

    async function eliminarIngrediente(id) {

        const { error } = await supabase
            .from("ingredientes")
            .delete()
            .eq("id", id);

        if (error) {

            console.log(error);

            return error;

        }

        setIngredientes(ingredientes.filter((i) => i.id !== id));

        return null;

    }

    async function editarIngrediente(id, datos) {

        const { data, error } = await supabase
            .from("ingredientes")
            .update(datos)
            .eq("id", id)
            .select()
            .single();

        if (error) {

            console.log(error);

            return null;

        }

        setIngredientes(ingredientes.map((i) => (

            i.id === id
            ? data
            : i

        )));

        return data;

    }

    return { ingredientes, 
        agregarIngrediente, eliminarIngrediente, editarIngrediente };

}
