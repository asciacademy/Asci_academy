"use client";

import { useState } from "react";
import {
  CheckSquare,
  Plus,
  Clock,
  Phone,
  MessageSquare,
  Mail,
  UserCheck,
  CheckCircle2,
  AlertCircle,
  Building2,
  Calendar,
  X
} from "lucide-react";
import { GrowthHeader } from "@/components/growth-crm/growth-header";
import { updateGrowthTaskStatus, createGrowthTask } from "@/lib/growth-crm/actions";
import type {
  GrowthTask,
  GrowthLead,
  GrowthCollege,
  TaskPriority,
  TaskType,
} from "@/lib/growth-crm/types";

export function TasksClient({
  initialTasks,
  leads,
  colleges,
}: {
  initialTasks: GrowthTask[];
  leads: GrowthLead[];
  colleges: GrowthCollege[];
}) {
  const [tasks, setTasks] = useState<GrowthTask[]>(initialTasks);
  const [showModal, setShowModal] = useState(false);
  const [filterPriority, setFilterPriority] = useState<string>("all");

  // New task form state
  const [title, setTitle] = useState("");
  const [taskType, setTaskType] = useState<TaskType>("call");
  const [priority, setPriority] = useState<TaskPriority>("high");
  const [dueDate, setDueDate] = useState(new Date().toISOString().split("T")[0]);
  const [assignedTo, setAssignedTo] = useState("Vikram Seth");
  const [selectedLeadId, setSelectedLeadId] = useState("");
  const [notes, setNotes] = useState("");

  const handleToggleComplete = async (taskId: string, currentStatus: string) => {
    const nextStatus = currentStatus === "completed" ? "todo" : "completed";
    await updateGrowthTaskStatus(taskId, nextStatus);
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: nextStatus } : t))
    );
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    await createGrowthTask({
      title,
      taskType,
      priority,
      dueDate,
      assignedTo,
      leadId: selectedLeadId || undefined,
      notes,
    });

    const newTask: GrowthTask = {
      id: `task-${Date.now()}`,
      title,
      task_type: taskType,
      priority,
      status: "todo",
      due_date: dueDate,
      assigned_to: assignedTo,
      notes,
      created_at: new Date().toISOString(),
    };

    setTasks([newTask, ...tasks]);
    setShowModal(false);
    setTitle("");
    setNotes("");
  };

  const filteredTasks = tasks.filter((t) => {
    if (filterPriority === "all") return true;
    return t.priority === filterPriority;
  });

  return (
    <div className="space-y-6">
      <GrowthHeader
        title="CRM Tasks & Follow-up Scheduler"
        subtitle="Manage lead calls, WhatsApp reminders, abandoned checkout recovery, and campus leader alignment."
      />

      {/* Control bar */}
      <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-card">
        <div className="flex items-center gap-2 text-xs">
          <span className="text-muted-foreground">Filter by priority:</span>
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="bg-muted/50 border border-border/80 rounded-lg px-3 py-1.5 text-foreground outline-none focus:border-amber-500 cursor-pointer"
          >
            <option value="all">All Priorities</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-black text-xs font-semibold cursor-pointer shadow-xs"
        >
          <Plus className="h-3.5 w-3.5" />
          Schedule Task
        </button>
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
        {filteredTasks.map((t) => {
          const isDone = t.status === "completed";
          return (
            <div
              key={t.id}
              className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                isDone
                  ? "border-border/40 bg-muted/20 opacity-60"
                  : "border-border bg-card hover:border-amber-500/40"
              }`}
            >
              <div className="flex items-start gap-3">
                <button
                  onClick={() => handleToggleComplete(t.id, t.status)}
                  className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                    isDone
                      ? "bg-emerald-500 border-emerald-500 text-black"
                      : "border-zinc-500 hover:border-amber-500"
                  }`}
                >
                  {isDone && <CheckCircle2 className="h-4 w-4" />}
                </button>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                        t.priority === "urgent"
                          ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                          : t.priority === "high"
                          ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                          : "bg-muted text-muted-foreground border border-border"
                      }`}
                    >
                      {t.priority}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        isDone ? "line-through text-muted-foreground" : "text-foreground"
                      }`}
                    >
                      {t.title}
                    </span>
                  </div>

                  {t.notes && (
                    <p className="text-xs text-muted-foreground font-ui">
                      {t.notes}
                    </p>
                  )}

                  <div className="flex items-center gap-3 text-[11px] text-muted-foreground font-mono">
                    <span>Assigned to: {t.assigned_to}</span>
                    <span>•</span>
                    <span>Due: {t.due_date}</span>
                    <span>•</span>
                    <span className="uppercase">{t.task_type.replace(/_/g, " ")}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                <button
                  onClick={() => handleToggleComplete(t.id, t.status)}
                  className="px-3 py-1.5 rounded-lg bg-muted hover:bg-border text-xs font-medium text-foreground cursor-pointer"
                >
                  {isDone ? "Mark Pending" : "Mark Done"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Schedule Task Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-card border border-border rounded-2xl shadow-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-base font-bold text-foreground">Schedule CRM Task</h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 rounded-md text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground block mb-1">Task Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Call student regarding abandoned checkout..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-border bg-muted/40 text-foreground outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground block mb-1">Task Type</label>
                  <select
                    value={taskType}
                    onChange={(e) => setTaskType(e.target.value as any)}
                    className="w-full p-2.5 rounded-lg border border-border bg-muted/40 text-foreground outline-none focus:border-amber-500"
                  >
                    <option value="call">Call</option>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="email">Email</option>
                    <option value="payment_followup">Payment Follow-up</option>
                    <option value="ambassador_followup">Ambassador Follow-up</option>
                  </select>
                </div>
                <div>
                  <label className="text-muted-foreground block mb-1">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full p-2.5 rounded-lg border border-border bg-muted/40 text-foreground outline-none focus:border-amber-500"
                  >
                    <option value="urgent">Urgent</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground block mb-1">Due Date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-border bg-muted/40 text-foreground outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground block mb-1">Assigned Owner</label>
                  <input
                    type="text"
                    value={assignedTo}
                    onChange={(e) => setAssignedTo(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-border bg-muted/40 text-foreground outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-muted-foreground block mb-1">Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Additional context or talking points..."
                  className="w-full p-2.5 rounded-lg border border-border bg-muted/40 text-foreground outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-3 py-2 rounded-lg bg-muted text-muted-foreground hover:text-foreground"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-black font-semibold cursor-pointer"
                >
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
