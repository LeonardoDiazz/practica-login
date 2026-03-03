const Profile = ({ authUser }) => {
  return (
    <div>
      <h1>Bienvenido {authUser.fullName}</h1>
    </div>
  );
};
<button onClick={() => window.location.reload()}>
  Cerrar sesión
</button>

export default Profile;