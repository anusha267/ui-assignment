import { useState, useEffect } from "react";
import { validateUser } from "../../utils/validation";

function UserForm({ onSubmit, editingUser }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    status: "active",
  });

  const [errors, setErrors] = useState({});

  const isEditMode = Boolean(editingUser);
  const isDisabledUser = editingUser?.status === "disabled";

  useEffect(() => {
    if (editingUser) {
      setForm(editingUser);
    } else {
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        status: "active",
      });
    }
  }, [editingUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateUser(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit(form);

    if (!isEditMode) {
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        status: "active",
      });
    }

    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{isEditMode ? "Edit User" : "Add User"}</h2>

      <input
        name="firstName"
        placeholder="First Name"
        value={form.firstName}
        onChange={handleChange}
        disabled={isDisabledUser}
      />
      {errors.firstName && <p>{errors.firstName}</p>}

      <input
        name="lastName"
        placeholder="Last Name"
        value={form.lastName}
        onChange={handleChange}
        disabled={isDisabledUser}
      />
      {errors.lastName && <p>{errors.lastName}</p>}

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        disabled={isDisabledUser}
      />
      {errors.email && <p>{errors.email}</p>}

      <select
        name="status"
        value={form.status}
        onChange={handleChange}
        disabled={isDisabledUser}
      >
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
        <option value="disabled">Disabled</option>
      </select>

      <button type="submit" disabled={isDisabledUser}>
        {isEditMode ? "Edit" : "Add"}
      </button>
    </form>
  );
}

export default UserForm;