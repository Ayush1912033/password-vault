import React from "react";

function Header() {
  return (
    <header style={{
      backgroundColor: "#1e1e1e",
      padding: "10px 20px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      <h1>Password Vault</h1>
      <nav>
        <button>Login</button>
        <button style={{ marginLeft: "10px" }}>Register</button>
      </nav>
    </header>
  );
}

export default Header;
