import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { BlogPostCard } from './BlogPostCard';
import { useBlog } from '../context/BlogContext';
import { BlogPost } from '../types';

interface BlogListProps {
  onPostClick: (slug: string) => void;
}

export const BlogList: React.FC<BlogListProps> = ({ onPostClick }) => {
  const { posts, searchPosts, config } = useBlog();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('');

  const filteredPosts = React.useMemo(() => {
    let filtered = posts;
    
    if (searchQuery) {
      filtered = searchPosts(searchQuery);
    }
    
    if (selectedTag) {
      filtered = filtered.filter(post => 
        post.tags?.indexOf(selectedTag) !== -1
      );
    }
    
    return filtered;
  }, [posts, searchQuery, selectedTag, searchPosts]);

  // Get all unique tags from posts
  const allTags = React.useMemo(() => {
    const tags = new Set<string>();
    posts.forEach(post => {
      post.tags?.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, [posts]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleTagClick = (tag: string) => {
    setSelectedTag(selectedTag === tag ? '' : tag);
  };

  return (
    <div className={config.customStyles?.list || ''}>
      {/* Search and Filters */}
      {(config.enableSearch || config.enableTags) && (
        <div className="mb-12 space-y-8">
          {config.enableSearch && (
            <div className="relative max-w-lg">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full pl-12 pr-4 py-4 border border-slate-300 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm bg-white text-slate-900 placeholder-slate-500"
              />
            </div>
          )}
          
          {config.enableTags && allTags.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Filter by topic:</h3>
              <div className="flex flex-wrap gap-3">
                {allTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => handleTagClick(tag)}
                    className={`px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                      selectedTag === tag
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:shadow-md'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Posts Grid */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-20">
          <div className="max-w-md mx-auto">
            <div className="mb-6">
              <svg className="mx-auto h-16 w-16 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              {searchQuery || selectedTag ? 'No articles found' : 'No articles available'}
            </h3>
            <p className="text-slate-500 text-lg">
              {searchQuery || selectedTag 
                ? 'Try adjusting your search or filter criteria.' 
                : 'Check back later for new content.'
              }
            </p>
            {(searchQuery || selectedTag) && (
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedTag('');
                }}
                className="mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-2xl hover:bg-blue-700 transition-colors"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid gap-10 md:grid-cols-2">
          {filteredPosts.map(post => (
            <BlogPostCard 
              key={post.slug} 
              post={post} 
              onClick={onPostClick}
            />
          ))}
        </div>
      )}
    </div>
  );
};