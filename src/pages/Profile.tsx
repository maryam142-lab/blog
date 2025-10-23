import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Edit, Trash } from 'lucide-react';

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  category: string;
  tags: string[];
  image?: string;
}

const Profile: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [userPosts, setUserPosts] = useState<Post[]>([]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const posts = JSON.parse(localStorage.getItem('posts') || '[]');
    const filteredPosts = posts.filter((post: Post) => post.author === user.username);
    setUserPosts(filteredPosts);
  }, [user, navigate]);

  const deletePost = (postId: number) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      const posts = JSON.parse(localStorage.getItem('posts') || '[]');
      const updatedPosts = posts.filter((post: Post) => post.id !== postId);
      localStorage.setItem('posts', JSON.stringify(updatedPosts));
      setUserPosts((prev) => prev.filter(post => post.id !== postId));
    }
  };

  if (!user) return null;

  // helper for initials fallback
  const initials = user.username
    ? user.username.split(' ').map((s: string) => s[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  return (
    <div className="profile-scene min-h-screen py-10">
      <style>{`
        /* overall night vignette + corkboard */
        .profile-scene {
          background: radial-gradient(900px 420px at 50% 10%, rgba(12,10,15,0.5), rgba(3,3,6,0.92)),
                      linear-gradient(180deg, #0b0c10 0%, #050507 100%);
          color: #efeaf0;
          display:flex;
          align-items:flex-start;
          justify-content:center;
          padding-bottom: 80px;
        }

        .container {
          width: 100%;
          max-width: 1100px;
          padding: 20px;
          box-sizing: border-box;
        }

        /* header card (lamp photo + name + twinkle) */
        .header {
          display:flex;
          gap:18px;
          align-items:center;
          margin-bottom: 26px;
        }

        /* little lamp-framed circular profile */
        .profile-photo {
          width:84px;
          height:84px;
          border-radius: 999px;
          display:flex;
          align-items:center;
          justify-content:center;
          position:relative;
          box-shadow: 0 10px 36px rgba(0,0,0,0.6);
          background: linear-gradient(180deg,#1a1618,#0f0d0f);
          padding:6px;
          border: 6px solid transparent;
        }

        /* lit edge: warm amber ring */
        .profile-photo .inner {
          width:100%;
          height:100%;
          border-radius:999px;
          overflow:hidden;
          display:flex;
          align-items:center;
          justify-content:center;
          background: linear-gradient(180deg, #111, #0b0b0b);
          position:relative;
        }
        .profile-photo.lit {
          border-image: conic-gradient(from 200deg, #ffebbb, #ffd07a, #ffb95a) 1;
          box-shadow: 0 14px 48px rgba(255,180,60,0.12), 0 6px 18px rgba(0,0,0,0.6);
        }

        .avatar-initials {
          width:64px; height:64px; border-radius:999px; background: linear-gradient(180deg,#f7e6c0,#f0d39a);
          display:flex; align-items:center; justify-content:center; font-weight:700; color:#3b2a12; font-size:20px;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.6);
        }

        /* tiny twinkle next to name */
        .username-wrap { display:flex; align-items:center; gap:10px; position:relative;}
        .twinkle {
          width:10px; height:10px; border-radius:50%;
          background: radial-gradient(circle at 30% 30%, #fff, #ffe9a6 40%, #ffd16a 60%);
          box-shadow: 0 0 12px rgba(255,210,100,0.7);
          opacity:0.0;
          transform: scale(.6);
        }
        .twinkle.animate {
          animation: twinklePulse 4s ease-in-out infinite;
          opacity:1;
        }
        @keyframes twinklePulse {
          0% { transform: scale(.6); opacity:0.0; filter: blur(0px); }
          8% { transform: scale(1.05); opacity:1; filter: blur(.2px); }
          28% { transform: scale(.95); opacity:0.9; }
          60% { transform: scale(.8); opacity:0.4; }
          100% { transform: scale(.6); opacity:0.0; }
        }

        .display-name { font-size:1.6rem; font-weight:700; color:#fff; margin:0; }
        .display-email { margin-top:4px; color:#bfb7c2; font-size:.95rem; }

        /* corkboard area */
        .corkboard {
          margin-top: 8px;
          background:
            linear-gradient(180deg, rgba(255,255,255,0.02), rgba(0,0,0,0.04)),
            repeating-linear-gradient( -45deg, rgba(0,0,0,0.02) 0 2px, transparent 2px 8px),
            #6c4f2b;
          border-radius: 14px;
          padding: 28px;
          box-shadow: 0 28px 80px rgba(0,0,0,0.6);
          position:relative;
          overflow: visible;
        }

        /* grid of paper notes pinned to corkboard */
        .notes-grid {
          display:grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 20px;
        }

        .note {
          background: linear-gradient(180deg, #fffdf6, #fff7ec);
          padding: 16px;
          border-radius: 8px;
          box-shadow: 0 18px 40px rgba(2,6,23,0.35);
          transform-origin: center;
          transition: transform .28s cubic-bezier(.2,.9,.2,1), box-shadow .28s ease, rotate .28s ease;
          position:relative;
          border: 1px solid rgba(8,6,5,0.06);
        }

        /* pinned look: small round pin element */
        .pin {
          position:absolute;
          left: 50%;
          transform: translateX(-50%);
          top: -10px;
          width: 14px;
          height: 14px;
          border-radius:50%;
          background: radial-gradient(circle at 30% 30%, #fff, #ffd86b 35%, #ffb347 60%);
          box-shadow: 0 6px 18px rgba(0,0,0,0.4);
          border: 2px solid rgba(0,0,0,0.08);
        }

        /* hover tilt/lift */
        .note:hover {
          transform: translateY(-10px) rotate(-2.5deg) scale(1.02);
          box-shadow: 0 36px 70px rgba(0,0,0,0.5);
          z-index: 20;
        }

        /* slight random tilt for natural pinned feel */
        .note:nth-child(3n) { transform: rotate(-1deg); }
        .note:nth-child(4n) { transform: rotate(1.25deg); }
        .note:nth-child(5n) { transform: rotate(-0.6deg); }

        /* lit edge (warm amber highlight near top-left) */
        .note .note-header { display:flex; align-items:center; gap:10px; margin-bottom:8px; }
        .note .note-title { font-weight:700; color:#2c1f12; margin:0; font-size:1.03rem; }
        .note .note-meta { color:#806951; font-size:.82rem; }

        .note .note-body { color:#4b3f35; font-size:0.95rem; }

        /* image thumbnail inside note */
        .note-thumb { width:100%; height:140px; object-fit:cover; border-radius:6px; margin-top:8px; }

        /* actions (edit/delete) */
        .note-actions { display:flex; gap:8px; margin-top:12px; }

        .icon-btn {
          background: rgba(0,0,0,0.03); padding:8px; border-radius:8px; cursor:pointer; border:1px solid rgba(0,0,0,0.03);
          transition: transform .12s ease, background .12s ease;
        }
        .icon-btn:hover { transform: translateY(-3px); background: rgba(0,0,0,0.06); }

        /* microcopy under header */
        .microcopy { margin-top:8px; color:#d7ccd8; font-size:.98rem; }

        /* responsive */
        @media (max-width:720px) {
          .profile-photo { width:72px; height:72px; padding:5px; }
          .avatar-initials { width:56px; height:56px; font-size:18px; }
          .notes-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="container">
        {/* Header: profile + microcopy */}
        <div className="header">
          <div className={`profile-photo lit`} aria-hidden>
            <div className="inner">
              {/* If user has avatar URL, use <img />, else initials */}
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={`${user.username} avatar`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '999px' }}
                />
              ) : (
                <div className="avatar-initials">{initials}</div>
              )}
            </div>
          </div>

          <div>
            <div className="username-wrap">
              <div>
                <h1 className="display-name">Here’s your cozy corner, {user.username} 🌜</h1>
                <div className="display-email">{user.email}</div>
              </div>
              <div className={`twinkle animate`} aria-hidden />
            </div>

            <div className="microcopy">Keep shining — even on quiet nights.</div>
          </div>
        </div>

        {/* Corkboard area */}
        <div className="corkboard" role="region" aria-label="Corkboard">
          <div className="notes-grid">
            {/* About card (static example) */}
            <div className="note" role="article" aria-label="About">
              <div className="pin" />
              <div className="note-header">
                <h3 className="note-title">About</h3>
                <div className="note-meta">Profile</div>
              </div>
              <div className="note-body">
                <p style={{ margin: 0 }}>
                  {user.bio || 'A little about you — add a bio to personalize your cozy corner.'}
                </p>
              </div>
            </div>

            {/* Achievements card (static example) */}
            <div className="note" role="article" aria-label="Achievements">
              <div className="pin" />
              <div className="note-header">
                <h3 className="note-title">Achievements</h3>
                <div className="note-meta">Milestones</div>
              </div>
              <div className="note-body">
                <ul style={{ margin: 0, paddingLeft: 16 }}>
                  <li>First post published</li>
                  <li>100 views club</li>
                  <li>Made something beautiful ✨</li>
                </ul>
              </div>
            </div>

            {/* User posts rendered as pinned notes */}
            {userPosts.map((post) => (
              <div className="note" key={post.id} role="article" aria-label={post.title}>
                <div className="pin" />
                <div className="note-header">
                  <h3 className="note-title">{post.title}</h3>
                  <div className="note-meta">{new Date(post.createdAt).toLocaleDateString()}</div>
                </div>

                <div className="note-body">
                  <p style={{ margin: 0 }}>{post.content.substring(0, 200)}{post.content.length > 200 ? '...' : ''}</p>

                  {post.image && <img src={post.image} alt="" className="note-thumb" />}

                  <div className="note-actions" aria-hidden>
                    <Link to={`/edit/${post.id}`} className="icon-btn" title="Edit">
                      <Edit className="w-4 h-4" />
                    </Link>
                    <button onClick={() => deletePost(post.id)} className="icon-btn" title="Delete">
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* If no user posts, show a gentle note */}
            {userPosts.length === 0 && (
              <div className="note" role="article" aria-label="No posts">
                <div className="pin" />
                <div className="note-header">
                  <h3 className="note-title">No posts yet</h3>
                  <div className="note-meta">Start here</div>
                </div>
                <div className="note-body">
                  <p style={{ margin: 0 }}>
                    Create your first post to pin it here — it will feel right at home under the warm lamp.
                  </p>
                  <div style={{ marginTop: 12 }}>
                    <Link to="/new-post" className="icon-btn" style={{ background:'#ffd', padding:'8px 12px' }}>
                      Create post
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
