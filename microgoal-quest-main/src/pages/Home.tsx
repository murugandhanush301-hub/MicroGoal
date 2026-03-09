import { Link } from "react-router-dom";
import { Target, Zap, BarChart3, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: Target, title: "Set Goals", desc: "Define clear goals with deadlines and categories" },
  { icon: Zap, title: "Break It Down", desc: "Split goals into small daily micro-tasks" },
  { icon: BarChart3, title: "Track Progress", desc: "Visual charts and progress rings keep you motivated" },
  { icon: CheckCircle2, title: "Stay Consistent", desc: "Complete tasks daily and build streaks" },
];

export default function Home() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden py-24 md:py-36">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
              Turn Big Dreams Into <span className="gradient-text">Micro Actions</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl mx-auto">
              Break your goals into small daily tasks, track progress visually, and build unstoppable momentum.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard" className="gradient-btn px-8 py-3.5 rounded-xl font-semibold text-base inline-block text-center">
                Get Started
              </Link>
              <Link to="/goals" className="px-8 py-3.5 rounded-xl font-semibold text-base border border-border text-foreground hover:bg-secondary transition-all text-center">
                View Goals
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-14">
            How <span className="gradient-text">MicroGoal</span> Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card rounded-xl p-6 text-center hover:border-primary/20 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <f.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2026 MicroGoal. Built to help you achieve more, one micro-task at a time.
        </div>
      </footer>
    </div>
  );
}
