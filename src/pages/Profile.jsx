import React from "react";

function Profile({ authUser, setAuthUser }) {
  const handleLogout = () => {
    setAuthUser(null);
  };

  return (
    <div>
      <h1>Bienvenido {authUser.fullName}</h1>

      <button onClick={handleLogout}>
        Cerrar sesión
      </button>
    </div>
  );
}

export default Profile;