import React, { useState } from "react";

function AddPasswordForm({ onAdd }) {
  const [site, setSite] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!site || !username || !password) return;
    onAdd(site, username, password);
    setSite("");
    setUsername("");
    setPassword("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px" }}>
      <input
        type="text"
        placeholder="Website"
        value={site}
        onChange={(e) => setSite(e.target.value)}
      />
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddPasswordForm;
