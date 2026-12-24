import { useState } from "react";

export function useVoto() {

    
    const [voto, setVoto] = useState(null);
    const [votoConfirmado, setVotoConfirmado] = useState(false);

    function votar(receta_id, opcion) {

        setVoto({ receta_id, opcion })

    }

    function confirmarVoto() {

        setVotoConfirmado(true);

    }

    function reiniciarVoto() {

        setVoto(null);
        setVotoConfirmado(false);

    }

    return { voto, votoConfirmado, votar, confirmarVoto, reiniciarVoto };

}
