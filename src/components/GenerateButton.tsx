import React from 'react';
import { Sparkles, Loader2 } from 'lucide-react';

interface GenerateButtonProps {
  onClick: () => void;
  disabled: boolean;
  isGenerating: boolean;
}

export const GenerateButton: React.FC<GenerateButtonProps> = ({
  onClick,
  disabled,
  isGenerating
}) => {
  return (
    <div className="flex justify-center">
      <button
        onClick={onClick}
        disabled={disabled}
        className={`relative px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300 transform ${
          disabled
            ? 'bg-gray-600 cursor-not-allowed opacity-50'
            : 'bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 hover:from-purple-400 hover:via-pink-400 hover:to-purple-500 hover:scale-105 shadow-lg hover:shadow-purple-500/30'
        }`}
      >
        {/* Animated background for generating state */}
        {isGenerating && (
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-700 rounded-xl animate-pulse"></div>
        )}
        
        <div className="relative flex items-center space-x-2">
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Generating Magic...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              <span>Generate Post</span>
            </>
          )}
        </div>

        {/* Glow effect */}
        {!disabled && (
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur-lg opacity-30 -z-10 animate-pulse"></div>
        )}
      </button>
    </div>
  );
};