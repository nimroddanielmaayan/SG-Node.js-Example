import { useEffect, useState } from 'react';

async function api(path, options = {}) {
  const res = await fetch(`/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.status === 204 ? null : res.json();
}

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api('/todos')
      .then(setTodos)
      .catch(() => setError('Could not reach the server.'));
  }, []);

  async function addTodo(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    try {
      const todo = await api('/todos', {
        method: 'POST',
        body: JSON.stringify({ text: trimmed }),
      });
      setTodos((prev) => [...prev, todo]);
      setText('');
      setError('');
    } catch {
      setError('Could not add the to-do.');
    }
  }

  async function toggleTodo(todo) {
    try {
      const updated = await api(`/todos/${todo.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ done: !todo.done }),
      });
      setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch {
      setError('Could not update the to-do.');
    }
  }

  async function deleteTodo(id) {
    try {
      await api(`/todos/${id}`, { method: 'DELETE' });
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch {
      setError('Could not delete the to-do.');
    }
  }

  const left = todos.filter((t) => !t.done).length;

  return (
    <main className="app">
      <h1>To-Do</h1>

      <form onSubmit={addTodo} className="add-form">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs doing?"
          aria-label="New to-do"
        />
        <button type="submit">Add</button>
      </form>

      {error && <p className="error">{error}</p>}

      <ul className="list">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.done ? 'done' : ''}>
            <label>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo)}
              />
              <span>{todo.text}</span>
            </label>
            <button
              className="delete"
              onClick={() => deleteTodo(todo.id)}
              aria-label={`Delete ${todo.text}`}
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      <p className="footer">
        {todos.length === 0 ? 'Nothing here yet.' : `${left} left`}
      </p>
      <p className="note">
        Stored in server memory. It resets when the server restarts.
      </p>
    </main>
  );
}
