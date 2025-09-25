import React, { useState, useRef } from 'react';
import { Type, Image, Mic, Upload, X, FileImage, Loader2 } from 'lucide-react';
import { AudioVisualizer } from './AudioVisualizer';

interface OmniInputProps {
  value: string;
  onChange: (value: string) => void;
}

type InputMode = 'text' | 'image' | 'audio';
type ProcessingState = 'idle' | 'processing' | 'success' | 'error';

export const OmniInput: React.FC<OmniInputProps> = ({ value, onChange }) => {
  const [activeMode, setActiveMode] = useState<InputMode>('text');
  const [processingState, setProcessingState] = useState<ProcessingState>('idle');
  const [isRecording, setIsRecording] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleImageUpload = async (file: File) => {
    setProcessingState('processing');
    
    // Simulate OCR processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock OCR result
    const mockOCRText = "This is extracted text from the uploaded image. The OCR service has successfully processed your image and converted the visual text content into editable text format.";
    onChange(value + (value ? '\n\n' : '') + mockOCRText);
    setProcessingState('success');
    
    setTimeout(() => setProcessingState('idle'), 1000);
  };

  const handleAudioRecording = async () => {
    if (!isRecording) {
      setIsRecording(true);
      setActiveMode('audio');
      
      // Simulate recording for 3 seconds
      setTimeout(async () => {
        setIsRecording(false);
        setProcessingState('processing');
        
        // Simulate speech-to-text processing
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Mock transcription result
        const mockTranscription = "This is a transcribed text from your audio recording. The speech-to-text service has successfully converted your spoken words into text format.";
        onChange(value + (value ? '\n\n' : '') + mockTranscription);
        setProcessingState('success');
        
        setTimeout(() => {
          setProcessingState('idle');
          setActiveMode('text');
        }, 1000);
      }, 3000);
    }
  };

  const clearInput = () => {
    onChange('');
    setProcessingState('idle');
    setActiveMode('text');
  };

  const modes = [
    { 
      id: 'text' as InputMode, 
      icon: Type, 
      label: 'Type', 
      active: activeMode === 'text' 
    },
    { 
      id: 'image' as InputMode, 
      icon: Image, 
      label: 'OCR', 
      active: activeMode === 'image' 
    },
    { 
      id: 'audio' as InputMode, 
      icon: Mic, 
      label: 'Speech', 
      active: activeMode === 'audio' || isRecording 
    },
  ];

  return (
    <div className="space-y-4">
      {/* Mode Selector */}
      <div className="flex items-center space-x-2">
        {modes.map(({ id, icon: Icon, label, active }) => (
          <button
            key={id}
            onClick={() => setActiveMode(id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              active
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="text-sm font-medium">{label}</span>
          </button>
        ))}
      </div>

      {/* Main Input Area */}
      <div className={`relative border-2 rounded-xl transition-all duration-300 ${
        activeMode === 'text' 
          ? 'border-purple-500/50 bg-white/5' 
          : 'border-white/20 bg-white/5'
      }`}>
        
        {/* Text Input Mode */}
        {activeMode === 'text' && (
          <div className="p-4">
            <textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Start typing your ideas, paste content, or switch to image/audio input..."
              className="w-full min-h-[120px] bg-transparent text-white placeholder-gray-400 resize-none outline-none text-sm leading-relaxed"
              style={{ lineHeight: '1.6' }}
            />
          </div>
        )}

        {/* Image Upload Mode */}
        {activeMode === 'image' && (
          <div className="p-6">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleImageUpload(file);
              }}
            />
            
            {processingState === 'processing' ? (
              <div className="flex flex-col items-center justify-center py-8 space-y-4">
                <Loader2 className="w-8 h-8 text-purple-500 animate-spin" />
                <p className="text-gray-300">Processing image with OCR...</p>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-600 hover:border-purple-500 rounded-lg p-8 text-center cursor-pointer transition-colors group"
              >
                <FileImage className="w-12 h-12 text-gray-400 group-hover:text-purple-500 mx-auto mb-4 transition-colors" />
                <p className="text-gray-300 group-hover:text-white transition-colors">
                  Click to upload an image or drag and drop
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Supports JPG, PNG, WEBP
                </p>
              </div>
            )}
          </div>
        )}

        {/* Audio Recording Mode */}
        {activeMode === 'audio' && (
          <div className="p-6">
            {isRecording ? (
              <div className="flex flex-col items-center justify-center py-8 space-y-6">
                <AudioVisualizer isActive={isRecording} />
                <p className="text-cyan-400 font-medium">Recording... Speak now</p>
                <div className="flex items-center space-x-2 text-sm text-gray-400">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span>Recording will auto-stop in 3 seconds</span>
                </div>
              </div>
            ) : processingState === 'processing' ? (
              <div className="flex flex-col items-center justify-center py-8 space-y-4">
                <Loader2 className="w-8 h-8 text-cyan-500 animate-spin" />
                <p className="text-gray-300">Converting speech to text...</p>
              </div>
            ) : (
              <div className="text-center py-8">
                <button
                  onClick={handleAudioRecording}
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white px-6 py-3 rounded-lg flex items-center space-x-2 mx-auto transition-all duration-200 shadow-lg hover:shadow-cyan-500/20"
                >
                  <Mic className="w-5 h-5" />
                  <span>Start Recording</span>
                </button>
                <p className="text-sm text-gray-500 mt-4">
                  Click to record audio or upload an audio file
                </p>
              </div>
            )}
          </div>
        )}

        {/* Success/Error States */}
        {processingState === 'success' && (
          <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-xs">
            ✓ Success
          </div>
        )}

        {/* Clear Button */}
        {value && (
          <button
            onClick={clearInput}
            className="absolute top-2 right-2 p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Character Count */}
      {value && (
        <div className="text-xs text-gray-500 text-right">
          {value.length} characters
        </div>
      )}
    </div>
  );
};