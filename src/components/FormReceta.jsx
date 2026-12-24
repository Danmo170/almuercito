import { useState } from "react";

const VALORES_INICIALES = { nombre: "", principal: "", picante: "no" };

function FormReceta({ alGuardar }) {

    const [form, setForm] = useState(VALORES_INICIALES);

    async function guardar(e) {

        e.preventDefault();

        const ok = await alGuardar({ ...form, principal: form.principal || null });

        if (ok) {

            setForm(VALORES_INICIALES);

        }

    }

    return (

        <form onSubmit={guardar}>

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

                <input 
                    value={form.principal} 
                    onChange={(e) => setForm({ ...form, principal: e.target.value })}
                />

            </label>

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

            <button type="submit">Crear receta</button>

        </form>

    )

}

export default FormReceta;
