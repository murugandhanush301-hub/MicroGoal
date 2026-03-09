import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Goal, useGoals } from "@/lib/goal-store";

interface GoalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editGoal?: Goal | null;
}

const categories = ["Learning", "Health", "Personal", "Work", "Finance", "Social"];

export default function GoalDialog({ open, onOpenChange, editGoal }: GoalDialogProps) {
  const { addGoal, updateGoal } = useGoals();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Personal");
  const [targetDate, setTargetDate] = useState("");

  useEffect(() => {
    if (editGoal) {
      setTitle(editGoal.title);
      setDescription(editGoal.description);
      setCategory(editGoal.category);
      setTargetDate(editGoal.targetDate);
    } else {
      setTitle(""); setDescription(""); setCategory("Personal"); setTargetDate("");
    }
  }, [editGoal, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    if (editGoal) {
      updateGoal(editGoal.id, { title, description, category, targetDate });
    } else {
      addGoal({ title, description, category, startDate: new Date().toISOString().split("T")[0], targetDate, status: "active" });
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-card border-border sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">{editGoal ? "Edit Goal" : "Create New Goal"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
          <Input placeholder="Goal title" value={title} onChange={e => setTitle(e.target.value)} className="bg-secondary border-border" />
          <Textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} className="bg-secondary border-border" rows={3} />
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
            <SelectContent>
              {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
          <Input type="date" value={targetDate} onChange={e => setTargetDate(e.target.value)} className="bg-secondary border-border" />
          <button type="submit" className="gradient-btn py-2.5 rounded-lg font-semibold text-sm">
            {editGoal ? "Update Goal" : "Create Goal"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
