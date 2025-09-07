import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styling/Login.css";
import { auth, db } from "../firebase";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { getDoc, doc } from "firebase/firestore";

function Login({ onLoginSuccess, onLogout, isLoggedIn, onSwitchToSignUp }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Optionally, fetch user details from Firestore
      const userDoc = await getDoc(doc(db, "users", email));
      if (userDoc.exists()) {
        onLoginSuccess && onLoginSuccess(email);
        navigate("/");
      } else {
        setError("User details not found in database.");
      }
    } catch (err) {
      setError("Invalid email or password.");
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setEmail("");
      setPassword("");
      setError("");
      onLogout && onLogout();
      alert("Signed out successfully.");
      window.location.reload();
    } catch (err) {
      setError("Sign out failed.");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin} autoComplete="off">
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="off" />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required autoComplete="new-password" />
        {!isLoggedIn && (
          <button type="submit">Login</button>
        )}
        {isLoggedIn && (
          <button type="button" style={{marginLeft: "1rem", backgroundColor:"red", color: "white"}} onClick={handleSignOut}>Logout</button>
        )}
      </form>
      <button style={{marginTop: "1rem", backgroundColor:"gray"}} onClick={onSwitchToSignUp}>Sign Up</button>
    </div>
  );
}

export default Login;
