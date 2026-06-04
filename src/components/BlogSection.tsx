import React from 'react';
import { Calendar, User, Clock, MessageSquare } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { blogPostsData } from '../data/hotelData';

export const BlogSection: React.FC = () => {
  const { setActiveBlogModal } = useBooking();

  return (
    <section id="news" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-gold-500 font-sans text-xs font-bold tracking-[0.2em] uppercase block">
            Our News & Events
          </span>
          <h2 className="text-dark-900 font-serif text-3xl sm:text-4xl font-bold leading-tight">
            Latest News & Articles
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Stay up to date with the latest stories, travel guides, culinary secrets, and exciting announcements from Zante Hotel & Spa.
          </p>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4"></div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPostsData.map((post) => (
            <article 
              key={post.id} 
              className="bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Post Image */}
              <div className="relative overflow-hidden aspect-[16/10]">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Category Badge */}
                <span className="absolute top-4 left-4 bg-gold-500 text-dark-950 py-1 px-3 text-[10px] font-bold tracking-wider uppercase">
                  {post.category}
                </span>
              </div>

              {/* Post Content */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  {/* Meta Tags */}
                  <div className="flex items-center space-x-4 text-[10px] text-gray-500 font-semibold uppercase tracking-wider">
                    <div className="flex items-center space-x-1">
                      <Calendar size={11} className="text-gold-500" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock size={11} className="text-gold-500" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 
                    onClick={() => setActiveBlogModal(post)}
                    className="font-serif font-bold text-lg text-dark-900 group-hover:text-gold-500 transition-colors cursor-pointer line-clamp-2 leading-snug"
                  >
                    {post.title}
                  </h3>
                  
                  {/* Excerpt */}
                  <p className="text-gray-500 text-xs leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                {/* Footer Link */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <button
                    onClick={() => setActiveBlogModal(post)}
                    className="text-[10px] font-bold tracking-widest uppercase text-gold-500 hover:text-gold-600 flex items-center space-x-1 cursor-pointer"
                  >
                    <span>Read Full Post</span>
                    <span className="transform translate-x-0 group-hover:translate-x-1.5 transition-transform duration-300">→</span>
                  </button>
                  
                  <div className="flex items-center space-x-1 text-[10px] text-gray-400 font-semibold uppercase">
                    <MessageSquare size={11} />
                    <span>{post.comments.length} Comments</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
