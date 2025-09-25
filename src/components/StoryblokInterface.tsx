import React, { useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { MainEditor } from './MainEditor';
import { PreviewPanel } from './PreviewPanel';

export const StoryblokInterface: React.FC = () => {
  const [generatedContent, setGeneratedContent] = useState<{
    caption: string;
    hashtags: string[];
    imagePrompt: string;
  } | null>(null);

  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async (sourceText: string) => {
    setIsGenerating(true);
    setGeneratedContent(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sourceText: sourceText }),
      });

      if (!response.ok) {
        throw new Error('The AI failed to generate a response. Please try again.');
      }
      const data = await response.json();
      setGeneratedContent(data);
    } catch (error) {
      console.error("API Error:", error);
      // You can also set an error state here to show a message in the UI
    } finally {
      setIsGenerating(false);
    }
  };

  const generateMockCaption = (text: string): string => {
    const words = text.toLowerCase().split(' ').slice(0, 10);
    return `✨ Inspired by the power of ${words[0] || 'creativity'}, today I'm reflecting on how ${words.slice(1, 4).join(' ') || 'amazing ideas'} can transform our perspective. Sometimes the most profound insights come from ${words.slice(-3).join(' ') || 'unexpected moments'}. What's inspiring you today? 🎨`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#10142c] via-[#181818] to-[#0f0f0f] text-[#EAEAEA] font-['Inter',sans-serif]">
      <Header />
      <div className="flex h-[calc(100vh-64px)]">
        <Sidebar />
        <div className="flex-1 flex">
          <MainEditor 
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
            generatedContent={generatedContent}
          />
          <PreviewPanel 
            content={generatedContent}
            isGenerating={isGenerating}
          />
        </div>
      </div>
      
      {/* Dynamic background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-gradient-to-l from-cyan-400/10 to-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
    </div>
  );
};