import React from 'react';
import { Palette, Sparkles, Settings } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="h-16 bg-black/20 backdrop-blur-lg border-b border-white/10 flex items-center justify-between px-6">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Palette className="w-8 h-8 text-transparent bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text" />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-lg opacity-50 animate-pulse"></div>
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Poet's Palette
          </h1>
        </div>
        <div className="text-sm text-gray-400 flex items-center space-x-1">
          <Sparkles className="w-4 h-4" />
          <span>OmniInput Studio</span>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 bg-white/5 rounded-lg px-3 py-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-300">Connected to Storyblok</span>
        </div>
        <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};