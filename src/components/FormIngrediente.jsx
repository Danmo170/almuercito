import { useState } from "react";
import { capitalizar, normalizar } from "../utils/texto";

const VACIO = { categoria_id: "", nombre: "", corte: "", tipo: "" };

function FormIngrediente({ categorias, inicial = VACIO, alGuardar, alCancelar }) {

    const [form, setForm] = useState(inicial);
    const categoria = categorias.find((c) => c.id === Number(form.categoria_id));

    async function guardar(e) {
        
        e.preventDefault();

        const datos = { 
            categoria_id: Number(form.categoria_id), 
            nombre: normalizar(form.nombre),
            corte: normalizar(form.corte) || null,
            tipo: normalizar(form.tipo) || null
        }

        if (!datos.nombre) return;

        const ingrediente = await alGuardar(datos);

        if (ingrediente) {

            setForm(VACIO);

        } else {

            alert("Algo salió mal...");

        }

    }

    return (

        <form onSubmit={guardar}>

            <select 
                value={form.categoria_id}
                onChange={(e) => setForm({ ...form, categoria_id: e.target.value, corte: "", tipo: "" })}
                required>

                <option value={""}>Seleccione una categoría</option>

                {categorias.map((c) => (

                    <option key={c.id} value={c.id}>{capitalizar(c.nombre)}</option>

                ))}

            </select>

            <input 
                placeholder="Nombre"
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                required
            />

            {categoria?.detalle === "corte" && (

                <input
                    placeholder="Corte"
                    value={form.corte}
                    onChange={(e) => setForm({ ...form, corte: e.target.value })}
                />

            )}
            
            {categoria?.detalle === "tipo" && (

                <input
                    placeholder="Tipo"
                    value={form.tipo}
                    onChange={(e) => setForm({ ...form, tipo: e.target.value })}
                />

            )}
            
            <button type="submit">{alCancelar ? "Guardar" : "Crear"}</button>

            {alCancelar && (

                <button type="button" onClick={alCancelar}>Cancelar</button>

            )}

        </form>

    );

}

export default FormIngrediente;