import React from "react";
import Login from "../components/LoginForm";
import Signup from "../components/SignupForm";
import PasswordGenerator from "../components/PasswordGenerator";

export default function Home() {
  return (
    <div style={{ backgroundColor: "#121212", color: "white", minHeight: "100vh", padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>🔐 Password Vault</h1>
      <div style={{ display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: "20px", marginTop: "20px" }}>
        <div style={{ flex: "1", minWidth: "300px", background: "#1e1e1e", padding: "20px", borderRadius: "8px" }}>
          <h2>Login</h2>
          <Login />
        </div>
        <div style={{ flex: "1", minWidth: "300px", background: "#1e1e1e", padding: "20px", borderRadius: "8px" }}>
          <h2>Sign Up</h2>
          <Signup />
        </div>
        <div style={{ flex: "1", minWidth: "300px", background: "#1e1e1e", padding: "20px", borderRadius: "8px" }}>
          <h2>Password Generator</h2>
          <PasswordGenerator />
        </div>
      </div>
    </div>
  );
}
