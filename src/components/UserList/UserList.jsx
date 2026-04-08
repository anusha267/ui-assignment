import UserItem from "../UserItem/UserItem";

function UserList({ users, onEdit, onDelete }) {
  if (!users || users.length === 0) {
    return <p>No users found</p>;
  }

  return (
    <div>
      <h2>User List</h2>

      {users.map((user) => (
        <UserItem
          key={user.id}
          user={user}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default UserList;