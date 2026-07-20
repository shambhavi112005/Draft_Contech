import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signupUser } from "../../services/authService";
import "./SignupForm.css";

function SignupForm() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name:"",
        email:"",
        password:""
    });

    const [error,setError] = useState("");

    const handleChange=(e)=>{

        setForm({
            ...form,
            [e.target.name]:e.target.value
        });

    }

    const handleSubmit=async(e)=>{

        e.preventDefault();

        try{

            await signupUser(form);

            navigate("/login");

        }

        catch{

            setError("Unable to create account");

        }

    }

    return(

        <div className="auth-page">

            <form
                className="auth-card"
                onSubmit={handleSubmit}
            >

                <h2>Create Account</h2>

                {error && <p className="error">{error}</p>}

                <input
                    name="name"
                    placeholder="Full Name"
                    onChange={handleChange}
                    required
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    onChange={handleChange}
                    required
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    onChange={handleChange}
                    required
                />

                <button type="submit">

                    Sign Up

                </button>

            </form>

        </div>

    )

}

export default SignupForm;