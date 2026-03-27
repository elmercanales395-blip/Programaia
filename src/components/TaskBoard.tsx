import React, { useState } from 'react';
import { Plus, Search, Filter, MoreVertical, Calendar, Tag, AlertCircle, Trash2, CheckCircle2, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Task } from '../types';
import { Modal } from './Modal';

interface TaskBoardProps {
  tasks: Task[];
  onAddTask: (task: Partial<Task>) => void;
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
  onDeleteTask: (id: string) => void;
}

export const TaskBoard: React.FC<TaskBoardProps> = ({ tasks, onAddTask, onUpdateTask, onDeleteTask }) => {
  const [filter, setFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', priority: 'medium' as Task['priority'] });

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTask.title.trim()) {
      onAddTask(newTask);
      setNewTask({ title: '', description: '', priority: 'medium' });
      setIsModalOpen(false);
    }
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' || task.status === filter;
    return matchesSearch && matchesFilter;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'text-red-500 bg-red-500/10';
      case 'high': return 'text-orange-500 bg-orange-500/10';
      case 'medium': return 'text-blue-500 bg-blue-500/10';
      default: return 'text-gray-500 bg-gray-500/10';
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <header className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-serif font-bold mb-1 text-gradient">Tasks</h2>
          <p className="text-sm text-white/40">Manage your deep work flow</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-brand-orange text-black px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover:scale-105 transition-all shadow-lg shadow-brand-orange/20"
        >
          <Plus className="w-5 h-5" />
          New Task
        </button>
      </header>

      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-orange/50 transition-all"
          />
        </div>
        <div className="flex items-center gap-2 glass rounded-xl p-1">
          {['all', 'todo', 'in-progress', 'completed'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-4 py-2 rounded-lg text-xs font-medium capitalize transition-all",
                filter === f ? "bg-white/10 text-white" : "text-white/40 hover:text-white"
              )}
            >
              {f.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {filteredTasks.map((task) => (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass p-6 rounded-2xl glass-hover group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={cn("px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider", getPriorityColor(task.priority))}>
                      {task.priority}
                    </span>
                    {task.dueDate && (
                      <div className="flex items-center gap-1 text-[10px] text-white/40 font-mono">
                        <Calendar className="w-3 h-3" />
                        {task.dueDate}
                      </div>
                    )}
                  </div>
                  <h3 className="text-lg font-medium group-hover:text-brand-orange transition-colors">{task.title}</h3>
                  <p className="text-sm text-white/40 line-clamp-2 mt-1">{task.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => onUpdateTask(task.id, { status: task.status === 'completed' ? 'todo' : 'completed' })}
                    className={cn(
                      "p-2 rounded-lg transition-all",
                      task.status === 'completed' ? "text-green-400 bg-green-400/10" : "text-white/20 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => onDeleteTask(task.id)}
                    className="p-2 rounded-lg hover:bg-red-500/10 text-white/20 hover:text-red-400 transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex items-center gap-2">
                  {task.tags.map((tag) => (
                    <span key={tag} className="flex items-center gap-1 text-[10px] text-white/40 bg-white/5 px-2 py-1 rounded">
                      <Tag className="w-2 h-2" />
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                   <div className="flex -space-x-2">
                      {[1, 2].map((i) => (
                        <div key={i} className="w-6 h-6 rounded-full border-2 border-brand-black bg-brand-gray flex items-center justify-center text-[8px] font-bold">
                          {String.fromCharCode(64 + i)}
                        </div>
                      ))}
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredTasks.length === 0 && (
          <div className="h-64 flex flex-col items-center justify-center text-white/20">
            <AlertCircle className="w-12 h-12 mb-4 opacity-20" />
            <p className="text-lg font-serif italic">No tasks found</p>
          </div>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Task">
        <form onSubmit={handleAddTask} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-widest text-white/40">Title</label>
              <input
                type="text"
                required
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                placeholder="What needs to be done?"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-brand-orange/50 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-widest text-white/40">Description</label>
              <textarea
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                placeholder="Add more context..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-brand-orange/50 transition-all h-32 resize-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-widest text-white/40">Priority</label>
              <div className="grid grid-cols-3 gap-3">
                {['low', 'medium', 'high', 'urgent'].filter(p => p !== 'low').map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setNewTask({ ...newTask, priority: p as Task['priority'] })}
                    className={cn(
                      "py-3 rounded-xl text-xs font-medium capitalize transition-all border",
                      newTask.priority === p 
                        ? "bg-brand-orange/10 border-brand-orange text-brand-orange" 
                        : "bg-white/5 border-transparent text-white/40 hover:text-white"
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-brand-orange text-black py-4 rounded-2xl font-bold hover:scale-[1.02] transition-all shadow-xl shadow-brand-orange/20"
          >
            Create Task
          </button>
        </form>
      </Modal>
    </div>
  );
};
