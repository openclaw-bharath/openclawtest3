import React, { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { todoAPI } from "./services/api";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingTodo, setEditingTodo] = useState(null);

  // Fetch todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await todoAPI.getAllTodos();
      setTodos(response.data || []);
    } catch (err) {
      setError("Failed to fetch todos");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (todoData) => {
    try {
      setError(null);
      if (editingTodo) {
        const response = await todoAPI.updateTodo(editingTodo.id, todoData);
        setTodos(todos.map((t) => (t.id === editingTodo.id ? response.data : t)));
        setEditingTodo(null);
      } else {
        const response = await todoAPI.createTodo(
          todoData.title,
          todoData.description
        );
        setTodos([...todos, response.data]);
      }
    } catch (err) {
      setError("Failed to save todo");
      console.error(err);
    }
  };

  const handleToggleTodo = async (id) => {
    try {
      setError(null);
      const response = await todoAPI.toggleTodo(id);
      setTodos(todos.map((t) => (t.id === id ? response.data : t)));
    } catch (err) {
      setError("Failed to toggle todo");
      console.error(err);
    }
  };

  const handleDeleteTodo = async (id) => {
    if (window.confirm("Are you sure you want to delete this todo?")) {
      try {
        setError(null);
        await todoAPI.deleteTodo(id);
        setTodos(todos.filter((t) => t.id !== id));
      } catch (err) {
        setError("Failed to delete todo");
        console.error(err);
      }
    }
  };

  const handleEditTodo = (todo) => {
    setEditingTodo(todo);
  };

  const handleCancel = () => {
    setEditingTodo(null);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📝 My Todo App</h1>
        <p>A MERN Stack Todo Application</p>
      </header>

      <main className="app-main">
        {error && <div className="error-message">{error}</div>}

        <div className="app-content">
          <section className="form-section">
            <h2>{editingTodo ? "Edit Todo" : "Add New Todo"}</h2>
            <TodoForm
              onSubmit={handleAddTodo}
              editingTodo={editingTodo}
              onCancel={handleCancel}
            />
          </section>

          <section className="list-section">
            <h2>Your Todos</h2>
            {loading ? (
              <div className="loading">Loading todos...</div>
            ) : (
              <TodoList
                todos={todos}
                onToggle={handleToggleTodo}
                onDelete={handleDeleteTodo}
                onEdit={handleEditTodo}
              />
            )}
          </section>
        </div>
      </main>

      <footer className="app-footer">
        <p>Built with React, Vite, and Express.js</p>
      </footer>
    </div>
  );
}

export default App;
