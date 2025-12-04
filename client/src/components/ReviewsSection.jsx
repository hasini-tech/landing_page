import React, { useState, useEffect } from 'react';
import { Instagram, Play, Heart, Loader2, AlertCircle, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';

const ReviewsSection = () => {
  const [instagramPosts, setInstagramPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [debugInfo, setDebugInfo] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const INSTAGRAM_USER_ID = "17841462114272706";
  const ACCESS_TOKEN ="EAApZAXWFzsXgBQO3JCw9ogoMpDuRQqfOLZB2ZAjuc1ocKZBXZB4TEsZAa9Ay1uStu7H0e6OBq6g6jYWBFN0uaq9vZBOneEAas3ZCOvpS0wV9MJV7RDVFOr2r1t3CO3CX4jsbrENmB4clZBYwfHBY5wlDlBexJUzZBrT9MvDGCNGMwaevDX0rZBFicDZBuz8pDVmq5ZCZAVOAZDZD";

  useEffect(() => {
    fetchInstagramPosts();
  }, []);

  // Auto-scroll carousel
  useEffect(() => {
    if (!isAutoPlaying || instagramPosts.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.ceil(instagramPosts.length / 3));
    }, 4000);
    
    return () => clearInterval(interval);
  }, [isAutoPlaying, instagramPosts.length]);

  const fetchInstagramPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      setDebugInfo(null);

      const userUrl = `https://graph.facebook.com/v19.0/${INSTAGRAM_USER_ID}?fields=id,username&access_token=${ACCESS_TOKEN}`;
      
      const userResponse = await fetch(userUrl);
      const userData = await userResponse.json();
      
      if (!userResponse.ok) {
        throw new Error(`User API Error: ${userData.error?.message || 'Unknown error'}`);
      }
      
      const mediaUrl = `https://graph.facebook.com/v19.0/${INSTAGRAM_USER_ID}/media?fields=id,media_type,media_url,thumbnail_url,caption,permalink,timestamp,like_count,comments_count&access_token=${ACCESS_TOKEN}&limit=12`;
      
      const response = await fetch(mediaUrl);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(`Media API Error: ${data.error?.message || 'Unknown error'}`);
      }

      if (!data.data || data.data.length === 0) {
        throw new Error('No posts found. Make sure you have posts on your Instagram account.');
      }

      const posts = data.data.map((item) => {
        const isReel = item.media_type === "VIDEO";
        
        let title = "Instagram Post";
        if (item.caption) {
          const cleanCaption = item.caption.replace(/\n/g, ' ');
          const words = cleanCaption.split(' ').slice(0, 6).join(' ');
          title = words + (cleanCaption.split(' ').length > 6 ? '...' : '');
        }

        return {
          id: item.id,
          url: item.permalink,
          type: isReel ? 'reel' : 'post',
          title: title || (isReel ? 'Instagram Reel' : 'Instagram Post'),
          mediaUrl: item.media_url,
          thumbnailUrl: item.thumbnail_url || item.media_url,
          timestamp: item.timestamp,
          likes: item.like_count || 0,
          comments: item.comments_count || 0,
          caption: item.caption ? item.caption.substring(0, 100) + (item.caption.length > 100 ? '...' : '') : null
        };
      });

      setInstagramPosts(posts);
      setDebugInfo({
        user: userData.username,
        postsCount: posts.length,
        lastUpdated: new Date().toLocaleTimeString()
      });
      setLoading(false);
      
    } catch (err) {
      console.error('Instagram API Error Details:', err);
      setError(err.message);
      setLoading(false);
      setInstagramPosts([]);
    }
  };

  const refreshPosts = () => {
    fetchInstagramPosts();
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(instagramPosts.length / 3));
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(instagramPosts.length / 3)) % Math.ceil(instagramPosts.length / 3));
  };

  const goToSlide = (index) => {
    setIsAutoPlaying(false);
    setCurrentSlide(index);
  };

  if (loading) {
    return (
      <div style={{ 
        padding: '60px 20px', 
        textAlign: 'center',
        backgroundColor: '#f8fafc',
        borderRadius: '12px',
        margin: '20px 0'
      }}>
        <Loader2 className="animate-spin" size={48} color="#667eea" style={{ margin: '0 auto 20px' }} />
        <p style={{ color: '#64748b', fontSize: '16px' }}>
          Loading Instagram posts from @dietitian_karpagam...
        </p>
      </div>
    );
  }

  return (
    <section style={{ 
      padding: '60px 20px', 
      background: '#ffffff',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative background elements */}
      <div style={{
        position: 'absolute',
        top: '-100px',
        right: '-100px',
        width: '300px',
        height: '300px',
        background: 'rgba(102, 126, 234, 0.05)',
        borderRadius: '50%',
        filter: 'blur(60px)'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-150px',
        left: '-150px',
        width: '400px',
        height: '400px',
        background: 'rgba(118, 75, 162, 0.05)',
        borderRadius: '50%',
        filter: 'blur(80px)'
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ 
          textAlign: 'center',
          marginBottom: '50px'
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            background: '#00ba76',
            padding: '8px 20px',
            borderRadius: '30px',
            marginBottom: '20px'
          }}>
            <Instagram size={20} color="#fff" />
            <span style={{ color: '#fff', fontSize: '14px', fontWeight: '600' }}>
              @dietitian_karpagam
            </span>
          </div>
          
          <h2 style={{ 
            fontSize: '42px', 
            fontWeight: '700', 
            color: '#1e293b',
            margin: '0 0 15px 0'
          }}>
            From Our Instagram
          </h2>
          
          <p style={{
            color: '#64748b',
            fontSize: '18px',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
           Science-backed guidance and real-life nutrition content curated from our Instagram feed.
          </p>
        </div>

        {error && (
          <div style={{ 
            background: '#fff', 
            borderRadius: '12px',
            padding: '24px',
            marginBottom: '40px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <AlertCircle color="#dc2626" />
              <div>
                <h3 style={{ color: '#dc2626', margin: '0 0 8px 0' }}>
                  Could not load Instagram posts
                </h3>
                <p style={{ color: '#57534e', marginBottom: '12px' }}>{error}</p>
                
                <div style={{ 
                  background: '#f8fafc', 
                  padding: '12px', 
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontFamily: 'monospace',
                  marginBottom: '12px'
                }}>
                  User ID: {INSTAGRAM_USER_ID}<br/>
                  Token: {ACCESS_TOKEN ? '✓ Present' : '✗ Missing'}
                </div>
                
                <p style={{ fontSize: '14px', color: '#57534e' }}>
                  <strong>Solution steps:</strong><br/>
                  1. Check if the Instagram account is a Business/Creator account<br/>
                  2. Verify the access token is valid and not expired<br/>
                  3. Make sure the token has instagram_basic and pages_show_list permissions<br/>
                  4. Ensure your Facebook App is in Live mode (or you're added as a tester)
                </p>
              </div>
            </div>
          </div>
        )}

        {debugInfo && (
          <div style={{ 
            textAlign: 'center',
            marginBottom: '30px'
          }}>
            <button
              onClick={refreshPosts}
              style={{
                padding: '10px 24px',
                background: '#00ba76',
                color: 'white',
                border: 'none',
                borderRadius: '30px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '600',
                boxShadow: '0 4px 12px rgba(0, 186, 118, 0.3)',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 16px rgba(0, 186, 118, 0.4)';
                e.target.style.background = '#00a569';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 12px rgba(0, 186, 118, 0.3)';
                e.target.style.background = '#00ba76';
              }}
            >
              ↻ Refresh Posts
            </button>
          </div>
        )}

        {instagramPosts.length > 0 ? (
          <div style={{ position: 'relative' }}>
            {/* Carousel Container */}
            <div style={{
              overflow: 'hidden',
              borderRadius: '20px',
              position: 'relative'
            }}>
              <div style={{
                display: 'flex',
                transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: `translateX(-${currentSlide * 100}%)`
              }}>
                {Array.from({ length: Math.ceil(instagramPosts.length / 3) }).map((_, slideIndex) => (
                  <div
                    key={slideIndex}
                    style={{
                      minWidth: '100%',
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: '24px',
                      padding: '10px'
                    }}
                  >
                    {instagramPosts.slice(slideIndex * 3, slideIndex * 3 + 3).map((post, postIndex) => (
                      <a
                        key={post.id}
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'block',
                          background: 'white',
                          borderRadius: '16px',
                          overflow: 'hidden',
                          textDecoration: 'none',
                          color: '#1e293b',
                          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
                          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                          position: 'relative',
                          animation: `fadeInUp 0.6s ease-out ${postIndex * 0.1}s both`
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'translateY(-12px) scale(1.02)';
                          e.currentTarget.style.boxShadow = '0 20px 50px rgba(0, 0, 0, 0.25)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'translateY(0) scale(1)';
                          e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
                        }}
                      >
                        {/* Thumbnail/Preview */}
                        <div style={{ 
                          position: 'relative', 
                          height: '250px',
                          backgroundColor: post.type === 'reel' ? '#000' : '#f8fafc',
                          overflow: 'hidden'
                        }}>
                          {post.thumbnailUrl ? (
                            <img 
                              src={post.thumbnailUrl} 
                              alt={post.title}
                              style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                transition: 'transform 0.6s ease'
                              }}
                              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1) rotate(2deg)'}
                              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1) rotate(0deg)'}
                            />
                          ) : (
                            <div style={{
                              width: '100%',
                              height: '100%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: post.type === 'reel' ? 'white' : '#64748b',
                              fontSize: '48px'
                            }}>
                              {post.type === 'reel' ? '🎬' : '📷'}
                            </div>
                          )}
                          
                          {/* Gradient overlay */}
                          <div style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: '50%',
                            background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)',
                            pointerEvents: 'none'
                          }} />
                          
                          {/* Play button for reels */}
                          {post.type === 'reel' && (
                            <div style={{
                              position: 'absolute',
                              top: '50%',
                              left: '50%',
                              transform: 'translate(-50%, -50%)',
                              background: 'linear-gradient(135deg, #E4405F, #C13584)',
                              borderRadius: '50%',
                              width: '70px',
                              height: '70px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              backdropFilter: 'blur(8px)',
                              boxShadow: '0 8px 20px rgba(228, 64, 95, 0.4)',
                              transition: 'transform 0.3s'
                            }}>
                              <Play size={28} color="white" fill="white" style={{ marginLeft: '4px' }} />
                            </div>
                          )}
                          
                          {/* Type badge */}
                          <div style={{
                            position: 'absolute',
                            top: '16px',
                            right: '16px',
                            background: post.type === 'reel' 
                              ? 'linear-gradient(135deg, #E4405F, #C13584)' 
                              : 'linear-gradient(135deg, #667eea, #764ba2)',
                            color: 'white',
                            padding: '6px 14px',
                            borderRadius: '20px',
                            fontSize: '11px',
                            fontWeight: '700',
                            letterSpacing: '0.5px',
                            backdropFilter: 'blur(8px)',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                          }}>
                            {post.type === 'reel' ? '▶ REEL' : '● POST'}
                          </div>
                        </div>
                        
                        {/* Content */}
                        <div style={{ padding: '24px' }}>
                          <div style={{ 
                            display: 'flex', 
                            alignItems: 'flex-start', 
                            gap: '10px',
                            marginBottom: '12px'
                          }}>
                            <div style={{
                              background: 'linear-gradient(135deg, #667eea, #764ba2)',
                              borderRadius: '8px',
                              padding: '8px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}>
                              {post.type === 'reel' ? (
                                <Play size={16} color="white" />
                              ) : (
                                <Heart size={16} color="white" />
                              )}
                            </div>
                            <h3 style={{ 
                              margin: 0, 
                              fontSize: '16px', 
                              fontWeight: '700',
                              lineHeight: '1.4',
                              flex: 1,
                              color: '#1e293b'
                            }}>
                              {post.title}
                            </h3>
                          </div>
                          
                          {post.caption && (
                            <p style={{
                              fontSize: '14px',
                              color: '#64748b',
                              margin: '0 0 16px 0',
                              lineHeight: '1.6',
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden'
                            }}>
                              {post.caption}
                            </p>
                          )}
                          
                          <div style={{ 
                            display: 'flex', 
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            paddingTop: '16px',
                            borderTop: '1px solid #e2e8f0'
                          }}>
                            <span style={{ 
                              fontSize: '12px', 
                              color: '#94a3b8',
                              fontWeight: '500'
                            }}>
                              {formatDate(post.timestamp)}
                            </span>
                            
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                              {post.likes > 0 && (
                                <span style={{ 
                                  fontSize: '13px', 
                                  color: '#E4405F', 
                                  display: 'flex', 
                                  alignItems: 'center', 
                                  gap: '4px',
                                  fontWeight: '600'
                                }}>
                                  ❤️ {post.likes}
                                </span>
                              )}
                              <ExternalLink size={16} color="#00ba76" />
                            </div>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            {instagramPosts.length > 3 && (
              <>
                <button
                  onClick={prevSlide}
                  style={{
                    position: 'absolute',
                    left: '-60px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(255, 255, 255, 0.95)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '50px',
                    height: '50px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                    transition: 'all 0.3s',
                    zIndex: 10
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-50%) scale(1.1)';
                    e.target.style.boxShadow = '0 12px 32px rgba(0,0,0,0.25)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(-50%) scale(1)';
                    e.target.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)';
                  }}
                >
                  <ChevronLeft size={24} color="#00ba76" strokeWidth={3} />
                </button>

                <button
                  onClick={nextSlide}
                  style={{
                    position: 'absolute',
                    right: '-60px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(255, 255, 255, 0.95)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '50px',
                    height: '50px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                    transition: 'all 0.3s',
                    zIndex: 10
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-50%) scale(1.1)';
                    e.target.style.boxShadow = '0 12px 32px rgba(0,0,0,0.25)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(-50%) scale(1)';
                    e.target.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)';
                  }}
                >
                  <ChevronRight size={24} color="#00ba76" strokeWidth={3} />
                </button>
              </>
            )}

            {/* Dots Navigation */}
            {instagramPosts.length > 3 && (
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '12px',
                marginTop: '40px'
              }}>
                {Array.from({ length: Math.ceil(instagramPosts.length / 3) }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    style={{
                      width: currentSlide === index ? '40px' : '12px',
                      height: '12px',
                      borderRadius: '6px',
                      border: 'none',
                      background: currentSlide === index 
                        ? '#00ba76' 
                        : '#e2e8f0',
                      cursor: 'pointer',
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      boxShadow: currentSlide === index 
                        ? '0 4px 12px rgba(0, 186, 118, 0.4)' 
                        : 'none'
                    }}
                    onMouseEnter={(e) => {
                      if (currentSlide !== index) {
                        e.target.style.background = '#cbd5e1';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (currentSlide !== index) {
                        e.target.style.background = '#e2e8f0';
                      }
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        ) : !error && (
          <div style={{ 
            textAlign: 'center', 
            padding: '60px 20px',
            background: '#f8fafc',
            borderRadius: '20px',
            border: '2px dashed #e2e8f0'
          }}>
            <Instagram size={48} color="#94a3b8" style={{ marginBottom: '16px' }} />
            <p style={{ color: '#64748b', fontSize: '16px' }}>
              No Instagram posts found. Please check your account settings.
            </p>
          </div>
        )}

        {/* View All Link */}
        <div style={{ 
          marginTop: '50px', 
          textAlign: 'center'
        }}>
          <a
            href="https://www.instagram.com/dietitian_karpagam/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: '#00ba76',
              color: 'white',
              textDecoration: 'none',
              fontSize: '16px',
              fontWeight: '600',
              padding: '14px 32px',
              borderRadius: '30px',
              transition: 'all 0.3s',
              boxShadow: '0 8px 24px rgba(0, 186, 118, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-3px)';
              e.target.style.boxShadow = '0 12px 32px rgba(0, 186, 118, 0.4)';
              e.target.style.background = '#00a569';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 8px 24px rgba(0, 186, 118, 0.3)';
              e.target.style.background = '#00ba76';
            }}
          >
            View all posts on Instagram
            <ExternalLink size={18} />
          </a>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default ReviewsSection;
