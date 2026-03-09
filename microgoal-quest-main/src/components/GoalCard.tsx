import { Goal, useGoals } from "@/lib/goal-store";
import ProgressRing from "./ProgressRing";
import { Trash2, Edit2, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const categoryColors: Record<string, string> = {
  Learning: "bg-primary/20 text-primary",
  Health: "bg-success/20 text-success",
  Personal: "bg-accent/20 text-accent",
  Work: "bg-warning/20 text-warning",
};

interface GoalCardProps {
  goal: Goal;
  onEdit: (goal: Goal) => void;
}

export default function GoalCard({ goal, onEdit }: GoalCardProps) {
  const { deleteGoal, getGoalProgress } = useGoals();
  const progress = getGoalProgress(goal.id);
  const colorClass = categoryColors[goal.category] || "bg-muted text-muted-foreground";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="glass-card rounded-xl p-5 flex flex-col gap-4 group hover:border-primary/20 transition-all"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${colorClass}`}>{goal.category}</span>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${goal.status === "completed" ? "bg-success/20 text-success" : "bg-primary/10 text-primary"}`}>
              {goal.status === "completed" ? "Completed" : "Active"}
            </span>
          </div>
          <h3 className="font-display text-lg font-semibold text-foreground truncate">{goal.title}</h3>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{goal.description}</p>
        </div>
        <ProgressRing progress={progress} />
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex gap-2">
          <button onClick={() => onEdit(goal)} className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all">
            <Edit2 className="w-4 h-4" />
          </button>
          <button onClick={() => deleteGoal(goal.id)} className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        <Link to={`/goals/${goal.id}/tasks`} className="flex items-center gap-1 text-sm text-primary hover:underline font-medium">
          View Tasks <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
}
