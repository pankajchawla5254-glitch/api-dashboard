function UserCard({ user, selectedUser, setSelectedUser }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        marginBottom: "10px",
        cursor: "pointer",
      }}
      onClick={() =>
        setSelectedUser(selectedUser === user.id ? null : user.id)
      }
    >
      <h3>{user.name}</h3>
      <p>{user.email}</p>

      {selectedUser === user.id && (
        <p>
          City: {user.address.city}
        </p>
      )}
    </div>
  );
}

export default UserCard;