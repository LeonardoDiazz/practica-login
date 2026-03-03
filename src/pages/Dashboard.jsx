import { users } from "../data/users";
import Tabla from "../components/Tabla";

const Dashboard = ({ authUser, setAuthUser }) => {
  const handleLogout = () => {
    setAuthUser(null);
  };

  return (
    <div className="container">
      <h1>Bienvenido {authUser.fullName} (Admin)</h1>

      <Tabla users={users} />

      <Button 
        text="Cerrar sesión"
        action={handleLogout}
      />
    </div>
  );
};

export default Dashboard;