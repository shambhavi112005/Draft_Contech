import { useState } from "react";
import "./SignupModal.css";

function SignupModal({ closeModal, openLogin }) {
  const [form, setForm] = useState({
    name: "",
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

    // We'll connect this to FastAPI later.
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

        <h2>Create your account</h2>

        <p className="subtitle">
          Start using ConTech Intelligence
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />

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
            Create Account
          </button>

        </form>

        <p className="bottom-text">
          Already have an account?{" "}
          <span onClick={openLogin}>
            Log In
          </span>
        </p>

      </div>

    </div>
  );
}

export default SignupModal;