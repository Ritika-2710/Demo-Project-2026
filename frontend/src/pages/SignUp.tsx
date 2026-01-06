import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import React from "react";
import { signup } from "../api";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const submit = async () => {
    await signup(form);
    alert("Signup successful. Please login.");
    navigate("/login");
  };

  return (
    <>
      <h2>Signup</h2>
      <input
        placeholder="Name"
        onChange={e => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Email"
        onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="password"
        placeholder="Password"
        onChange={e => setForm({ ...form, password: e.target.value })}
      />
      <button onClick={submit}>Signup</button>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </>
  );
}
