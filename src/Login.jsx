import { useState } from "react";

function Login({ onLogin }) {
  const [name, setName] = useState("");

  const handleSubmit = () => {
    if (name.trim() !== "") {
      onLogin(name);
    }
  };

  return (
    <div className="box">
      <h2>Sign In</h2>

      <label>Username:</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleSubmit}>Log In</button>
    </div>
  );
}

export default Login;