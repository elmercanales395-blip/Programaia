import React, { useState } from 'react';
import { Plus, Search, Brain, Tag, Clock, ChevronRight, Sparkles, BookOpen, Loader2, Trash2, Edit3 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Note } from '../types';
import { summarizeNote } from '../services/gemini';
import { Modal } from './Modal';

interface SecondBrainProps {
  notes: Note[];
  onAddNote: (note: Partial<Note>) => void;
  onUpdateNote: (id: string, updates: Partial<Note>) => void;
  onDeleteNote: (id: string) => void;
}

export const SecondBrain: React.FC<SecondBrainProps> = ({ notes, onAddNote, onUpdateNote, onDeleteNote }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newNote, setNewNote] = useState({ title: '', content: '', tags: [] as string[] });
  const [tagInput, setTagInput] = useState('');

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (newNote.title.trim() && newNote.content.trim()) {
      onAddNote(newNote);
      setNewNote({ title: '', content: '', tags: [] });
      setIsModalOpen(false);
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !newNote.tags.includes(tagInput.trim())) {
      setNewNote({ ...newNote, tags: [...newNote.tags, tagInput.trim()] });
      setTagInput('');
    }
  };

  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSummarize = async () => {
    if (!selectedNote) return;
    setIsSummarizing(true);
    const res = await summarizeNote(selectedNote);
    setSummary(res);
    setIsSummarizing(false);
  };

  const handleSelectNote = (note: Note) => {
    setSelectedNote(note);
    setSummary(null);
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <header className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-serif font-bold mb-1">Second Brain</h2>
          <p className="text-sm text-white/40">Augment your memory with AI</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleSummarize}
            disabled={!selectedNote || isSummarizing}
            className="glass px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-white/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSummarizing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4 text-brand-orange" />
            )}
            AI Summarize
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-brand-orange text-black px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover:scale-105 transition-all shadow-lg shadow-brand-orange/20"
          >
            <Plus className="w-5 h-5" />
            New Note
          </button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8 flex-1 overflow-hidden">
        {/* Note List */}
        <div className="col-span-4 flex flex-col h-full overflow-hidden">
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
            <input
              type="text"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-orange/50 transition-all"
            />
          </div>

          <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
            <AnimatePresence mode="popLayout">
              {filteredNotes.map((note) => (
                <motion.div
                  key={note.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onClick={() => handleSelectNote(note)}
                  className={cn(
                    "p-4 rounded-xl cursor-pointer transition-all duration-300 group",
                    selectedNote?.id === note.id 
                      ? "bg-white/10 border border-white/20" 
                      : "bg-white/5 border border-transparent hover:bg-white/10"
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium truncate pr-4">{note.title}</h3>
                    <ChevronRight className={cn(
                      "w-4 h-4 transition-all",
                      selectedNote?.id === note.id ? "text-brand-orange translate-x-1" : "text-white/20 group-hover:text-white/40"
                    )} />
                  </div>
                  <p className="text-xs text-white/40 line-clamp-2 mb-3 leading-relaxed">
                    {note.content}
                  </p>
                  <div className="flex items-center gap-3 text-[10px] text-white/20 font-mono">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(note.createdAt).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {note.tags.length} tags
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Note Editor / View */}
        <div className="col-span-8 glass rounded-3xl p-8 flex flex-col h-full overflow-hidden relative">
          <AnimatePresence mode="wait">
            {selectedNote ? (
              <motion.div
                key={selectedNote.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex flex-col h-full"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    {selectedNote.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 rounded-lg bg-brand-orange/10 text-brand-orange text-[10px] font-mono uppercase tracking-wider">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-white/20 text-xs font-mono">
                    Last edited: {new Date(selectedNote.updatedAt).toLocaleTimeString()}
                  </div>
                </div>

                <h1 className="text-4xl font-serif font-bold mb-6 text-gradient">{selectedNote.title}</h1>
                
                <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar space-y-6">
                  {summary && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="p-6 rounded-2xl bg-brand-orange/5 border border-brand-orange/20"
                    >
                      <h4 className="text-xs font-mono uppercase tracking-widest text-brand-orange mb-3 flex items-center gap-2">
                        <Sparkles className="w-3 h-3" />
                        AI Summary
                      </h4>
                      <div className="text-sm text-white/80 leading-relaxed whitespace-pre-wrap italic">
                        {summary}
                      </div>
                    </motion.div>
                  )}
                  <p className="text-white/60 leading-relaxed whitespace-pre-wrap text-lg font-light">
                    {selectedNote.content}
                  </p>
                </div>

                <div className="pt-8 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => onDeleteNote(selectedNote.id)}
                      className="p-3 rounded-xl glass-hover glass text-red-400/40 hover:text-red-400 transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                    <button className="p-3 rounded-xl glass-hover glass text-white/40 hover:text-white transition-all">
                      <Edit3 className="w-5 h-5" />
                    </button>
                  </div>
                  <button className="text-brand-orange font-medium text-sm hover:underline underline-offset-8 transition-all">
                    Open in Full Editor
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-white/20">
                <Brain className="w-16 h-16 mb-6 opacity-10" />
                <p className="text-xl font-serif italic mb-2">Select a note to view</p>
                <p className="text-sm font-mono uppercase tracking-widest opacity-40">Your knowledge awaits</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Note">
        <form onSubmit={handleAddNote} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-widest text-white/40">Title</label>
              <input
                type="text"
                required
                value={newNote.title}
                onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                placeholder="Note title..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-brand-orange/50 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-widest text-white/40">Content</label>
              <textarea
                required
                value={newNote.content}
                onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                placeholder="Start writing..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-brand-orange/50 transition-all h-48 resize-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-widest text-white/40">Tags</label>
              <div className="flex flex-wrap gap-2 mb-3">
                {newNote.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 rounded-lg bg-brand-orange/10 text-brand-orange text-[10px] font-mono flex items-center gap-1">
                    #{tag}
                    <button type="button" onClick={() => setNewNote({ ...newNote, tags: newNote.tags.filter(t => t !== tag) })} className="hover:text-white">×</button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                  placeholder="Add tag..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl py-2 px-4 text-xs focus:outline-none focus:border-brand-orange/50 transition-all"
                />
                <button 
                  type="button"
                  onClick={handleAddTag}
                  className="px-4 py-2 rounded-xl bg-white/5 text-xs hover:bg-white/10 transition-all"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-brand-orange text-black py-4 rounded-2xl font-bold hover:scale-[1.02] transition-all shadow-xl shadow-brand-orange/20"
          >
            Save Note
          </button>
        </form>
      </Modal>
    </div>
  );
};
