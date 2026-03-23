import { useState } from "react";
import Login from "./Login";
import Home from "./Home";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (name) => {
    setUsername(name);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
  };

  return (
    <div>
      <h1 className="title">Web Technology Lab - Exp 8</h1>

      {/* ✅ THIS centers everything */}
      <div className="container">
        {isLoggedIn ? (
          <Home username={username} onLogout={handleLogout} />
        ) : (
          <Login onLogin={handleLogin} />
        )}
      </div>
    </div>
  );
}

export default App;