import { useGoals } from "@/lib/goal-store";
import { Target, CheckCircle2, Flame, ListChecks } from "lucide-react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from "recharts";
import ProgressRing from "@/components/ProgressRing";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { goals, tasks, getGoalProgress } = useGoals();

  const totalGoals = goals.length;
  const completedGoals = goals.filter(g => g.status === "completed").length;
  const activeGoals = totalGoals - completedGoals;
  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const overallProgress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const chartData = goals.map(g => ({
    name: g.title.length > 12 ? g.title.slice(0, 12) + "…" : g.title,
    progress: getGoalProgress(g.id),
  }));

  const stats = [
    { label: "Total Goals", value: totalGoals, icon: Target, color: "text-primary" },
    { label: "Active", value: activeGoals, icon: Flame, color: "text-warning" },
    { label: "Completed Goals", value: completedGoals, icon: CheckCircle2, color: "text-success" },
    { label: "Tasks Done", value: `${completedTasks}/${totalTasks}`, icon: ListChecks, color: "text-accent" },
  ];

  const todayTasks = tasks.filter(t => !t.completed).slice(0, 5);

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Your progress at a glance</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-secondary ${s.color}`}>
                  <s.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold font-display">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Chart */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2 glass-card rounded-xl p-6">
            <h2 className="font-display text-lg font-semibold mb-4">Goal Progress</h2>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={chartData}>
                  <XAxis dataKey="name" tick={{ fill: "hsl(215 20% 55%)", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fill: "hsl(215 20% 55%)", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "hsl(222 40% 10%)", border: "1px solid hsl(222 30% 18%)", borderRadius: 8, color: "hsl(210 40% 96%)" }} />
                  <Bar dataKey="progress" radius={[6, 6, 0, 0]}>
                    {chartData.map((_, i) => (
                      <Cell key={i} fill={i % 2 === 0 ? "hsl(168 80% 50%)" : "hsl(262 70% 60%)"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted-foreground text-center py-16">No goals yet. Create one to see your progress!</p>
            )}
          </motion.div>

          {/* Overall + Today's tasks */}
          <div className="flex flex-col gap-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card rounded-xl p-6 flex flex-col items-center gap-4">
              <h2 className="font-display text-lg font-semibold">Overall Progress</h2>
              <ProgressRing progress={overallProgress} size={100} strokeWidth={8} />
              <p className="text-sm text-muted-foreground">{completedTasks} of {totalTasks} tasks completed</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass-card rounded-xl p-6 flex-1">
              <h2 className="font-display text-lg font-semibold mb-3">Today's Tasks</h2>
              {todayTasks.length > 0 ? (
                <ul className="flex flex-col gap-2">
                  {todayTasks.map(t => (
                    <li key={t.id} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span className="truncate">{t.title}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">All tasks completed! 🎉</p>
              )}
              <Link to="/goals" className="mt-4 block text-sm text-primary hover:underline font-medium">View all goals →</Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
