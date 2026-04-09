import UserForm from "./components/UserForm/UserForm";
import UserList from "./components/UserList/UserList";
import "./App.css";
import { useUsers } from "./hooks/useUsers";

function App() {
  const {
    users,
    editingUser,
    setEditingUser,
    addUser,
    updateUser,
    deleteUser,
  } = useUsers();

  return (
    <main className="app-container">
      <section className="panel" aria-labelledby="form-heading">
        <UserForm
          onSubmit={editingUser ? updateUser : addUser}
          editingUser={editingUser}
        />
      </section>

      <section className="panel" aria-labelledby="user-list-heading">
        <UserList
          users={users}
          onEdit={setEditingUser}
          onDelete={deleteUser}
        />
      </section>
    </main>
  );
}

export default App;