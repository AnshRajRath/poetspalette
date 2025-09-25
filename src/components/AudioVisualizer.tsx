import React from 'react';

interface AudioVisualizerProps {
  isActive: boolean;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ isActive }) => {
  return (
    <div className="flex items-center justify-center space-x-1">
      {Array.from({ length: 12 }).map((_, index) => (
        <div
          key={index}
          className={`w-1 bg-gradient-to-t from-cyan-500 to-cyan-300 rounded-full transition-all duration-75 ${
            isActive 
              ? 'animate-pulse' 
              : 'opacity-30'
          }`}
          style={{
            height: isActive 
              ? `${Math.random() * 40 + 10}px`
              : '8px',
            animationDelay: `${index * 0.1}s`,
          }}
        />
      ))}
    </div>
  );
};