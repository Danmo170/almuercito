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
            ? { ...c, ...data }
            : c

        )))

        return data;

    }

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

        setCategorias(categorias.map((c) => (
            
            c.id === data.categoria_id 
            ? { ...c, ingredientes: [...c.ingredientes, data]}
            : c

        )));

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

        setCategorias(categorias.map((c) => (

            {...c, ingredientes: c.ingredientes.filter((i) => i.id !== id)}

        )));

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

        setCategorias(categorias.map((c) => {

            const categoriaIngredientes = c.ingredientes;

            if (c.id !== datos.categoria_id) {

                return { ...c, ingredientes: categoriaIngredientes.filter((i) => i.id !== id) }

            };

            if (categoriaIngredientes.some((i) => i.id === id)) {

                return {

                    ...c,
                    ingredientes: categoriaIngredientes.map((i) => (
                        i.id === id ? data : i
                    ))

                }

            } else {

                return { ...c, ingredientes: [...categoriaIngredientes, data] };

            }

        }));

        return data;

    }

    return { categorias, 
        agregarCategoria, eliminarCategoria, editarCategoria, 
        agregarIngrediente, eliminarIngrediente, editarIngrediente };

}
