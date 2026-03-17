import './App.css';
import { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import Input from './Input';
import List from './List';

function App() {
  const [todo, setTodo] = useState('');
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [now, setNow] = useState(new Date());
  const prevProgressRef = useRef(0);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));

    const completed = todos.filter(t => t.completed).length;
    const progress = todos.length === 0 ? 0 : Math.round((completed / todos.length) * 100);

    if (progress === 100 && prevProgressRef.current !== 100 && todos.length > 0) {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#5a8a72', '#6b7fa8', '#d97706', '#f5f5f7'],
      });
    }

    prevProgressRef.current = progress;
  }, [todos]);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date) =>
    date.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  const formatTime = (date) =>
    date.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
    });

  const addTodo = () => {
    if (todo.trim() === '') return;
    setTodos([...todos, { id: Date.now(), text: todo.trim(), completed: false, priority: null }]);
    setTodo('');
  };

  const complete = (id) =>
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

  const remove = (id) =>
    setTodos(todos.filter(t => t.id !== id));

  const edit = (id, newText) =>
    setTodos(todos.map(t => t.id === id ? { ...t, text: newText } : t));

  const setPriority = (id, priority) =>
    setTodos(todos.map(t => t.id === id ? { ...t, priority } : t));

  const reorder = (newTodos) => setTodos(newTodos);

  const remaining = todos.filter(t => !t.completed).length;
  const completed = todos.filter(t => t.completed).length;
  const progress = todos.length === 0 ? 0 : Math.round((completed / todos.length) * 100);

  return (
    <div className="app-wrapper">
      <div className="fog-layer fog-1" />
      <div className="fog-layer fog-2" />
      <div className="app-content">
        <div className="app-card">
          <div className="app-header">
            <div className="header-top">
              <span className="header-label">MY TASKS</span>
              <span className="header-count">{remaining} remaining</span>
            </div>
            <h1 className="header-title">Today's List</h1>
            <p className="header-date">{formatDate(now)} · {formatTime(now)}</p>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${progress}%`,
                  background: progress === 100 ? '#5a8a72' : 'var(--accent)',
                }}
              />
            </div>
          </div>

          <Input todo={todo} setTodo={setTodo} addTodo={addTodo} />

          <List
            todos={todos}
            complete={complete}
            remove={remove}
            edit={edit}
            setPriority={setPriority}
            reorder={reorder}
          />

          <div className="app-footer">
            <span>{todos.length} {todos.length === 1 ? 'task' : 'tasks'} total</span>
            <button
  className="clear-btn"
  onClick={() => setTodos(todos.filter(t => !t.completed))}
  title="Delete completed"
>
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
</button>

          </div>
        </div>

        <div className="site-footer">
          <img src="/signature.png" alt="Marika Lundell" className="signature-img" />
          <a
            href="https://github.com/marikalundells"
            target="_blank"
            rel="noreferrer"
            className="site-footer-link"
          >
            @marikalundells
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;
