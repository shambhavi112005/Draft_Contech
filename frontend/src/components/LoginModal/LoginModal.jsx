import { useState } from "react";
import "./LoginModal.css";

function LoginModal({ closeModal, openSignup }) {

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // FastAPI login will go here later
    console.log(form);
  };

  return (
    <div className="modal-overlay">

      <div className="modal-card">

        <button
          className="close-btn"
          onClick={closeModal}
        >
          ×
        </button>

        <h2>Welcome Back</h2>

        <p className="subtitle">
          Log in to ConTech Intelligence
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Work Email"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <button
            className="create-btn"
            type="submit"
          >
            Log In
          </button>

        </form>

        <p className="bottom-text">
          Don't have an account?{" "}
          <span onClick={openSignup}>
            Sign Up
          </span>
        </p>

      </div>

    </div>
  );
}

export default LoginModal;