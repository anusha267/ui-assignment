function UserItem({ user, onEdit, onDelete }) {
  const { id, firstName, lastName, email, status } = user;

  const isDisabled = status === "disabled";

  const getStatusIcon = () => {
    switch (status) {
      case "active":
        return "🟢";
      case "inactive":
        return "🟡";
      case "disabled":
        return "🔴";
      default:
        return "";
    }
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
      <div>
        <strong>
          {firstName} {lastName}
        </strong>
      </div>

      <div>{email}</div>

      <div>
        {getStatusIcon()} {status}
      </div>

      <div style={{ marginTop: "8px" }}>
        <button
          onClick={() => onEdit(user)}
          disabled={isDisabled}
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(id)}
          style={{ marginLeft: "8px" }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default UserItem;