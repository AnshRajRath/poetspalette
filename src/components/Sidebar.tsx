import React from 'react';
import { FileText, Image, Zap, History, Folder } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const menuItems = [
    { icon: FileText, label: 'Stories', active: true },
    { icon: Image, label: 'Assets', active: false },
    { icon: Zap, label: 'AI Studio', active: false },
    { icon: History, label: 'Activity', active: false },
    { icon: Folder, label: 'Folders', active: false },
  ];

  return (
    <div className="w-64 bg-black/20 backdrop-blur-lg border-r border-white/10 p-4">
      <div className="space-y-2 mb-6">
        <h3 className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Navigation</h3>
        {menuItems.map(({ icon: Icon, label, active }) => (
          <button
            key={label}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200 ${
              active 
                ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white border border-purple-500/30' 
                : 'hover:bg-white/5 text-gray-300 hover:text-white'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="text-sm">{label}</span>
          </button>
        ))}
      </div>
      
      <div className="space-y-3">
        <h3 className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Recent Stories</h3>
        <div className="space-y-2">
          <div className="p-3 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg border border-purple-500/20">
            <p className="text-sm font-medium text-white">AI Post Generator</p>
            <p className="text-xs text-gray-400">Active story</p>
          </div>
          <div className="p-3 hover:bg-white/5 rounded-lg transition-colors">
            <p className="text-sm text-gray-300">Brand Campaign</p>
            <p className="text-xs text-gray-500">2 hours ago</p>
          </div>
          <div className="p-3 hover:bg-white/5 rounded-lg transition-colors">
            <p className="text-sm text-gray-300">Product Launch</p>
            <p className="text-xs text-gray-500">1 day ago</p>
          </div>
        </div>
      </div>
    </div>
  );
};