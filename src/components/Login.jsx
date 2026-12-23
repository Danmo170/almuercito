import { useState } from "react";
import { supabase } from "../utils/supabase";

function Login() {

    const [correo, setCorreo] = useState("");
    const [mensaje, setMensaje] = useState("");

    async function enviarEnlace(e) {

        e.preventDefault();

        const { error } = await supabase.auth.signInWithOtp({

            email: correo,
            options: { shouldCreateUser: false }

        });

        if (error) {

            setMensaje(error.message);

        } else {

            setMensaje("Revisa tu correo");

        }



    }

    return (

        <form onSubmit={enviarEnlace}>

            <label>

                Correo:
            
                <input 

                    type="email" 
                    required
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}

                />

            </label>

            <button type="submit"> Subir formulario </button>

            <p>{mensaje}</p>

        </form>

    )

}

export default Login;
