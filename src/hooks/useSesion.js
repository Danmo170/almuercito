import { useState, useEffect } from "react";
import { supabase } from "../utils/supabase";

export function useSesion() {

    const [sesion, setSesion] = useState(undefined);

    useEffect(() => {

        const { data } = supabase.auth.onAuthStateChange((evento, nuevaSesion) => {

            setSesion(nuevaSesion);

        });

        return () => data.subscription.unsubscribe();

    }, []);

    return sesion;

}
