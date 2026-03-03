import React from "react";

function Tabla({ users }) {
  return (
    <table border="1">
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
  );
}

export default Tabla;