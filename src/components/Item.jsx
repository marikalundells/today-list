import { useState } from 'react';

const PRIORITIES = [null, 'low', 'medium', 'high'];
const PRIORITY_COLORS = {
  low: '#6b7fa8',
  medium: '#d97706',
  high: '#dc2626',
};

function Item({ todo, complete, remove, edit, setPriority, dragHandleProps }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const saveEdit = () => {
    if (editText.trim()) edit(todo.id, editText.trim());
    setIsEditing(false);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') saveEdit();
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const cyclePriority = (e) => {
    e.stopPropagation();
    const current = PRIORITIES.indexOf(todo.priority ?? null);
    setPriority(todo.id, PRIORITIES[(current + 1) % PRIORITIES.length]);
  };

  return (
    <li
      className={`item ${todo.completed ? 'item--done' : ''}`}
      style={{ borderLeft: `3px solid ${todo.priority ? PRIORITY_COLORS[todo.priority] : 'transparent'}` }}
    >
      <span className="drag-handle" {...dragHandleProps}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
          <circle cx="4" cy="2" r="1" />
          <circle cx="8" cy="2" r="1" />
          <circle cx="4" cy="6" r="1" />
          <circle cx="8" cy="6" r="1" />
          <circle cx="4" cy="10" r="1" />
          <circle cx="8" cy="10" r="1" />
        </svg>
      </span>

      <button
        className={`checkbox ${todo.completed ? 'checkbox--checked' : ''}`}
        onClick={(e) => { e.stopPropagation(); complete(todo.id); }}
      >
        {todo.completed && (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </button>

      {isEditing ? (
        <input
          className="item-edit-input"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKey}
          onBlur={saveEdit}
          autoFocus
        />
      ) : (
        <span className="item-text">{todo.text}</span>
      )}

      <div className="item-actions">
        <button
          className={`action-btn flag-btn ${todo.priority ? 'flag-btn--active' : ''}`}
          onClick={cyclePriority}
          style={{ color: todo.priority ? PRIORITY_COLORS[todo.priority] : '' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill={todo.priority ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
            <line x1="4" y1="22" x2="4" y2="15" />
          </svg>
        </button>
        {!todo.completed && (
          <button
            className="action-btn edit-btn"
            onClick={(e) => { e.stopPropagation(); setIsEditing(true); }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
        )}
        <button
          className="action-btn delete-btn"
          onClick={(e) => { e.stopPropagation(); remove(todo.id); }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </button>
      </div>
    </li>
  );
}

export default Item;
