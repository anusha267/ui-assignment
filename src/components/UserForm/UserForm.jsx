import { useState, useEffect } from "react";
import { validateUser } from "../../utils/validation";
import { sanitizeInput } from "../../utils/sanitize";
import "./UserForm.css";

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
      setTimeout(() => {
        document.getElementById("firstName")?.focus();
      }, 0);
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

    const sanitizedForm = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [
        key,
        sanitizeInput(value),
      ])
    );

    onSubmit(sanitizedForm);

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
    <form className="user-form" onSubmit={handleSubmit}>
        <h2>{isEditMode ? "Edit User" : "Add User"}</h2>

        <hr />
        <div className="user-form__field">
          <label htmlFor="firstName">First Name</label>
          <input
            id="firstName"
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            aria-invalid={!!errors.firstName}
            aria-describedby={
              errors.firstName ? "firstName-error" : undefined
            }
          />
          {errors.firstName && (
            <p id="firstName-error" role="alert" className="user-form__error">
              {errors.firstName}
            </p>
          )}
        </div>

        <div className="user-form__field">
          <label htmlFor="lastName">Last Name</label>
          <input
            id="lastName"
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            aria-invalid={!!errors.lastName}
            aria-describedby={errors.lastName ? "lastName-error" : undefined}
          />
          {errors.lastName && (
            <p id="lastName-error" role="alert" className="user-form__error">
              {errors.lastName}
            </p>
          )}
        </div>

        <div className="user-form__field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" role="alert" className="user-form__error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="user-form__field">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="disabled">Disabled</option>
          </select>
        </div>

        <button
          type="submit"
          aria-label={isEditMode ? "Edit user" : "Add user"}
        >
          {isEditMode ? "Edit" : "Add"}
        </button>
    </form>
  );
}

export default UserForm;