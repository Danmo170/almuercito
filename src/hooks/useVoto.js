import { useState } from "react";

export function useVoto() {

    
    const [voto, setVoto] = useState(null);
    const [votoConfirmado, setVotoConfirmado] = useState(false);

    function votar(recetaId, opcion) {

        setVoto({ recetaId, opcion })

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
