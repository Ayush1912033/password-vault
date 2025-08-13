import React from "react";

function VaultItem({ site, username, password }) {
  return (
    <div style={{
      backgroundColor: "#1e1e1e",
      padding: "15px",
      marginBottom: "10px",
      borderRadius: "8px"
    }}>
      <h3>{site}</h3>
      <p>Username: {username}</p>
      <p>Password: {password}</p>
    </div>
  );
}

export default VaultItem;
