import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Calendar, Clock, MessageSquare, User, ArrowLeft, Send, Check } from 'lucide-react';
import { blogPostsData, BlogPost } from '../data/hotelData';
import { PageHeader } from '../components/PageHeader';

export const BlogDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Find post by ID
  const post = blogPostsData.find(p => p.id === id);

  if (!post) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
        <h2 className="font-serif text-3xl font-bold text-dark-900">Article Not Found</h2>
        <p className="text-gray-500 text-sm mt-2">The news post you are looking for does not exist or has been removed.</p>
        <Link to="/blog" className="mt-6 bg-gold-500 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase px-6 py-3">
          Back to Blog
        </Link>
      </div>
    );
  }

  // Local comments state
  const [comments, setComments] = useState(post.comments);
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [commentSuccess, setCommentSuccess] = useState(false);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentName && commentText) {
      const newComment = {
        author: commentName,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        text: commentText
      };
      
      setComments([...comments, newComment]);
      setCommentName('');
      setCommentText('');
      setCommentSuccess(true);
      setTimeout(() => setCommentSuccess(false), 4000);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <PageHeader 
        title={post.title} 
        breadcrumbs={[{ label: 'Blog', link: '/blog' }, { label: 'Article' }]} 
        bgImage={post.image}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-16">
        
        {/* Back Link */}
        <Link to="/blog" className="inline-flex items-center space-x-1.5 text-xs font-bold tracking-wider uppercase text-gold-500 hover:text-gold-600 mb-8 transition-colors">
          <ArrowLeft size={14} />
          <span>Back to News list</span>
        </Link>

        {/* Article Body */}
        <article className="space-y-6">
          {/* Meta */}
          <div className="flex flex-wrap gap-4 text-[10px] text-gray-400 font-bold uppercase tracking-wider border-b border-gray-100 pb-4">
            <div className="flex items-center space-x-1">
              <Calendar size={12} className="text-gold-500" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock size={12} className="text-gold-500" />
              <span>{post.readTime}</span>
            </div>
            <div className="flex items-center space-x-1">
              <User size={12} className="text-gold-500" />
              <span>By {post.author}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MessageSquare size={12} className="text-gold-500" />
              <span>{comments.length} Comments</span>
            </div>
          </div>

          {/* Full content */}
          <div className="text-gray-600 text-sm sm:text-base leading-relaxed space-y-6">
            {post.content.split('\n\n').map((paragraph, idx) => {
              // Format lists if paragraph starts with numbers
              if (/^\d+\./.test(paragraph.trim())) {
                const listItems = paragraph.split('\n');
                return (
                  <ol key={idx} className="list-decimal pl-6 space-y-2 text-xs sm:text-sm">
                    {listItems.map((item, lIdx) => (
                      <li key={lIdx} className="pl-1">
                        {item.replace(/^\d+\.\s*/, '')}
                      </li>
                    ))}
                  </ol>
                );
              }
              
              // Standard paragraph
              return <p key={idx}>{paragraph}</p>;
            })}
          </div>
        </article>

        {/* Author Bio Box */}
        <div className="bg-gold-50/20 border border-gold-100/50 p-6 sm:p-8 flex flex-col sm:flex-row gap-5 items-center mt-12">
          <img 
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120" 
            alt={post.author} 
            className="w-16 h-16 rounded-full object-cover border-2 border-gold-500/20"
          />
          <div className="space-y-1.5 text-center sm:text-left">
            <h4 className="font-serif font-bold text-dark-900 text-base">{post.author}</h4>
            <p className="text-[10px] text-gold-600 font-bold uppercase tracking-wider">Hotel Zante Contributor</p>
            <p className="text-xs text-gray-500 leading-relaxed">
              Sharing travel tips, island guides, and the finest local secrets from Zakynthos to help make your vacation truly magical.
            </p>
          </div>
        </div>

        {/* Comments Section */}
        <div className="border-t border-gray-100 pt-12 mt-12 space-y-8">
          <h3 className="font-serif font-bold text-xl text-dark-900 flex items-center space-x-2">
            <MessageSquare size={20} className="text-gold-500" />
            <span>Comments ({comments.length})</span>
          </h3>

          {/* Comments List */}
          {comments.length === 0 ? (
            <p className="text-xs text-gray-400 italic">No comments yet. Be the first to share your thoughts!</p>
          ) : (
            <div className="space-y-4">
              {comments.map((comment, idx) => (
                <div key={idx} className="bg-gold-50/10 border border-gold-100/30 p-5 rounded text-xs sm:text-sm">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-dark-900">{comment.author}</span>
                    <span className="text-[10px] text-gray-400 font-semibold uppercase">{comment.date}</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{comment.text}</p>
                </div>
              ))}
            </div>
          )}

          {/* Write Comment Form */}
          <div className="bg-gold-50/10 border border-gold-100/20 p-6 sm:p-8">
            <h4 className="font-serif font-bold text-lg text-dark-900 mb-4">Leave a Comment</h4>
            
            {commentSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 text-xs mb-4 flex items-center space-x-2">
                <Check size={14} className="text-emerald-500" />
                <span>Your comment has been posted successfully!</span>
              </div>
            )}

            <form onSubmit={handleAddComment} className="space-y-4">
              <div className="flex flex-col space-y-1.5">
                <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Your Name *</label>
                <input
                  type="text"
                  required
                  value={commentName}
                  onChange={(e) => setCommentName(e.target.value)}
                  className="w-full bg-white border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              
              <div className="flex flex-col space-y-1.5">
                <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Your Comment *</label>
                <textarea
                  required
                  rows={4}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="w-full bg-white border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors resize-none"
                  placeholder="Share your thoughts..."
                />
              </div>

              <button
                type="submit"
                className="bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-[10px] font-bold tracking-widest uppercase px-6 py-3 transition-colors cursor-pointer flex items-center space-x-1.5"
              >
                <Send size={11} />
                <span>Post Comment</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
};
