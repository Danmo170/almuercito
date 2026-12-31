import { useState } from "react";

function FormCategoria({ alCrear }) {

    const [nombre, setNombre] = useState("");

    async function guardar(e) {
        
        e.preventDefault();

        const nombreLimpio = nombre.trim().toLowerCase();

        if (!nombreLimpio) return;

        const categoria = await alCrear(nombreLimpio);

        if (categoria) {
            
            setNombre("");
        
        } else {

            alert("No se pudo crear la categoría. ¿Ya existe?");

        }

    }

    return (

        <form onSubmit={guardar}>

            <input 
                placeholder="Nueva categoría"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
            />

            <button type="submit">Crear</button>
            
        </form>

    );

}

export default FormCategoria;