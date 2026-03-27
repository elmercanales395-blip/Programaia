/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { FocusTimer } from './components/FocusTimer';
import { TaskBoard } from './components/TaskBoard';
import { SecondBrain } from './components/SecondBrain';
import { Settings } from './components/Settings';
import { AIAssistant } from './components/AIAssistant';
import { Login } from './components/Login';
import { Task, Note } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Sparkles, TrendingUp, Clock, Loader2 } from 'lucide-react';
import { getDailyFlowSuggestion } from './services/gemini';

const MOCK_TASKS: Task[] = [
  {
    id: '1',
    title: 'Design FocusFlow AI Landing Page',
    description: 'Create a high-converting landing page using Recipe 2 (Editorial) for the hero section.',
    status: 'in-progress',
    priority: 'urgent',
    dueDate: '2026-03-26',
    createdAt: '2026-03-24',
    tags: ['design', 'marketing'],
    userId: 'user1'
  },
  {
    id: '2',
    title: 'Implement Gemini Integration',
    description: 'Connect the task board to Gemini for smart prioritization and daily flow suggestions.',
    status: 'todo',
    priority: 'high',
    dueDate: '2026-03-27',
    createdAt: '2026-03-24',
    tags: ['dev', 'ai'],
    userId: 'user1'
  },
  {
    id: '3',
    title: 'User Feedback Session',
    description: 'Review the initial prototype with early adopters and gather insights on the Focus mode.',
    status: 'todo',
    priority: 'medium',
    dueDate: '2026-03-28',
    createdAt: '2026-03-24',
    tags: ['product'],
    userId: 'user1'
  }
];

const MOCK_NOTES: Note[] = [
  {
    id: '1',
    title: 'Product Strategy 2026',
    content: 'Focus on AI-driven productivity. The market is saturated with simple task managers. We need to build an agent that actually does the work or at least orchestrates it perfectly.',
    tags: ['strategy', 'vision'],
    createdAt: '2026-03-24T10:00:00Z',
    updatedAt: '2026-03-24T12:00:00Z',
    userId: 'user1'
  },
  {
    id: '2',
    title: 'Marketing Ideas',
    content: 'Target high-performers on Twitter/X. Use "Deep Work" as a core pillar. Collaborate with productivity influencers.',
    tags: ['marketing'],
    createdAt: '2026-03-24T14:00:00Z',
    updatedAt: '2026-03-24T14:00:00Z',
    userId: 'user1'
  }
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [notes, setNotes] = useState<Note[]>(MOCK_NOTES);
  const [aiSuggestion, setAiSuggestion] = useState<string>('');
  const [isLoadingAi, setIsLoadingAi] = useState<boolean>(false);

  useEffect(() => {
    const fetchAiSuggestion = async () => {
      if (!isLoggedIn) return;
      setIsLoadingAi(true);
      const suggestion = await getDailyFlowSuggestion(tasks);
      setAiSuggestion(suggestion);
      setIsLoadingAi(false);
    };

    if (activeTab === 'dashboard' && isLoggedIn) {
      fetchAiSuggestion();
    }
  }, [activeTab, tasks, isLoggedIn]);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  const handleAddTask = (taskData: Partial<Task>) => {
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title: taskData.title || '',
      description: taskData.description || '',
      status: 'todo',
      priority: taskData.priority || 'medium',
      createdAt: new Date().toISOString().split('T')[0],
      tags: [],
      userId: 'user1'
    };
    setTasks([newTask, ...tasks]);
  };

  const handleUpdateTask = (id: string, updates: Partial<Task>) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const handleAddNote = (noteData: Partial<Note>) => {
    const newNote: Note = {
      id: Math.random().toString(36).substr(2, 9),
      title: noteData.title || '',
      content: noteData.content || '',
      tags: noteData.tags || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      userId: 'user1'
    };
    setNotes([newNote, ...notes]);
  };

  const handleUpdateNote = (id: string, updates: Partial<Note>) => {
    setNotes(notes.map(n => n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n));
  };

  const handleDeleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-8">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h1 className="text-4xl font-serif font-bold mb-2 text-gradient">Welcome back, Elmer</h1>
                <p className="text-white/40">You have {tasks.filter(t => t.status !== 'completed').length} pending tasks for today.</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="glass px-4 py-2 rounded-xl flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-xs font-mono">84% Productivity</span>
                </div>
                <div className="glass px-4 py-2 rounded-xl flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-orange" />
                  <span className="text-xs font-mono">4.2h Deep Work</span>
                </div>
              </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-8">
                <section className="glass rounded-3xl p-8 relative overflow-hidden group min-h-[200px] flex flex-col justify-center">
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Sparkles className="w-24 h-24 text-brand-orange" />
                  </div>
                  <h2 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3">
                    <Zap className="w-6 h-6 text-brand-orange" />
                    AI Daily Flow
                  </h2>
                  <div className="space-y-4">
                    {isLoadingAi ? (
                      <div className="flex items-center gap-3 text-white/40">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span className="text-sm font-mono uppercase tracking-widest">Analyzing your focus window...</span>
                      </div>
                    ) : (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-orange/30 transition-all cursor-pointer"
                      >
                        <p className="text-sm leading-relaxed italic">
                          "{aiSuggestion}"
                        </p>
                      </motion.div>
                    )}
                  </div>
                </section>

                <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="glass rounded-3xl p-8">
                      <h3 className="text-lg font-serif font-bold mb-4">Upcoming Deadlines</h3>
                      <div className="space-y-4">
                        {tasks.filter(t => t.status !== 'completed').slice(0, 2).map(task => (
                          <div key={task.id} className="flex items-center justify-between">
                            <span className="text-sm truncate pr-4">{task.title}</span>
                            <span className="text-[10px] font-mono text-red-400">Tomorrow</span>
                          </div>
                        ))}
                      </div>
                   </div>
                   <div className="glass rounded-3xl p-8">
                      <h3 className="text-lg font-serif font-bold mb-4">Recent Notes</h3>
                      <div className="space-y-4">
                        {notes.slice(0, 2).map(note => (
                          <div key={note.id} className="flex items-center justify-between">
                            <span className="text-sm truncate pr-4">{note.title}</span>
                            <span className="text-[10px] font-mono text-white/20">2h ago</span>
                          </div>
                        ))}
                      </div>
                   </div>
                </section>
              </div>

              <div className="lg:col-span-4">
                <FocusTimer />
              </div>
            </div>
          </div>
        );
      case 'tasks':
        return (
          <TaskBoard 
            tasks={tasks} 
            onAddTask={handleAddTask}
            onUpdateTask={handleUpdateTask}
            onDeleteTask={handleDeleteTask}
          />
        );
      case 'brain':
        return (
          <SecondBrain 
            notes={notes} 
            onAddNote={handleAddNote}
            onUpdateNote={handleUpdateNote}
            onDeleteNote={handleDeleteNote}
          />
        );
      case 'focus':
        return (
          <div className="h-full flex flex-col items-center justify-center">
            <div className="max-w-md w-full">
              <h2 className="text-4xl font-serif font-bold mb-8 text-center">Focus Mode</h2>
              <FocusTimer />
              <p className="mt-8 text-center text-white/40 text-sm italic">
                "Silence the noise. Do the work."
              </p>
            </div>
          </div>
        );
      case 'settings':
        return <Settings />;
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-brand-black">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={() => {
          if(confirm('Are you sure you want to logout?')) {
            setIsLoggedIn(false);
            setActiveTab('dashboard');
          }
        }}
      />
      <main className="flex-1 p-6 md:p-12 overflow-y-auto max-w-7xl mx-auto w-full pt-24 lg:pt-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
      <AIAssistant />
    </div>
  );
}
