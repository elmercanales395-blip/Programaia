import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Brain, 
  Timer, 
  Settings as SettingsIcon, 
  LogOut,
  Zap,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'brain', label: 'Second Brain', icon: Brain },
    { id: 'focus', label: 'Focus Mode', icon: Timer },
  ];

  const handleTabClick = (id: string) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false);
  };

  const SidebarContent = () => (
    <>
      <div className="flex items-center gap-3 mb-12 px-2">
        <div className="w-10 h-10 bg-brand-orange rounded-xl flex items-center justify-center shadow-lg shadow-brand-orange/20">
          <Zap className="w-6 h-6 text-black" fill="currentColor" />
        </div>
        <div>
          <h1 className="text-xl font-serif font-bold tracking-tight">FocusFlow</h1>
          <p className="text-[10px] font-mono uppercase tracking-widest opacity-40">Intelligence Hub</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleTabClick(item.id)}
            className={cn(
              "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 group",
              activeTab === item.id 
                ? "bg-white/10 text-white" 
                : "text-white/40 hover:text-white hover:bg-white/5"
            )}
          >
            <div className="flex items-center gap-3">
              <item.icon className={cn(
                "w-5 h-5 transition-colors",
                activeTab === item.id ? "text-brand-orange" : "text-white/40 group-hover:text-white"
              )} />
              <span className="text-sm font-medium">{item.label}</span>
            </div>
            {activeTab === item.id && (
              <ChevronRight className="w-4 h-4 text-brand-orange" />
            )}
          </button>
        ))}
      </nav>

      <div className="pt-6 border-t border-white/10 space-y-2">
        <button 
          onClick={() => handleTabClick('settings')}
          className={cn(
            "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
            activeTab === 'settings' 
              ? "bg-white/10 text-white" 
              : "text-white/40 hover:text-white hover:bg-white/5"
          )}
        >
          <SettingsIcon className={cn(
            "w-5 h-5 transition-colors",
            activeTab === 'settings' ? "text-brand-orange" : "text-white/40 group-hover:text-white"
          )} />
          <span className="text-sm font-medium">Settings</span>
        </button>
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400/60 hover:text-red-400 hover:bg-red-400/5 transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-6 left-6 z-50">
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-3 glass rounded-xl text-white"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 h-screen border-r border-white/10 flex-col p-6 bg-brand-black/50 backdrop-blur-3xl sticky top-0">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="lg:hidden fixed inset-0 z-40 w-72 h-screen flex flex-col p-6 bg-brand-black border-r border-white/10 shadow-2xl"
          >
            <SidebarContent />
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};
