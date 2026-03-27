import React from 'react';
import { User, Bell, Shield, Palette, Globe, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export const Settings: React.FC = () => {
  const sections = [
    { id: 'profile', label: 'Profile', icon: User, description: 'Manage your public identity and email.' },
    { id: 'notifications', label: 'Notifications', icon: Bell, description: 'Configure how you receive alerts.' },
    { id: 'security', label: 'Security', icon: Shield, description: 'Protect your account with 2FA and keys.' },
    { id: 'appearance', label: 'Appearance', icon: Palette, description: 'Customize the look and feel of FocusFlow.' },
    { id: 'integrations', label: 'Integrations', icon: Globe, description: 'Connect to external tools and APIs.' },
  ];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <header className="mb-8">
        <h2 className="text-3xl font-serif font-bold mb-1">Settings</h2>
        <p className="text-sm text-white/40">Configure your intelligent workspace</p>
      </header>

      <div className="grid grid-cols-1 gap-4 max-w-2xl overflow-y-auto pr-2 custom-scrollbar">
        {sections.map((section) => (
          <motion.div
            key={section.id}
            whileHover={{ x: 4 }}
            className="glass p-6 rounded-2xl glass-hover group cursor-pointer flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-brand-orange/10 group-hover:text-brand-orange transition-colors">
                <section.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-medium">{section.label}</h3>
                <p className="text-xs text-white/40">{section.description}</p>
              </div>
            </div>
            <div className="p-2 rounded-lg bg-white/5 text-white/20 group-hover:text-white transition-all">
              <Zap className="w-4 h-4" />
            </div>
          </motion.div>
        ))}

        <div className="mt-8 p-8 rounded-3xl border border-brand-orange/20 bg-brand-orange/5">
          <h3 className="text-lg font-serif font-bold mb-2 text-brand-orange">Pro Plan</h3>
          <p className="text-sm text-white/60 mb-6">
            Unlock advanced AI features, unlimited notes, and priority support.
          </p>
          <button className="bg-brand-orange text-black px-6 py-3 rounded-xl font-bold text-sm hover:scale-105 transition-all">
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  );
};
