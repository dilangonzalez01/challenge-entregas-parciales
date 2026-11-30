import { createContext, useContext } from "react";
import { useFirebaseTasks } from "../hooks/useFirebaseTasks";

const TasksContext = createContext(null);

export function TasksProvider({ children }) {
  const tasksState = useFirebaseTasks();

  return (
    <TasksContext.Provider value={tasksState}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error("useTasks debe usarse dentro de un TasksProvider");
  }
  return context;
}