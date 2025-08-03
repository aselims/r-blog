import React from 'react';
import { ArrowLeft, Share2 } from 'lucide-react';
import { useBlog } from '../context/BlogContext';

interface BlogHeaderProps {
  isPostView?: boolean;
  onShare?: () => void;
}

export const BlogHeader: React.FC<BlogHeaderProps> = ({ 
  isPostView = false, 
  onShare 
}) => {
  const { config } = useBlog();

  const handleBack = () => {
    if (config.onNavigateBack) {
      config.onNavigateBack();
    } else {
      window.history.back();
    }
  };

  const handleShare = () => {
    if (onShare) {
      onShare();
    } else {
      const url = window.location.href;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
          alert('Link copied to clipboard!');
        });
      }
    }
  };

  return (
    <header className={`bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-10 ${config.customStyles?.header || ''}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            {isPostView && (
              <button 
                onClick={handleBack}
                className="mr-4 p-2 rounded-xl hover:bg-slate-100 transition-colors"
                aria-label="Go back"
              >
                <ArrowLeft className="h-5 w-5 text-slate-600" />
              </button>
            )}
            <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
              {config.title}
            </h1>
          </div>
          {isPostView && config.enableShare && (
            <button
              onClick={handleShare}
              className="p-3 rounded-xl hover:bg-slate-100 text-slate-600 transition-colors"
              aria-label="Share post"
            >
              <Share2 className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};