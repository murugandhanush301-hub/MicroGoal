import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useGoals } from "@/lib/goal-store";
import { ArrowLeft, Plus, Trash2, CheckCircle2, Circle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";
import ProgressRing from "@/components/ProgressRing";

export default function GoalTasks() {
  const { goalId } = useParams<{ goalId: string }>();
  const { goals, getGoalTasks, addTask, toggleTask, deleteTask, getGoalProgress } = useGoals();
  const [newTask, setNewTask] = useState("");

  const goal = goals.find(g => g.id === goalId);
  const tasks = goalId ? getGoalTasks(goalId) : [];
  const progress = goalId ? getGoalProgress(goalId) : 0;

  if (!goal) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-muted-foreground mb-4">Goal not found</p>
          <Link to="/goals" className="text-primary hover:underline">← Back to Goals</Link>
        </div>
      </div>
    );
  }

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim() || !goalId) return;
    addTask({ goalId, title: newTask.trim(), completed: false });
    setNewTask("");
  };

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <Link to="/goals" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Goals
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-xl p-6 mb-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">{goal.category}</span>
              <h1 className="font-display text-2xl font-bold mt-2">{goal.title}</h1>
              <p className="text-muted-foreground text-sm mt-1">{goal.description}</p>
            </div>
            <ProgressRing progress={progress} size={72} strokeWidth={6} />
          </div>

          <div className="mt-4 w-full bg-secondary rounded-full h-2">
            <div className="h-2 rounded-full bg-primary transition-all duration-700" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-xs text-muted-foreground mt-2">{tasks.filter(t => t.completed).length} of {tasks.length} tasks completed</p>
        </motion.div>

        {/* Add task */}
        <form onSubmit={handleAdd} className="flex gap-3 mb-6">
          <Input placeholder="Add a micro-task..." value={newTask} onChange={e => setNewTask(e.target.value)} className="bg-secondary border-border flex-1" />
          <button type="submit" className="gradient-btn px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-1.5 shrink-0">
            <Plus className="w-4 h-4" /> Add
          </button>
        </form>

        {/* Task list */}
        <div className="flex flex-col gap-2">
          <AnimatePresence mode="popLayout">
            {tasks.map(task => (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="glass-card rounded-lg p-4 flex items-center gap-3 group"
              >
                <button onClick={() => toggleTask(task.id)} className="shrink-0 transition-colors">
                  {task.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground hover:text-primary" />
                  )}
                </button>
                <span className={`flex-1 text-sm ${task.completed ? "line-through text-muted-foreground" : "text-foreground"}`}>
                  {task.title}
                </span>
                <button onClick={() => deleteTask(task.id)} className="p-1.5 rounded text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-all">
                  <Trash2 className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {tasks.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p>No tasks yet. Add your first micro-task above!</p>
          </div>
        )}
      </div>
    </div>
  );
}
