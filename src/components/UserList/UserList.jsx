import UserItem from '../UserItem/UserItem';
import './UserList.css';

function UserList({ users, onEdit, onDelete }) {
  if (!users || users.length === 0) {
    return (
      <p className="user-list__empty" role="status">
        No users found
      </p>
    );
  }

  return (
    <section className="user-list" aria-labelledby="user-list-heading">
      <h2 id="user-list-heading">User List</h2>

      <ul className="user-list__items">
        {users.map((user) => (
          <UserItem
            key={user.id}
            user={user}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </section>
  );
}

export default UserList;
