import { useState } from "react";
import { users } from "../data/users";

const Login = ({ setAuthUser }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const foundUser = users.find(
      (u) => u.user === username && u.password === password
    );

    if (foundUser) {
      setAuthUser(foundUser);
    } else {
      alert("Credenciales incorrectas");
    }
  };

  return (
<div className="login-container">
  <h2>Login</h2>

  <input
    type="text"
    placeholder="Usuario"
    onChange={(e) => setUsername(e.target.value)}
  />

  <input
    type="password"
    placeholder="Contraseña"
    onChange={(e) => setPassword(e.target.value)}
  />

  <button onClick={handleLogin}>
    Entrar
  </button>
</div>
  );
};

export default Login;
