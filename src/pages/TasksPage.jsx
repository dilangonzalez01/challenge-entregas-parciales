// src/pages/TasksPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTasks } from "../context/TasksContext";

export function TasksPage() {
  const { user, logout } = useAuth();
  const { tasks, loading, error, addTask, updateTask, toggleTaskDone, deleteTask } = useTasks();
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const navigate = useNavigate();

  const handleCreate = async (e) => {
    e.preventDefault();
    const res = await addTask(title);
    if (res.ok) setTitle("");
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditingTitle(task.title);
  };

  const handleSaveEdit = async (id) => {
    const res = await updateTask(id, editingTitle);
    if (res.ok) {
      setEditingId(null);
      setEditingTitle("");
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="container py-4" style={{ maxWidth: "720px" }}>
      <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
        <div>
          <h2 className="mb-0">Mis Tareas</h2>
          <small className="text-muted">Sesión: {user?.email}</small>
        </div>
        <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <form onSubmit={handleCreate} className="d-flex gap-2 mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Nueva tarea..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary">
          Agregar
        </button>
      </form>

      {error && <div className="alert alert-danger">{error}</div>}
      {loading && <p className="text-muted">Cargando tareas...</p>}

      <div className="d-flex flex-column gap-2">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="card task-card p-3 d-flex flex-row justify-content-between align-items-center gap-2"
          >
            {editingId === task.id ? (
              <div className="d-flex gap-2 flex-grow-1">
                <input
                  type="text"
                  className="form-control form-control-sm"
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                />
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => handleSaveEdit(task.id)}
                >
                  Guardar
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setEditingId(null)}
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <>
                <div className="d-flex align-items-center gap-2">
                  <input
                    type="checkbox"
                    className="form-check-input mt-0"
                    checked={task.done}
                    onChange={() => toggleTaskDone(task.id)}
                  />
                  <span className={task.done ? "task-card__title--done" : ""}>
                    {task.title}
                  </span>
                </div>
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => startEdit(task)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => deleteTask(task.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}