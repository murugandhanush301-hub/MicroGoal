import { useState } from "react";
import { useGoals, Goal } from "@/lib/goal-store";
import GoalCard from "@/components/GoalCard";
import GoalDialog from "@/components/GoalDialog";
import { Plus, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";

export default function Goals() {
  const { goals } = useGoals();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editGoal, setEditGoal] = useState<Goal | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const filtered = goals
    .filter(g => filter === "all" || g.status === filter)
    .filter(g => g.title.toLowerCase().includes(search.toLowerCase()) || g.category.toLowerCase().includes(search.toLowerCase()));

  const handleEdit = (goal: Goal) => {
    setEditGoal(goal);
    setDialogOpen(true);
  };

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl md:text-4xl font-bold">My Goals</h1>
            <p className="text-muted-foreground mt-1">{goals.length} goal{goals.length !== 1 ? "s" : ""}</p>
          </div>
          <button onClick={() => { setEditGoal(null); setDialogOpen(true); }} className="gradient-btn px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 self-start sm:self-auto">
            <Plus className="w-4 h-4" /> New Goal
          </button>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search goals..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 bg-secondary border-border" />
          </div>
          <div className="flex gap-2">
            {(["all", "active", "completed"] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${filter === f ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Goal grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map(goal => (
              <GoalCard key={goal.id} goal={goal} onEdit={handleEdit} />
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <p className="text-lg">No goals found</p>
            <p className="text-sm mt-1">Create your first goal to get started!</p>
          </div>
        )}

        <GoalDialog open={dialogOpen} onOpenChange={setDialogOpen} editGoal={editGoal} />
      </div>
    </div>
  );
}
