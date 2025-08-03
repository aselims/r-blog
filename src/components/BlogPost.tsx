import React from 'react';
import { ArrowLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useBlog } from '../context/BlogContext';

interface BlogPostProps {
  content: string;
  onBackToPosts: () => void;
}

export const BlogPost: React.FC<BlogPostProps> = ({ content, onBackToPosts }) => {
  const { config } = useBlog();

  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden ${config.customStyles?.post || ''}`}>
      <div className="p-8 md:p-12 lg:p-16">
        <button 
          onClick={onBackToPosts}
          className="mb-10 text-blue-600 hover:text-blue-800 flex items-center transition-all hover:bg-blue-50 px-4 py-3 rounded-xl -ml-4 font-medium"
        >
          <ArrowLeft className="h-5 w-5 mr-2" /> Back to all posts
        </button>
        
        <article className="prose prose-xl prose-slate max-w-none prose-headings:text-slate-900 prose-headings:font-bold prose-p:text-slate-700 prose-p:leading-relaxed prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-slate-900 prose-code:bg-slate-100 prose-code:px-2 prose-code:py-1 prose-code:rounded-md prose-code:text-sm prose-code:font-medium prose-blockquote:border-l-blue-500 prose-blockquote:bg-blue-50 prose-blockquote:p-4 prose-blockquote:rounded-r-lg prose-ul:list-disc prose-ol:list-decimal prose-li:marker:text-blue-500">
          <ReactMarkdown>{content}</ReactMarkdown>
        </article>
      </div>
    </div>
  );
};