import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, Tag, Plus } from 'lucide-react';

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

const Home: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [lampOn, setLampOn] = useState(true);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('posts');
    if (saved) setPosts(JSON.parse(saved));
  }, []);

  // Parallax: shift the lamp glow slightly on scroll
  useEffect(() => {
    function onScroll() {
      const scrolled = window.scrollY || window.pageYOffset;
      // small range mapped to [-10,10]
      const p = Math.max(-10, Math.min(10, (scrolled / 30) - 6));
      setParallaxY(p);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // small helper to format date
  const fmt = (iso?: string) => iso ? new Date(iso).toLocaleDateString() : '';

  return (
    <div className={`cozy-home ${lampOn ? 'lamp-on' : 'lamp-off'}`} ref={containerRef}>
      <style>{`
        /* fonts */
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600&family=Quicksand:wght@400&display=swap');

        :root {
          --bg: #1A2238;
          --amber: rgba(255,200,90,0.12);
          --accent: #F4978E;
          --cream: #FFF8E7;
          --placeholder: #E6CDA6;
        }

        /* page base */
        .cozy-home {
          min-height: 100vh;
          background: radial-gradient(800px 420px at 50% 8%, rgba(255,200,100,0.06), transparent 18%),
                      linear-gradient(180deg, #0e1630 0%, var(--bg) 70%);
          color: var(--cream);
          font-family: 'Quicksand', system-ui, -apple-system, 'Segoe UI', Roboto;
          position: relative;
          overflow-x: hidden;
        }

        /* star field: lots of tiny dots + subtle twinkle animation */
        .cozy-home::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(1px 1px at 10% 8%, rgba(255,255,255,0.14) 0, transparent 60%),
            radial-gradient(1px 1px at 22% 20%, rgba(255,255,255,0.10) 0, transparent 60%),
            radial-gradient(1px 1px at 34% 6%, rgba(255,255,255,0.08) 0, transparent 60%),
            radial-gradient(1px 1px at 62% 14%, rgba(255,255,255,0.07) 0, transparent 60%),
            radial-gradient(1px 1px at 82% 30%, rgba(255,255,255,0.06) 0, transparent 60%);
          opacity: 1;
          pointer-events: none;
          z-index: 0;
          mix-blend-mode: screen;
          animation: starTwinkle 10s linear infinite;
        }
        @keyframes starTwinkle {
          0% { opacity: 0.9; }
          50% { opacity: 0.7; }
          100% { opacity: 0.95; }
        }

        /* top glass navbar */
        .topbar {
          position: sticky;
          top: 12px;
          z-index: 40;
          display:flex;
          align-items:center;
          justify-content:space-between;
          max-width:1100px;
          margin: 18px auto;
          padding: 12px 18px;
          border-radius: 12px;
          backdrop-filter: blur(8px) saturate(120%);
          background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
          border: 1px solid rgba(255,255,255,0.04);
          color: var(--cream);
        }
        .brand { display:flex; gap:12px; align-items:center; }
        .title { font-family: 'Poppins', sans-serif; font-weight:600; font-size:1.125rem; }
        .tagline { color: rgba(255,250,230,0.8); font-size:0.95rem; opacity:0.9; }

        /* moon toggle */
        .toggle {
          display:flex; align-items:center; gap:10px;
        }
        .moon-btn {
          display:inline-flex; align-items:center; justify-content:center;
          width:36px; height:36px; border-radius:10px; cursor:pointer;
          background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
          border: 1px solid rgba(255,255,255,0.04);
          transition: transform .18s ease, box-shadow .2s ease;
        }
        .moon-icon { font-size:18px; line-height:1; }

        /* main container */
        .main {
          max-width:1100px;
          margin: 22px auto;
          padding: 12px 20px 60px;
          position: relative;
          z-index: 10;
        }

        /* lamp glow (parallax via CSS var) */
        .lamp-glow {
          position: absolute;
          pointer-events:none;
          z-index: 2;
          top: calc(6% + ${parallaxY}px);
          right: 12%;
          width: 620px;
          height: 420px;
          transform: translateX(0) translateY(0);
          border-radius: 50%;
          background: radial-gradient(closest-side, rgba(255,220,120,0.28), rgba(255,220,120,0.13) 24%, rgba(255,220,120,0.06) 48%, transparent 68%);
          filter: blur(40px);
          opacity: ${lampOn ? 1 : 0.12};
          transition: opacity .45s ease, top .35s ease;
        }

        /* floating glows / fireflies */
        .firefly {
          position: absolute;
          width: 8px; height: 8px; border-radius:50%;
          background: radial-gradient(circle at 30% 30%, #fff, #ffd98a 40%, #ffcf6b 60%);
          box-shadow: 0 0 14px rgba(255,210,100,0.6);
          pointer-events: none;
          opacity: 0;
        }
        .f1 { left: 12%; top: 18%; animation: fly1 6.6s linear infinite; animation-delay: 0s; }
        .f2 { left: 36%; top: 36%; animation: fly2 7.8s linear infinite; animation-delay: .6s; }
        .f3 { left: 72%; top: 22%; animation: fly3 9.2s linear infinite; animation-delay: 1.8s; }
        .lamp-off .firefly { opacity: 0; }
        .lamp-on .firefly { opacity: 1; }
        @keyframes fly1 {
          0% { transform: translate(0,0) scale(.8); opacity:0; }
          10% { opacity:1; }
          40% { transform: translate(24px,-18px) scale(1.1); }
          70% { transform: translate(-12px,20px) scale(.85); opacity:0.7;}
          100% { transform: translate(0,0) scale(.8); opacity:0; }
        }
        @keyframes fly2 {
          0% { transform: translate(0,0) scale(0.9); opacity:0; }
          20% { opacity:1; }
          50% { transform: translate(36px, -8px) scale(1.05); }
          80% { transform: translate(-6px, 28px) scale(.85); opacity:0.6; }
          100% { transform: translate(0,0) scale(.9); opacity:0; }
        }
        @keyframes fly3 {
          0% { transform: translate(0,0) scale(.75); opacity:0; }
          15% { opacity:1; }
          45% { transform: translate(-24px, -14px) scale(1.12); }
          72% { transform: translate(16px, 22px) scale(.9); opacity:0.6; }
          100% { transform: translate(0,0) scale(.75); opacity:0; }
        }

        /* posts grid */
        .grid {
          display:grid;
          grid-template-columns: repeat(auto-fit,minmax(300px,1fr));
          gap:20px;
          margin-top: 12px;
        }

        /* card with round edges and subtle constellation corners */
        .card {
          background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
          border-radius: 14px;
          padding: 14px;
          box-shadow: 0 8px 26px rgba(3,6,12,0.5);
          border: 1px solid rgba(255,255,255,0.03);
          position: relative;
          overflow: hidden;
          transition: transform .28s ease, box-shadow .28s ease;
        }
        .card:hover { transform: translateY(-6px); box-shadow: 0 26px 64px rgba(2,6,23,0.6); }

        .card::after,
        .card::before {
          content: '';
          position: absolute;
          width: 120px; height: 120px;
          background: radial-gradient(circle at 20% 20%, rgba(255,255,255,0.04), transparent 30%),
                      linear-gradient(45deg, rgba(255,255,255,0.03), transparent 40%);
          opacity: 0.14;
          pointer-events: none;
        }
        .card::before { top: -24px; left: -24px; transform: rotate(-14deg); border-radius: 50%; }
        .card::after { bottom: -20px; right: -20px; transform: rotate(12deg); border-radius: 50%; }

        .card .meta { display:flex; gap:10px; color: rgba(255,255,255,0.8); font-size: 0.9rem; margin-bottom:8px; align-items:center; }
        .card h2 { color: #fff; margin: 0 0 8px; font-size: 1.125rem; position: relative; overflow: hidden; }
        .card p { color: rgba(255,255,255,0.82); margin: 0 0 8px; line-height: 1.45; color: rgba(255,255,255,0.76); }

        /* shimmer across title on hover */
        .title-shimmer {
          position: absolute;
          left: -120%;
          top: 0;
          height: 100%;
          width: 40%;
          background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 50%, rgba(255,255,255,0) 100%);
          transform: skewX(-18deg);
          pointer-events: none;
        }
        .card:hover h2 .title-shimmer { animation: shimmerMove 1s ease forwards; }
        @keyframes shimmerMove {
          0% { left: -120%; }
          100% { left: 130%; }
        }

        .tags { display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; }
        .tag-pill { background: rgba(255,255,255,0.03); padding:6px 8px; border-radius: 999px; font-size: .85rem; color: #ffd; }

        /* add-post floating orb */
        .orb {
          position: fixed;
          right: 28px;
          bottom: 28px;
          width: 64px; height: 64px; border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          background: radial-gradient(circle at 30% 30%, #fff7d6, #ffd27a 45%, #ffb347 70%);
          box-shadow: 0 18px 48px rgba(255,170,60,0.18);
          z-index: 80;
          cursor: pointer;
          transition: transform .18s ease, box-shadow .18s ease;
        }
        .orb:hover { transform: translateY(-6px) scale(1.03); box-shadow: 0 28px 86px rgba(255,170,60,0.22); }

        /* microcopy */
        .micro {
          color: rgba(255,250,230,0.9);
          margin-top: 6px;
          font-size: 0.98rem;
        }

        /* responsive tweaks */
        @media (max-width: 880px) {
          .lamp-glow { display: none; }
          .topbar { margin: 12px; padding: 10px; }
          .main { padding: 12px; }
        }
      `}</style>

      {/* top glass navbar */}
      <header className="topbar" role="banner">
        <div className="brand">
          <div className="title">Under the Warm Glow</div>
          <div className="tagline">Hey, stargazer — your ideas are glowing tonight.</div>
        </div>

        <div className="toggle" role="toolbar" aria-label="light controls">
          <div className="micro">Every post is a little constellation of thought.</div>
          <button
            className="moon-btn"
            onClick={() => setLampOn(s => !s)}
            aria-pressed={lampOn}
            title={lampOn ? 'Switch to day' : 'Switch to night'}
          >
            <span className="moon-icon" aria-hidden>{lampOn ? '🌙' : '☀️'}</span>
          </button>
        </div>
      </header>

      {/* lamp glow element (position affected by parallaxY state via inline style) */}
      <div
        className="lamp-glow"
        style={{ top: `${6 + parallaxY}px`, right: '12%' }}
        aria-hidden
      />

      {/* floating fireflies */}
      <div className="firefly f1" />
      <div className="firefly f2" />
      <div className="firefly f3" />

      <main className="main" role="main">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <h1 style={{ margin: 0, fontFamily: 'Poppins, sans-serif', fontSize: 28 }}>Latest Posts</h1>
            <div className="micro">Hey, stargazer — your ideas are glowing tonight.</div>
          </div>

          <Link to="/new-post" title="Add Post" aria-label="Add Post (new)" style={{ textDecoration: 'none' }}>
            <div className="orb" role="button">
              <Plus style={{ color: '#6b3f1a' }} />
            </div>
          </Link>
        </div>

        {/* posts area */}
        {posts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 48, color: 'rgba(255,255,255,0.8)' }}>
            <p style={{ fontSize: 18 }}>No posts yet. Be the first to create a little constellation ✨</p>
            <Link to="/new-post" className="orb" style={{ display: 'inline-flex', marginTop: 18 }}>
              <Plus style={{ color: '#6b3f1a' }} />
            </Link>
          </div>
        ) : (
          <div className="grid" aria-live="polite">
            {posts.map((post) => (
              <article key={post.id} className="card" role="article" aria-label={post.title}>
                {post.image && (
                  <img src={post.image} alt={post.title} style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: 8, marginBottom: 10 }} />
                )}
                <div className="meta">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <User style={{ opacity: 0.9 }} />
                    <span style={{ color: 'rgba(255,255,255,0.85)' }}>{post.author}</span>
                  </span>
                  <span style={{ marginLeft: 'auto', color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>{fmt(post.createdAt)}</span>
                </div>

                <h2>
                  <Link to={`/post/${post.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                    <span style={{ position: 'relative', display: 'inline-block', paddingRight: 8 }}>
                      {post.title}
                      <span className="title-shimmer" />
                    </span>
                  </Link>
                </h2>

                <p>{post.content.substring(0, 200)}{post.content.length > 200 ? '...' : ''}</p>

                <div className="tags" aria-hidden>
                  <Tag />
                  {post.tags.map((t, i) => (
                    <span key={i} className="tag-pill">{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
