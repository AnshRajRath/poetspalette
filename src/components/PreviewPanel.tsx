import React from 'react';
import { Eye, Smartphone, Monitor, Tablet } from 'lucide-react';

interface PreviewPanelProps {
  content: {
    caption: string;
    hashtags: string[];
    imagePrompt: string;
  } | null;
  isGenerating: boolean;
}

export const PreviewPanel: React.FC<PreviewPanelProps> = ({ content, isGenerating }) => {
  const [previewMode, setPreviewMode] = React.useState<'mobile' | 'desktop' | 'tablet'>('mobile');

  const previewModes = [
    { id: 'mobile' as const, icon: Smartphone, label: 'Mobile' },
    { id: 'tablet' as const, icon: Tablet, label: 'Tablet' },
    { id: 'desktop' as const, icon: Monitor, label: 'Desktop' },
  ];

  return (
    <div className="w-96 bg-black/20 backdrop-blur-lg border-l border-white/10 p-4 overflow-y-auto">
      <div className="space-y-4">
        {/* Preview Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Eye className="w-4 h-4 text-gray-400" />
            <h3 className="text-sm font-medium text-gray-300">Live Preview</h3>
          </div>
          
          {/* Preview Mode Selector */}
          <div className="flex items-center space-x-1 bg-white/5 rounded-lg p-1">
            {previewModes.map(({ id, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setPreviewMode(id)}
                className={`p-1.5 rounded transition-colors ${
                  previewMode === id 
                    ? 'bg-purple-500 text-white' 
                    : 'text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-3 h-3" />
              </button>
            ))}
          </div>
        </div>

        {/* Preview Container */}
        <div className="flex justify-center">
          <div className={`bg-white/5 border border-white/10 rounded-xl overflow-hidden transition-all duration-300 ${
            previewMode === 'mobile' ? 'w-64 h-96' :
            previewMode === 'tablet' ? 'w-72 h-80' :
            'w-80 h-72'
          }`}>
            
            {/* Mock Social Media Post */}
            <div className="h-full flex flex-col">
              {/* Post Header */}
              <div className="p-3 border-b border-white/10 flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">PP</span>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">poet_palette</p>
                  <p className="text-gray-400 text-xs">Just now</p>
                </div>
              </div>

              {/* Post Image */}
              <div className="flex-1 bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-cyan-500/20 flex items-center justify-center">
                {isGenerating ? (
                  <div className="text-center space-y-2">
                    <div className="w-12 h-12 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto"></div>
                    <p className="text-xs text-gray-400">Generating image...</p>
                  </div>
                ) : content ? (
                  <div className="text-center space-y-2 p-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mx-auto">
                      <span className="text-white text-xs">AI</span>
                    </div>
                    <p className="text-xs text-gray-300 italic">{content.imagePrompt.slice(0, 50)}...</p>
                  </div>
                ) : (
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 bg-gray-600 rounded-lg mx-auto"></div>
                    <p className="text-xs text-gray-400">Awaiting content...</p>
                  </div>
                )}
              </div>

              {/* Post Content */}
              <div className="p-3 space-y-2">
                {isGenerating ? (
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-600 rounded animate-pulse"></div>
                    <div className="h-3 bg-gray-600 rounded w-3/4 animate-pulse"></div>
                    <div className="flex space-x-1">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="h-4 w-12 bg-gray-600 rounded animate-pulse"></div>
                      ))}
                    </div>
                  </div>
                ) : content ? (
                  <div className="space-y-2">
                    <p className="text-white text-xs leading-relaxed">
                      {content.caption.slice(0, 120)}
                      {content.caption.length > 120 ? '...' : ''}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {content.hashtags.slice(0, 3).map((hashtag, index) => (
                        <span key={index} className="text-cyan-400 text-xs">
                          {hashtag}
                        </span>
                      ))}
                      {content.hashtags.length > 3 && (
                        <span className="text-gray-400 text-xs">
                          +{content.hashtags.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-gray-400 text-xs italic">
                      Your generated content will appear here...
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Preview Stats */}
        {content && !isGenerating && (
          <div className="bg-white/5 rounded-lg p-3 space-y-2">
            <h4 className="text-sm font-medium text-gray-300">Content Analysis</h4>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-gray-400">
                <span>Caption length:</span>
                <span className={content.caption.length > 280 ? 'text-orange-400' : 'text-green-400'}>
                  {content.caption.length} chars
                </span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Hashtags:</span>
                <span className="text-cyan-400">{content.hashtags.length}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Readability:</span>
                <span className="text-green-400">Excellent</span>
              </div>
            </div>
          </div>
        )}

        {/* Platform Options */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-300">Publish To</h4>
          <div className="space-y-2">
            {['Instagram', 'Twitter', 'LinkedIn', 'Facebook'].map((platform) => (
              <label key={platform} className="flex items-center space-x-3 text-sm">
                <input 
                  type="checkbox" 
                  className="rounded border-gray-600 bg-white/5 text-purple-500 focus:ring-purple-500/20"
                  defaultChecked={platform === 'Instagram'}
                />
                <span className="text-gray-300">{platform}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};