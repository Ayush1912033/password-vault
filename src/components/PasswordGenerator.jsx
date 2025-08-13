import { useState } from "react";

export default function PasswordGenerator() {
  const [length, setLength] = useState(12);
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    let pass = "";
    for (let i = 0; i < length; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(pass);
  };

  return (
    <div className="password-generator">
      <h2>Password Generator</h2>
      <input type="number" min="6" max="30" value={length}
        onChange={(e) => setLength(e.target.value)} />
      <button onClick={generatePassword}>Generate</button>
      {password && <p className="generated-pass">{password}</p>}
    </div>
  );
}
