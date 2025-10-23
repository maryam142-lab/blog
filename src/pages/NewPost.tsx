import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Send } from 'lucide-react';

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

const NewPost: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');
  const [image, setImage] = useState('');

  // visual states
  const [lampOn, setLampOn] = useState(true); // lamp default on
  const [lampPulse, setLampPulse] = useState(false);
  const [publishing, setPublishing] = useState(false);

  const editorRef = useRef<HTMLFormElement | null>(null);
  const titleInputRef = useRef<HTMLInputElement | null>(null);
  const contentRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  // Publish handler: save localStorage, play lamp pulse & transition, then navigate home.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const newPost: Post = {
      id: Date.now(),
      title: title.trim(),
      content: content.trim(),
      author: user.username,
      createdAt: new Date().toISOString(),
      category: category.trim(),
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      image: image.trim() || undefined,
    };

    const existingPosts = JSON.parse(localStorage.getItem('posts') || '[]');
    const updatedPosts = [newPost, ...existingPosts];
    localStorage.setItem('posts', JSON.stringify(updatedPosts));

    // visual publish sequence
    setPublishing(true);
    setLampPulse(true);
    setLampPulse(true);
    // brief brighten animation, then navigate back home
    setTimeout(() => {
      setLampPulse(false);
      setPublishing(false);
      navigate('/');
    }, 1400);
  };

  // glowing underline state for title (appears as user types)
  const showUnderline = title.trim().length > 0;

  return (
    <div className={`newpost-scene ${lampOn ? 'lamp-on' : 'lamp-off'}`}>
      <style>{`
        /* Base & fonts */
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600&family=Nunito:wght@400&display=swap');

        .newpost-scene {
          min-height: 100vh;
          background: #1A2238;
          color: #FFF8E7;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px 20px;
          font-family: 'Nunito', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
          overflow: hidden;
        }

        /* amber radial glow at center-top */
        .newpost-scene::before {
          content: '';
          position: absolute;
          top: 6%;
          left: 50%;
          transform: translateX(-50%);
          width: 72rem;
          height: 48rem;
          background: radial-gradient(closest-side, rgba(249,151,142,0.08) 0%, rgba(245,188,126,0.06) 12%, transparent 40%);
          pointer-events: none;
          z-index: 0;
          transition: opacity .35s ease, transform .45s ease;
        }
        .newpost-scene.lamp-on::before { opacity: 1; transform: translateX(-50%) scale(1); }
        .newpost-scene.lamp-off::before { opacity: 0.15; transform: translateX(-50%) scale(.96); }

        /* desk surface with faint texture */
        .desk {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 980px;
          display: flex;
          gap: 28px;
          align-items: flex-start;
          justify-content: center;
        }

        .desk-left {
          width: 220px;
          display:flex;
          flex-direction:column;
          align-items:center;
          gap:18px;
          padding-top: 22px;
        }

        /* lamp: swaying animation when on */
        .lamp {
          width: 84px;
          height: 84px;
          border-radius: 999px;
          background: linear-gradient(180deg,#fff7d6,#ffd27a);
          display:flex;
          align-items:center;
          justify-content:center;
          box-shadow: 0 20px 60px rgba(255,170,80,0.06);
          cursor: pointer;
          transition: transform .25s ease, box-shadow .25s ease;
        }
        .lamp .inner {
          width:46px; height:46px; border-radius:50%;
          background: radial-gradient(circle at 30% 30%, #fff, #ffeaa2 30%, #ffc65a 56%, transparent 58%);
          box-shadow: 0 0 18px rgba(255,200,90,0.85);
        }
        .lamp.off { background:#3f4254; box-shadow:none; }
        .lamp.off .inner { filter: grayscale(100%) brightness(.55); box-shadow:none; }

        /* gentle sway */
        @keyframes lampSway {
          0% { transform: rotate(-1deg); }
          50% { transform: rotate(1deg); }
          100% { transform: rotate(-1deg); }
        }
        .lamp-on .lamp { animation: lampSway 4.8s ease-in-out infinite; transform-origin: 50% 10%; }
        .lamp-pulse .lamp { box-shadow: 0 26px 90px rgba(255,200,90,0.24); transform: scale(1.05); }

        .lamp-controls { display:flex; flex-direction:column; align-items:center; gap:6px; }

        .lamp-label { font-size: 0.85rem; color: rgba(255, 248, 231, 0.9); opacity: .9; }

        /* Editor card (paper) */
        .editor-card {
          width: 640px;
          border-radius: 18px;
          padding: 22px;
          background: linear-gradient(180deg, rgba(255,250,240,0.96), rgba(255,248,238,0.95));
          box-shadow: 0 36px 90px rgba(2,6,23,0.5);
          position: relative;
          z-index: 3;
          transition: box-shadow .28s ease, transform .28s ease;
        }

        /* illuminated paper look */
        .paper {
          background: linear-gradient(180deg, rgba(255,255,250,0.98), rgba(255,253,244,0.98));
          border-radius: 12px;
          padding: 18px;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.6);
        }

        /* Title area - Poppins SemiBold */
        .title-label {
          font-family: 'Poppins', system-ui, -apple-system, 'Segoe UI', Roboto;
          font-weight: 600;
          color: #3a2b1f;
          margin-bottom: 6px;
        }
        .title-input {
          width: 100%;
          background: transparent;
          border: none;
          font-family: 'Poppins', 'Nunito', sans-serif;
          font-size: 1.35rem;
          color: #222;
          padding: 6px 8px;
          outline: none;
          position: relative;
        }

        /* glowing underline that grows as user types */
        .underline {
          height: 4px;
          width: 0%;
          background: linear-gradient(90deg,#F4978E,#FFD88F);
          border-radius: 6px;
          transition: width .36s cubic-bezier(.2,.9,.25,1), opacity .28s ease;
          opacity: 0;
          margin-top: 6px;
        }
        .underline.active { width: 100%; opacity: 1; }

        /* content textarea - big comfortable box */
        .content-area {
          width: 100%;
          min-height: 260px;
          border-radius: 12px;
          padding: 14px;
          margin-top: 14px;
          resize: vertical;
          border: 1px solid rgba(10,10,10,0.04);
          background: linear-gradient(180deg, rgba(255,255,248,0.98), rgba(254,252,245,0.98));
          font-size: 1rem;
          color: #3b2b1f;
          box-shadow: inset 0 4px 36px rgba(245,187,120,0.04), 0 8px 30px rgba(2,6,23,0.12);
          transition: box-shadow .22s ease, transform .12s ease;
          outline: none;
        }
        .content-area:focus {
          box-shadow: 0 12px 60px rgba(249,151,142,0.12), inset 0 8px 40px rgba(255,195,120,0.06);
          transform: translateY(-2px);
        }

        /* cursor glow (simulated): small gradient glow at caret side using focus state */
        .caret-glow {
          position: absolute;
          width: 16px;
          height: 40px;
          background: radial-gradient(circle, rgba(255,220,120,0.9), rgba(255,200,80,0.08) 30%, transparent 60%);
          border-radius: 8px;
          pointer-events: none;
          transform: translate(-26px, -10px);
          opacity: 0;
          transition: opacity .18s ease, transform .18s ease;
        }
        .content-area:focus + .caret-glow { opacity: 1; transform: translate(-6px, -10px); }

        /* categories/tags styled as sticky notes */
        .sticky-row { display:flex; gap:10px; margin-top:12px; flex-wrap:wrap; }
        .sticky {
          background: linear-gradient(180deg,#fff7c8,#fff1a6);
          padding: 8px 10px;
          border-radius: 6px;
          box-shadow: 0 10px 24px rgba(0,0,0,0.18);
          transform-origin: center;
          transition: transform .22s ease;
          font-size: 0.94rem;
          color: #4b3f2f;
          border: 1px solid rgba(0,0,0,0.04);
        }
        .sticky:hover { transform: translateY(-6px) rotate(-3deg); }

        /* tag input small (looks like sticky note) */
        .tag-input {
          padding: 8px 10px;
          border-radius: 6px;
          border: none;
          background: transparent;
          font-size: 0.95rem;
          outline: none;
        }

        /* publish button coral with warm hover glow */
        .publish-row { display:flex; align-items:center; justify-content:flex-end; gap:12px; margin-top:14px; }
        .publish-btn {
          background: linear-gradient(180deg, #F4978E, #E86F62);
          color: #1b0b07;
          border: none;
          padding: 12px 18px;
          border-radius: 999px;
          font-weight:600;
          display:inline-flex; gap:10px; align-items:center;
          cursor:pointer;
          box-shadow: 0 10px 36px rgba(233,120,95,0.12), inset 0 1px 0 rgba(255,255,255,0.2);
          transition: transform .14s ease, box-shadow .18s ease;
        }
        .publish-btn:hover { transform: translateY(-3px); box-shadow: 0 22px 56px rgba(233,120,95,0.18); }
        .publish-btn.pulse {
          animation: publishPulse 700ms ease-in-out;
        }
        @keyframes publishPulse {
          0% { transform: scale(1); box-shadow: 0 10px 36px rgba(233,120,95,0.12); }
          50% { transform: scale(1.03); box-shadow: 0 30px 96px rgba(255,180,120,0.26); }
          100% { transform: scale(1); box-shadow: 0 10px 36px rgba(233,120,95,0.12); }
        }

        /* microcopy & subtle props */
        .microcopy { color: #7a5e45; margin-top: 8px; font-size: .98rem; }

        /* ambient dust/firefly glimmers */
        .glimmer {
          position: absolute;
          width: 6px; height: 6px; border-radius: 50%;
          background: radial-gradient(circle, #fff7d1, #ffd08b);
          box-shadow: 0 0 14px rgba(255,215,120,0.6);
          pointer-events: none;
          z-index: 1;
          opacity: 0;
          animation: glimmerFloat 4.2s linear infinite;
        }
        .glimmer.g1 { left: 18%; top: 12%; animation-delay: 0s; }
        .glimmer.g2 { left: 24%; top: 26%; animation-delay: .9s; }
        .glimmer.g3 { left: 40%; top: 6%; animation-delay: 1.6s; }
        .lamp-on .glimmer { opacity: 1; }
        @keyframes glimmerFloat {
          0% { transform: translateY(0) scale(.7); opacity: .0; }
          10% { opacity: 1; }
          40% { transform: translateY(-18px) scale(1.05); }
          80% { transform: translateY(6px) scale(.9); opacity: .6; }
          100% { transform: translateY(0) scale(.85); opacity: 0; }
        }

        /* published overlay (fade-out -> white -> navigate) */
        .published-overlay {
          position: fixed;
          inset: 0;
          background: rgba(255,244,230,0.0);
          display:flex;
          align-items:center;
          justify-content:center;
          z-index: 50;
          pointer-events:none;
          opacity: 0;
          transition: opacity .4s ease, background .6s ease;
        }
        .published-overlay.show {
          opacity: 1;
          pointer-events:auto;
          background: rgba(255,245,235,0.92);
        }
        .published-card {
          background: transparent;
          padding: 28px;
          border-radius: 12px;
          text-align:center;
          color:#3b2b1f;
          font-weight:600;
          box-shadow: 0 18px 46px rgba(0,0,0,0.12);
        }

        /* responsive tweaks */
        @media (max-width:900px) {
          .editor-card { width: 92vw; padding: 16px; }
          .desk { flex-direction: column-reverse; align-items:center; gap: 18px; }
          .desk-left { width: 100%; flex-direction:row; justify-content:center; gap:12px; }
        }
      `}</style>

      {/* glimmers */}
      <div className="glimmer g1" />
      <div className="glimmer g2" />
      <div className="glimmer g3" />

      <div className="desk">
        {/* Left column: lamp + props */}
        <div className={`desk-left ${lampPulse ? 'lamp-pulse' : ''}`}>
          <div
            className={`lamp ${lampOn ? '' : 'off'}`}
            role="button"
            aria-pressed={lampOn}
            onClick={() => setLampOn(s => !s)}
            title={lampOn ? 'Turn lamp off' : 'Turn lamp on'}
          >
            <div className="inner" />
          </div>

          {/* small props: tea cup + book + cat (simple emoji placeholders) */}
          <div style={{ textAlign: 'center', color: '#e6cda6', fontSize: 14 }}>
            <div style={{ marginBottom: 6 }}>☕</div>
            <div style={{ opacity: 0.9 }}>📖</div>
            <div style={{ marginTop: 8, opacity: 0.85 }}>😺</div>
            <div style={{ marginTop: 10, fontSize: 12, color: '#ffd' }}>Click lamp to dim/brighten</div>
          </div>
        </div>

        {/* Editor card */}
        <div className={`editor-card paper ${lampOn ? 'lamp-on' : 'lamp-off'}`}>
          <form onSubmit={handleSubmit} ref={editorRef}>
            <div>
              <label className="title-label" htmlFor="title">✨ Give your night a title</label>
              <input
                ref={titleInputRef}
                id="title"
                className="title-input"
                placeholder="e.g. A Quiet Room, A Short Thought..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{ caretColor: '#FFD78A', color: '#3b2b1f', '::placeholder': { color: '#E6CDA6' } } as React.CSSProperties}
              />
              <div className={`underline ${showUnderline ? 'active' : ''}`} />
            </div>

            <div style={{ position: 'relative', marginTop: 6 }}>
              <label className="title-label" htmlFor="content">Write something warm and bright</label>
              <textarea
                id="content"
                ref={contentRef}
                className="content-area"
                placeholder="It’s a quiet night — what’s on your mind?"
                rows={12}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                style={{ color: '#3b2b1f' }}
              />
              <div className="caret-glow" aria-hidden />
            </div>

            {/* category & tags */}
            <div className="sticky-row">
              <div className="sticky" style={{ paddingRight: 12 }}>
                <div style={{ fontSize: 12, color: '#7a6140', marginBottom: 6 }}>Category</div>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    outline: 'none',
                    fontWeight: 600,
                    color: '#4b3f2f',
                  }}
                >
                  <option value="">— choose —</option>
                  <option>Technology</option>
                  <option>Travel</option>
                  <option>Food</option>
                  <option>Lifestyle</option>
                  <option>Business</option>
                  <option>Health</option>
                </select>
              </div>

              <div className="sticky">
                <div style={{ fontSize: 12, color: '#7a6140', marginBottom: 6 }}>Tags</div>
                <input
                  className="tag-input"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="soft, night, thoughts"
                  style={{ color: '#4b3f2f' }}
                />
              </div>

              <div className="sticky" style={{ alignSelf: 'center' }}>
                <div style={{ fontSize: 12, color: '#7a6140', marginBottom: 6 }}>Image URL</div>
                <input
                  className="tag-input"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://..."
                  style={{ color: '#4b3f2f' }}
                />
              </div>
            </div>

            <div className="microcopy">“Every post starts with a spark ✨”</div>

            <div className="publish-row">
              <div style={{ color: '#7a5e45', fontSize: 13, marginRight: 8 }}>
                <em>It’s a quiet night — what’s on your mind?</em>
              </div>

              <button
                type="submit"
                className={`publish-btn ${publishing ? 'pulse' : ''}`}
                onClick={() => {
                  setLampPulse(true);
                  // remove pulse class after short while (visual)
                  setTimeout(() => setLampPulse(false), 900);
                }}
                aria-label="Share My Thoughts"
              >
                <Send className="w-4 h-4" />
                <span>💡 Share My Thoughts</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* published overlay */}
      <div className={`published-overlay ${publishing ? 'show' : ''}`}>
        {publishing && (
          <div className="published-card">
            <div style={{ fontSize: 20, marginBottom: 8 }}>Your words are now glowing out there 🕯️</div>
            <div style={{ color: '#7a5e45', marginTop: 6 }}>Post shared successfully — time for a sip of tea ☕</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewPost;
