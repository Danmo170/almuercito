import { useState } from "react";
import { PRINCIPALES } from "../utils/constantes";
import { capitalizar } from "../utils/texto";

import EditorIngredientes from "./EditorIngredientes";

const VALORES_INICIALES = { plato_id: "", nombre: "", principal: "", picante: "opcional", ingredientes: [] };

function FormReceta({ platos, misRecetas, alCrearPlato, alCrearReceta }) {

    const [form, setForm] = useState(VALORES_INICIALES);

    const platosDisponibles = platos.filter((p) => !misRecetas.some((r) => r.plato_id === p.id));

    async function guardar(e) {

        e.preventDefault();

        let platoId = form.plato_id;

        if (platoId === "nuevo") {

            const plato = await alCrearPlato(form.nombre, form.principal || null);

            if (!plato) return;

            platoId = plato.id;

        }

        const receta = await alCrearReceta({ 
            plato_id: Number(platoId), 
            picante: form.picante,
            ingredientes: form.ingredientes
        });

        if (receta) setForm(VALORES_INICIALES);

    }

    return (

        <form onSubmit={guardar}>

            <label>

                Plato:

                <select 
                    value={form.plato_id} 
                    onChange={(e) => setForm({...form, plato_id: e.target.value})}
                    required>

                    <option value={""}>Selecciona un plato...</option>

                    {platosDisponibles.map((p) => (

                        <option key={p.id} value={p.id}>{p.nombre}</option>

                    ))}

                    <option value={"nuevo"}>+ Nuevo plato</option>

                </select>

            </label>

            {form.plato_id === "nuevo" && (

                <>
                
                    <label>

                        Nombre:

                        <input
                            value={form.nombre}
                            required
                            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                        />

                    </label>

                    <label>

                        Principal:

                        <select 
                            value={form.principal} 
                            onChange={(e) => setForm({...form, principal: e.target.value})}
                        >

                            <option value={""}>Ninguno</option>

                            {PRINCIPALES.map((p) => (

                                <option key={p} value={p}>{capitalizar(p)}</option>

                            ))}

                        </select>

                    </label>

                </>

            )}

            <label>

                Picante:

                <select
                    value={form.picante}
                    required
                    onChange={(e) => setForm({ ...form, picante: e.target.value })}
                >

                    <option value="opcional">Opcional</option>
                    <option value="si">Sí</option>
                    <option value="no">No</option>

                </select>

            </label>

            <EditorIngredientes
            
                ingredientes = {form.ingredientes}
                alCambiar = {(lista) => setForm({ ...form, ingredientes: lista })}
            
            />

            <button type="submit">Crear receta</button>

        </form>

    )

}

export default FormReceta;
