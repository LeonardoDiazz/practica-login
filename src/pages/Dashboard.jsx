import { users } from "../data/users";

const Dashboard = ({ authUser, setAuthUser }) => {
  const handleLogout = () => {
    setAuthUser(null);
  };

  return (
    <div className="container">
      <h1>Bienvenido {authUser.fullName} (Admin)</h1>

      <table>
        <thead>
          <tr>
            <th>User</th>
            <th>Nombre</th>
            <th>Rol</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <tr key={index}>
              <td>{user.user}</td>
              <td>{user.fullName}</td>
              <td>{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={handleLogout}>
        Cerrar sesión
      </button>
    </div>
  );
};

export default Dashboard;