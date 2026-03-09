import React, { createContext, useContext, useState, useCallback } from "react";

export interface Task {
  id: string;
  goalId: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: string;
  startDate: string;
  targetDate: string;
  status: "active" | "completed";
  createdAt: string;
}

interface GoalStore {
  goals: Goal[];
  tasks: Task[];
  addGoal: (goal: Omit<Goal, "id" | "createdAt">) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  addTask: (task: Omit<Task, "id" | "createdAt">) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  getGoalProgress: (goalId: string) => number;
  getGoalTasks: (goalId: string) => Task[];
}

const GoalContext = createContext<GoalStore | null>(null);

const sampleGoals: Goal[] = [
  { id: "1", title: "Learn Python", description: "Master Python programming from basics to advanced", category: "Learning", startDate: "2026-03-01", targetDate: "2026-06-01", status: "active", createdAt: "2026-03-01" },
  { id: "2", title: "Exercise Daily", description: "Build a consistent workout routine", category: "Health", startDate: "2026-03-01", targetDate: "2026-04-01", status: "active", createdAt: "2026-03-01" },
  { id: "3", title: "Read 10 Books", description: "Read 10 books this quarter", category: "Personal", startDate: "2026-01-01", targetDate: "2026-03-31", status: "active", createdAt: "2026-01-01" },
];

const sampleTasks: Task[] = [
  { id: "t1", goalId: "1", title: "Watch Python tutorial", completed: true, createdAt: "2026-03-01" },
  { id: "t2", goalId: "1", title: "Practice loops & conditionals", completed: true, createdAt: "2026-03-02" },
  { id: "t3", goalId: "1", title: "Build a mini project", completed: false, createdAt: "2026-03-03" },
  { id: "t4", goalId: "1", title: "Read documentation", completed: false, createdAt: "2026-03-04" },
  { id: "t5", goalId: "1", title: "Complete exercises", completed: false, createdAt: "2026-03-05" },
  { id: "t6", goalId: "2", title: "Morning stretching", completed: true, createdAt: "2026-03-01" },
  { id: "t7", goalId: "2", title: "30 min cardio", completed: false, createdAt: "2026-03-02" },
  { id: "t8", goalId: "2", title: "Evening yoga", completed: true, createdAt: "2026-03-03" },
  { id: "t9", goalId: "3", title: "Finish 'Atomic Habits'", completed: true, createdAt: "2026-03-01" },
  { id: "t10", goalId: "3", title: "Start 'Deep Work'", completed: false, createdAt: "2026-03-02" },
];

export function GoalProvider({ children }: { children: React.ReactNode }) {
  const [goals, setGoals] = useState<Goal[]>(sampleGoals);
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);

  const addGoal = useCallback((goal: Omit<Goal, "id" | "createdAt">) => {
    setGoals(prev => [...prev, { ...goal, id: crypto.randomUUID(), createdAt: new Date().toISOString() }]);
  }, []);

  const updateGoal = useCallback((id: string, updates: Partial<Goal>) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, ...updates } : g));
  }, []);

  const deleteGoal = useCallback((id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
    setTasks(prev => prev.filter(t => t.goalId !== id));
  }, []);

  const addTask = useCallback((task: Omit<Task, "id" | "createdAt">) => {
    setTasks(prev => [...prev, { ...task, id: crypto.randomUUID(), createdAt: new Date().toISOString() }]);
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  }, []);

  const getGoalTasks = useCallback((goalId: string) => tasks.filter(t => t.goalId === goalId), [tasks]);

  const getGoalProgress = useCallback((goalId: string) => {
    const goalTasks = tasks.filter(t => t.goalId === goalId);
    if (goalTasks.length === 0) return 0;
    return Math.round((goalTasks.filter(t => t.completed).length / goalTasks.length) * 100);
  }, [tasks]);

  return (
    <GoalContext.Provider value={{ goals, tasks, addGoal, updateGoal, deleteGoal, addTask, toggleTask, deleteTask, updateTask, getGoalProgress, getGoalTasks }}>
      {children}
    </GoalContext.Provider>
  );
}

export function useGoals() {
  const ctx = useContext(GoalContext);
  if (!ctx) throw new Error("useGoals must be used within GoalProvider");
  return ctx;
}
