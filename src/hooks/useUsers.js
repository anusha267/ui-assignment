import { useState } from "react";
import { initialUsers } from "../constants/users";

export function useUsers() {
  const [users, setUsers] = useState(initialUsers);
  const [editingUser, setEditingUser] = useState(null);

  const addUser = (user) => {
    const newUser = {
      ...user,
      id: Date.now(),
      created: new Date(),
      updated: undefined,
    };

    setUsers((prev) => [...prev, newUser]);
  };

  const updateUser = (updatedUser) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === updatedUser.id
          ? { ...updatedUser, updated: new Date() }
          : u
      )
    );
    setEditingUser(null);
  };

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));

    if (editingUser?.id === id) {
      setEditingUser(null);
    }
  };

  return {
    users,
    editingUser,
    setEditingUser,
    addUser,
    updateUser,
    deleteUser,
  };
}