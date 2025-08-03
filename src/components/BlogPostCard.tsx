import React from 'react';
import { BlogPost } from '../types';

interface BlogPostCardProps {
  post: BlogPost;
  onClick: (slug: string) => void;
}

export const BlogPostCard: React.FC<BlogPostCardProps> = ({ post, onClick }) => {
  const handleClick = () => {
    onClick(post.slug);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <article 
      className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl hover:border-slate-300 transition-all duration-300 cursor-pointer group hover:-translate-y-2"
      onClick={handleClick}
    >
      <div className="p-8">
        <div className="flex items-center justify-between mb-4">
          <time className="text-sm text-slate-500 font-medium">{formatDate(post.date)}</time>
          {post.readTime && (
            <span className="text-sm text-blue-600 font-semibold bg-blue-50 px-3 py-1 rounded-full">{post.readTime}</span>
          )}
        </div>
        
        <h2 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
          {post.title}
        </h2>
        
        {post.author && (
          <p className="text-sm text-slate-600 mb-4 font-medium">By {post.author}</p>
        )}
        
        <p className="text-slate-600 mb-6 line-clamp-3 leading-relaxed text-base">{post.excerpt}</p>
        
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.slice(0, 3).map((tag, index) => (
              <span 
                key={index}
                className="px-3 py-1.5 bg-slate-100 text-slate-700 text-sm rounded-full hover:bg-blue-100 hover:text-blue-700 transition-colors font-medium"
              >
                {tag}
              </span>
            ))}
            {post.tags.length > 3 && (
              <span className="px-3 py-1.5 bg-slate-100 text-slate-500 text-sm rounded-full font-medium">
                +{post.tags.length - 3} more
              </span>
            )}
          </div>
        )}
        
        <div className="flex items-center justify-between">
          <button 
            className="text-blue-600 font-semibold hover:text-blue-800 transition-colors group-hover:underline flex items-center gap-2"
            onClick={(e) => {
              e.stopPropagation();
              handleClick();
            }}
          >
            Read article 
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>
      </div>
    </article>
  );
};