import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, MessageSquare, Search, ChevronRight, Mail, Send, Check } from 'lucide-react';
import { blogPostsData, BlogPost } from '../data/hotelData';
import { PageHeader } from '../components/PageHeader';

export const Blog: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handlePostClick = (post: BlogPost) => {
    navigate(`/blog/${post.id}`);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  // Filter posts based on search and category
  const filteredPosts = blogPostsData.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                            post.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  // Calculate category counts
  const categories = [
    { name: 'All Categories', count: blogPostsData.length, id: 'all' },
    { name: 'Travel Guide', count: blogPostsData.filter(p => p.category === 'Travel Guide').length, id: 'travel guide' },
    { name: 'Gastronomy', count: blogPostsData.filter(p => p.category === 'Gastronomy').length, id: 'gastronomy' },
    { name: 'Awards & News', count: blogPostsData.filter(p => p.category === 'Awards & News').length, id: 'awards & news' }
  ];

  return (
    <div className="bg-gold-50/10 min-h-screen">
      <PageHeader 
        title="News & Articles" 
        breadcrumbs={[{ label: 'Blog' }]} 
        bgImage="/images/blog1.jpg"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT COLUMN: ARTICLES LIST */}
          <main className="lg:col-span-8 space-y-10">
            {filteredPosts.length === 0 ? (
              <div className="bg-white border border-gray-100 p-16 text-center shadow-sm space-y-3">
                <Search size={36} className="text-gray-300 mx-auto" />
                <h4 className="font-serif font-bold text-lg text-dark-900">No Posts Found</h4>
                <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
                  We couldn't find any articles matching your search criteria. Try a different keyword or category.
                </p>
              </div>
            ) : (
              <div className="space-y-12">
                {filteredPosts.map((post) => (
                  <article 
                    key={post.id}
                    className="bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col group overflow-hidden"
                  >
                    {/* Image */}
                    <div 
                      className="relative overflow-hidden aspect-[16/9] cursor-pointer"
                      onClick={() => handlePostClick(post)}
                    >
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                      />
                      <span className="absolute top-4 left-4 bg-gold-500 text-dark-950 py-1 px-3 text-[10px] font-bold tracking-wider uppercase">
                        {post.category}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-8 space-y-4">
                      {/* Meta */}
                      <div className="flex items-center space-x-4 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                        <div className="flex items-center space-x-1">
                          <Calendar size={12} className="text-gold-500" />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock size={12} className="text-gold-500" />
                          <span>{post.readTime}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MessageSquare size={12} className="text-gold-500" />
                          <span>{post.comments.length} Comments</span>
                        </div>
                      </div>

                      {/* Title */}
                      <h2 
                        onClick={() => handlePostClick(post)}
                        className="font-serif font-bold text-xl sm:text-2xl text-dark-900 hover:text-gold-500 transition-colors cursor-pointer leading-snug"
                      >
                        {post.title}
                      </h2>

                      {/* Excerpt */}
                      <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                        {post.excerpt}
                      </p>

                      {/* Footer CTA */}
                      <div className="pt-4 border-t border-gray-50 flex justify-between items-center">
                        <button
                          onClick={() => handlePostClick(post)}
                          className="text-xs font-bold tracking-widest uppercase text-gold-500 hover:text-gold-600 flex items-center space-x-1 cursor-pointer"
                        >
                          <span>Read Full Article</span>
                          <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </main>

          {/* RIGHT COLUMN: SIDEBAR */}
          <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24 self-start">
            
            {/* Search Widget */}
            <div className="bg-white border border-gray-100 p-6 shadow-sm space-y-3">
              <h4 className="font-serif font-bold text-base text-dark-900 border-b border-gray-100 pb-2">Search Articles</h4>
              <div className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Type keyword..."
                  className="w-full bg-gray-50 border border-gray-200 text-xs py-2.5 pl-3 pr-8 focus:outline-none focus:border-gold-500 transition-colors"
                />
                <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            {/* Categories Widget */}
            <div className="bg-white border border-gray-100 p-6 shadow-sm space-y-4">
              <h4 className="font-serif font-bold text-base text-dark-900 border-b border-gray-100 pb-2">Categories</h4>
              <ul className="space-y-2.5 text-xs font-medium">
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <button
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full flex justify-between items-center pb-1.5 border-b border-gray-50/50 hover:text-gold-500 transition-colors cursor-pointer ${
                        selectedCategory === cat.id ? 'text-gold-500 font-bold' : 'text-gray-500'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="bg-gold-50 text-gold-600 text-[10px] font-bold py-0.5 px-2 rounded-full">
                        {cat.count}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recent Posts Widget */}
            <div className="bg-white border border-gray-100 p-6 shadow-sm space-y-4">
              <h4 className="font-serif font-bold text-base text-dark-900 border-b border-gray-100 pb-2">Recent Posts</h4>
              <div className="space-y-4">
                {blogPostsData.slice(0, 3).map((post) => (
                  <div 
                    key={post.id}
                    onClick={() => handlePostClick(post)}
                    className="flex gap-3 cursor-pointer group"
                  >
                    <img src={post.image} alt="Thumb" className="w-16 h-12 object-cover shrink-0" />
                    <div className="space-y-1 min-w-0">
                      <h5 className="font-serif font-bold text-xs text-dark-900 group-hover:text-gold-500 transition-colors truncate leading-tight">
                        {post.title}
                      </h5>
                      <span className="text-[9px] text-gray-400 font-semibold block uppercase">{post.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter Widget */}
            <div className="bg-dark-950 text-white p-6 shadow-sm space-y-4">
              <h4 className="font-serif font-bold text-base text-white border-b border-gray-800 pb-2">Newsletter</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Subscribe to receive special vacation discounts and seasonal offers.
              </p>
              
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email"
                    className="w-full bg-dark-900 border border-gray-800 text-white text-xs py-2.5 pl-3 pr-8 focus:outline-none focus:border-gold-500"
                  />
                  <Mail size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600" />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-[10px] font-bold tracking-widest uppercase py-2.5 transition-colors cursor-pointer flex items-center justify-center space-x-1"
                >
                  {subscribed ? (
                    <>
                      <Check size={12} />
                      <span>Subscribed!</span>
                    </>
                  ) : (
                    <>
                      <Send size={10} />
                      <span>Subscribe</span>
                    </>
                  )}
                </button>
              </form>
            </div>

          </aside>

        </div>
      </div>
    </div>
  );
};
