import "./UserCard.css";


function UserCard({ user, selectedUser, setSelectedUser }) {
    return (
        <div
            className="user-card"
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