import { useGoals } from "@/lib/goal-store";
import { User, Target, CheckCircle2, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function Profile() {
  const { goals, tasks } = useGoals();
  const completedTasks = tasks.filter(t => t.completed).length;
  const completedGoals = goals.filter(g => g.status === "completed").length;

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4 max-w-lg">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-xl p-8 text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <User className="w-10 h-10 text-primary" />
          </div>
          <h1 className="font-display text-2xl font-bold">Guest User</h1>
          <p className="text-muted-foreground text-sm mt-1">guest@microgoal.app</p>
          <p className="text-xs text-muted-foreground mt-1">Sign up to save your progress</p>
        </motion.div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          {[
            { label: "Goals", value: goals.length, icon: Target },
            { label: "Completed", value: completedGoals, icon: CheckCircle2 },
            { label: "Tasks Done", value: completedTasks, icon: Calendar },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card rounded-xl p-4 text-center">
              <s.icon className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-xl font-bold font-display">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
