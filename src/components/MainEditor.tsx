import React from 'react';
import { OmniInput } from './OmniInput';
import { GenerateButton } from './GenerateButton';
import { GeneratedFields } from './GeneratedFields';

interface MainEditorProps {
  onGenerate: (text: string) => void;
  isGenerating: boolean;
  generatedContent: {
    caption: string;
    hashtags: string[];
    imagePrompt: string;
  } | null;
}

export const MainEditor: React.FC<MainEditorProps> = ({
  onGenerate,
  isGenerating,
  generatedContent
}) => {
  const [sourceText, setSourceText] = React.useState('');

  const handleGenerate = () => {
    if (sourceText.trim()) {
      onGenerate(sourceText);
    }
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            AI Post Generator
          </h2>
          <p className="text-gray-400">Transform any input into engaging social media content</p>
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-6 space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
              <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></span>
              <span>Source Input</span>
            </h3>
            <OmniInput 
              value={sourceText}
              onChange={setSourceText}
            />
          </div>

          <GenerateButton 
            onClick={handleGenerate}
            disabled={!sourceText.trim() || isGenerating}
            isGenerating={isGenerating}
          />

          {(generatedContent || isGenerating) && (
            <GeneratedFields 
              content={generatedContent}
              isGenerating={isGenerating}
            />
          )}
        </div>
      </div>
    </div>
  );
};