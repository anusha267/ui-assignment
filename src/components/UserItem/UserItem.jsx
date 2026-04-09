import './UserItem.css';
import { toTitleCase } from '../../utils/stringUtils';

function UserItem({ user, onEdit, onDelete }) {
  const { id, firstName, lastName, email, status, created, updated } = user;

  const getStatusIcon = () => {
    switch (status) {
      case 'active':
        return '✅';
      case 'inactive':
        return '🔴';
      case 'disabled':
        return '❌';
      default:
        return '';
    }
  };

  return (
    <li className="user-item">
      <div className="user-item__info">
        <span className="user-item__name" id={`user-${id}`}>
          {firstName} {lastName}
        </span>

        <span className="user-item__email">
          &lt;<a href={`mailto:${email}`}>{email}</a>&gt;
        </span>

        <span
          className="user-item__status"
          aria-label={`User status: ${status}`}
        >
          {getStatusIcon()} {toTitleCase(status)}
        </span>

        <span className="user-item__created">
          Created: {new Date(user.created).toLocaleDateString()}
        </span>

        {user.updated && (
          <span className="user-item__updated">
            Updated: {new Date(user.updated).toLocaleDateString()}
          </span>
        )}
      </div>

      <div className="user-item__actions">
        <button
          className="user-item__button"
          onClick={() => onDelete(id)}
          aria-label={`Delete ${firstName} ${lastName}`}
        >
          🗑
        </button>

        <button
          className="user-item__button"
          onClick={() => onEdit(user)}
          aria-label={`Edit ${firstName} ${lastName}`}
        >
          ✏️
        </button>
      </div>
    </li>
  );
}

export default UserItem;
