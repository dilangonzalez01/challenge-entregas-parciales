import { useEffect, useState } from "react";
import { onValue, push, ref, remove, set } from "firebase/database";
import { db } from "../firebase/config";

const TASKS_PATH = "tasks";

export function useFirebaseTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const tasksRef = ref(db, TASKS_PATH);

    const unsubscribe = onValue(
      tasksRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const rawData = snapshot.val();
          const parsedTasks = Object.entries(rawData).map(([id, value]) => ({
            id,
            title: value.title || "",
            done: Boolean(value.done),
            createdAt: value.createdAt || "",
            updatedAt: value.updatedAt || "",
          }));
          setTasks(parsedTasks);
        } else {
          setTasks([]);
        }
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const addTask = async (title) => {
    const cleanTitle = title.trim();
    if (!cleanTitle) return { ok: false, message: "El título no puede estar vacío." };

    setError(null);
    try {
      const now = new Date().toISOString();
      await push(ref(db, TASKS_PATH), {
        title: cleanTitle,
        done: false,
        createdAt: now,
        updatedAt: now,
      });
      return { ok: true };
    } catch (err) {
      setError(err.message);
      return { ok: false, message: err.message };
    }
  };

  const updateTask = async (id, newTitle) => {
    const cleanTitle = newTitle.trim();
    if (!id || !cleanTitle) {
      return { ok: false, message: "El título de la tarea es obligatorio." };
    }

    const currentTask = tasks.find((item) => item.id === id);
    if (!currentTask) {
      return { ok: false, message: "Tarea no encontrada." };
    }

    setError(null);
    try {
      await set(ref(db, `${TASKS_PATH}/${id}`), {
        title: cleanTitle,
        done: currentTask.done,
        createdAt: currentTask.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      return { ok: true };
    } catch (err) {
      setError(err.message);
      return { ok: false, message: err.message };
    }
  };

  const toggleTaskDone = async (id) => {
    const currentTask = tasks.find((item) => item.id === id);
    if (!currentTask) return { ok: false, message: "Tarea no encontrada." };

    setError(null);
    try {
      await set(ref(db, `${TASKS_PATH}/${id}`), {
        title: currentTask.title,
        done: !currentTask.done,
        createdAt: currentTask.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      return { ok: true };
    } catch (err) {
      setError(err.message);
      return { ok: false, message: err.message };
    }
  };

  const deleteTask = async (id) => {
    if (!id) return { ok: false, message: "ID de tarea inválido." };

    setError(null);
    try {
      await remove(ref(db, `${TASKS_PATH}/${id}`));
      return { ok: true };
    } catch (err) {
      setError(err.message);
      return { ok: false, message: err.message };
    }
  };

  return {
    tasks,
    loading,
    error,
    addTask,
    updateTask,
    toggleTaskDone,
    deleteTask,
  };
}