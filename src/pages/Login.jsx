import { useState } from "react";
import { users } from "../data/users";
import Input from "../components/Input";
import Button from "../components/Button";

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

  <Input
    type="text"
    placeholder="Usuario"
    value={username}
    onChange={(e) => setUsername(e.target.value)}
  />

  <Input
    type="password"
    placeholder="Contraseña"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />


    <Button 
  variant="primary"
  text="Iniciar sesión"
  type="submit"
/>

  <Button text="Iniciar sesión" onClick={handleLogin} />
</div>
  );
};

export default Login;
