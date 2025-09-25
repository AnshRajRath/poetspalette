import React from 'react';
import { Copy, Edit3, Loader2, Check } from 'lucide-react';

interface GeneratedFieldsProps {
  content: {
    caption: string;
    hashtags: string[];
    imagePrompt: string;
  } | null;
  isGenerating: boolean;
}

export const GeneratedFields: React.FC<GeneratedFieldsProps> = ({
  content,
  isGenerating
}) => {
  const [copiedField, setCopiedField] = React.useState<string | null>(null);

  const copyToClipboard = async (text: string, field: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  if (isGenerating) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
          <Loader2 className="w-5 h-5 animate-spin text-purple-500" />
          <span>AI is crafting your content...</span>
        </h3>
        
        {/* Loading skeleton */}
        <div className="space-y-4">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-600 rounded w-1/4 mb-2"></div>
            <div className="h-24 bg-gray-700 rounded"></div>
          </div>
          <div className="animate-pulse">
            <div className="h-4 bg-gray-600 rounded w-1/4 mb-2"></div>
            <div className="h-12 bg-gray-700 rounded"></div>
          </div>
          <div className="animate-pulse">
            <div className="h-4 bg-gray-600 rounded w-1/4 mb-2"></div>
            <div className="h-16 bg-gray-700 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!content) return null;

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
        <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full animate-pulse"></div>
        <span>Generated Content</span>
      </h3>

      {/* Generated Caption */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-300">Caption</label>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => copyToClipboard(content.caption, 'caption')}
              className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white transition-colors"
            >
              {copiedField === 'caption' ? (
                <Check className="w-4 h-4 text-green-500" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
            <button className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white transition-colors">
              <Edit3 className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="bg-black/20 border border-white/10 rounded-lg p-4">
          <p className="text-gray-200 leading-relaxed">{content.caption}</p>
        </div>
      </div>

      {/* Generated Hashtags */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-300">Hashtags</label>
          <button
            onClick={() => copyToClipboard(content.hashtags.join(' '), 'hashtags')}
            className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white transition-colors"
          >
            {copiedField === 'hashtags' ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>
        <div className="bg-black/20 border border-white/10 rounded-lg p-4">
          <div className="flex flex-wrap gap-2">
            {content.hashtags.map((hashtag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-full text-sm text-purple-300"
              >
                {hashtag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Generated Image Prompt */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-300">AI Image Prompt</label>
          <button
            onClick={() => copyToClipboard(content.imagePrompt, 'imagePrompt')}
            className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white transition-colors"
          >
            {copiedField === 'imagePrompt' ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>
        <div className="bg-black/20 border border-white/10 rounded-lg p-4">
          <p className="text-gray-200 text-sm italic">{content.imagePrompt}</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <div className="text-sm text-gray-400 flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span>Content ready for review</span>
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/20 rounded-lg text-gray-300 hover:text-white transition-colors text-sm">
            Regenerate
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-white rounded-lg text-sm font-medium transition-all duration-200">
            Publish Story
          </button>
        </div>
      </div>
    </div>
  );
};