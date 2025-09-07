import React, { useState } from "react";
import "./styling/SignUp.css";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";
import bcrypt from "bcryptjs";

function SignUp({ onSwitchToLogin }) {
  const [form, setForm] = useState({
    name: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  // const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
  setError("");
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    try {
      // Hash password before storing in Firestore (optional)
      const hashedPassword = bcrypt.hashSync(form.password, 10);
      await createUserWithEmailAndPassword(auth, form.email, form.password);
      await setDoc(doc(db, "users", form.email), {
        name: form.name,
        lastName: form.lastName,
        email: form.email,
        password: hashedPassword
      });
  alert("Registration successful! Please login.");
  onSwitchToLogin();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="signup-container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSignUp} autoComplete="off">
        <input name="name" placeholder="First Name" value={form.name} onChange={handleChange} required autoComplete="off" />
        <input name="lastName" placeholder="Last Name" value={form.lastName} onChange={handleChange} required autoComplete="off" />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required autoComplete="new-email" />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required autoComplete="new-password" />
        <input name="confirmPassword" type="password" placeholder="Confirm Password" value={form.confirmPassword} onChange={handleChange} required autoComplete="new-password" />
        <button type="submit">Create</button>
      </form>
      

     <button style={{marginTop: "1rem", backgroundColor:"gray"}} onClick={onSwitchToLogin}>Login</button>
    </div>
  );
}

export default SignUp;
