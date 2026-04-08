import { useState } from "react";
import UserForm from "./components/UserForm/UserForm";
import UserList from "./components/UserList/UserList";
import { initialUsers } from "./constants/users";
import "./styles/global.css";

function App() {
  const [users, setUsers] = useState(initialUsers);
  const [editingUser, setEditingUser] = useState(null);

  // Add user
  const handleAddUser = (user) => {
    const newUser = {
      ...user,
      id: Date.now(),
      created: new Date(),
      updated: undefined,
    };

    setUsers((prev) => [...prev, newUser]);
  };

  // Update user
  const handleUpdateUser = (updatedUser) => {
    const updatedList = users.map((user) =>
      user.id === updatedUser.id
        ? { ...updatedUser, updated: new Date() }
        : user
    );

    setUsers(updatedList);
    setEditingUser(null);
  };

  // Delete user
  const handleDeleteUser = (id) => {
    const filtered = users.filter((user) => user.id !== id);
    setUsers(filtered);

    // If deleting the currently editing user
    if (editingUser?.id === id) {
      setEditingUser(null);
    }
  };

  return (
    <div className="container">
      <div className="left-panel">
        <UserForm
          onSubmit={editingUser ? handleUpdateUser : handleAddUser}
          editingUser={editingUser}
        />
      </div>

      <div className="right-panel">
        <UserList
          users={users}
          onEdit={setEditingUser}
          onDelete={handleDeleteUser}
        />
      </div>
    </div>
  );
}

export default App;