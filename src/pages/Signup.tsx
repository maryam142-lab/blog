import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User } from 'lucide-react';

const Signup: React.FC = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [lampOn, setLampOn] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const success = await signup(username, email, password);
    if (success) {
      navigate('/');
    } else {
      setError('Email already exists');
    }
  };

  const toggleLamp = () => setLampOn((s) => !s);

  return (
    <div className={`min-h-screen flex items-center justify-center py-12 px-4 transition-colors duration-700 ${
      lampOn ? 'bg-gradient-to-b from-yellow-50 to-white' : 'bg-gray-900'
    }`}>

      {/* Inline component-local CSS for the scene */}
      <style>{`
        /* Scene container */
        .scene { position: relative; width: 100%; max-width: 980px; display: flex; gap: 48px; align-items: flex-start; justify-content: center; padding: 48px 16px; }

        /* Desk texture (subtle) */
        .desk {
          flex: 0 0 420px;
          height: 360px;
          border-radius: 12px;
          background:
            linear-gradient(180deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.03) 100%),
            repeating-linear-gradient( -45deg, rgba(0,0,0,0.02) 0 2px, transparent 2px 8px ),
            linear-gradient(90deg, rgba(255,255,255,0.02), rgba(0,0,0,0.02));
          box-shadow: 0 10px 30px rgba(0,0,0,0.45);
          position: relative;
          overflow: hidden;
          display:flex;
          align-items:flex-start;
          justify-content:center;
          padding-top: 20px;
        }

        /* Lamp column */
        .lamp-col { width: 140px; display:flex; flex-direction:column; align-items:center; gap:8px; }

        .cord { width:6px; height:88px; background: linear-gradient(180deg,#7b5cff,#5b3cff); border-radius:6px; }

        .lamp-btn {
          width:72px; height:72px; border-radius:999px; display:flex; align-items:center; justify-content:center;
          cursor:pointer; border:none; outline:none; transition: all .3s ease; box-shadow: 0 6px 20px rgba(0,0,0,0.25);
          background: radial-gradient(circle at 30% 30%, #fff9e6, #ffd66a 55%, #ffb84d 90%);
        }
        .lamp-btn.off { background:#444; box-shadow: none; }

        .filament {
          width:28px; height:28px; border-radius:50%;
          background: radial-gradient(circle at 30% 30%, #fff, rgba(255,220,120,1) 25%, rgba(255,200,80,1) 55%, transparent 56%);
          transition: filter .3s ease, box-shadow .3s ease;
        }
        .lamp-btn.off .filament { filter: grayscale(100%) brightness(.6); box-shadow:none; }

        /* Light cone (revealed when lampOn) */
        .light-cone {
          position: absolute;
          top: 108px;
          left: 50%;
          transform: translateX(-50%);
          width: 560px;
          height: 360px;
          border-radius: 50% / 30%;
          pointer-events: none;
          opacity: 0;
          transition: opacity .6s ease, transform .6s ease;
          z-index: 5;
          filter: blur(3px);
        }
        .lamp-on .light-cone {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
          background: radial-gradient(ellipse at 50% 10%,
            rgba(255,244,182,0.95) 0%,
            rgba(255,244,182,0.75) 18%,
            rgba(255,244,182,0.30) 42%,
            rgba(255,244,182,0.06) 68%,
            transparent 80%);
        }

        /* Paper / form card */
        .form-card {
          width: 420px;
          border-radius: 14px;
          padding: 28px;
          background: linear-gradient(180deg, rgba(255,255,255,0.98), rgba(255,255,250,0.98));
          box-shadow: 0 20px 50px rgba(2,6,23,0.45);
          transform: translateY(6px);
          transition: opacity .6s ease, transform .6s ease, box-shadow .6s ease;
          opacity: 0;
          pointer-events: none;
          z-index: 10;
        }
        .lamp-on .form-card {
          opacity: 1;
          pointer-events: auto;
          transform: translateY(0);
          box-shadow: 0 26px 64px rgba(255,190,120,0.12), 0 6px 18px rgba(0,0,0,0.12);
        }

        /* When lamp is off, keep the scene dim */
        .dim-overlay {
          position: absolute;
          inset: 0;
          background: rgba(6,6,10,0.74);
          transition: opacity .6s ease;
          z-index: 30;
        }
        .lamp-on .dim-overlay { opacity: 0; pointer-events: none; }

        /* Input subtle glow on focus */
        .form-card input {
          width: 100%;
          padding: 12px 14px;
          border-radius: 10px;
          border: 1px solid rgba(15,23,42,0.06);
          background: rgba(255,255,255,0.85);
          transition: box-shadow .22s ease, border-color .22s ease, transform .18s ease;
        }
        .form-card input:focus {
          outline: none;
          box-shadow: 0 6px 24px rgba(255,200,80,0.15);
          border-color: rgba(255,200,80,0.9);
          transform: translateY(-1px);
        }

        /* Sign up button */
        .signup-btn {
          width: 100%;
          display:flex; align-items:center; justify-content:center; gap:8px;
          padding: 12px 14px;
          border-radius: 999px;
          background: linear-gradient(180deg,#ffcf6e, #ffb347);
          color: #1b1b1b;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: transform .18s ease, box-shadow .18s ease;
        }
        .signup-btn:active { transform: translateY(2px); }
        .signup-btn:focus { outline: none; box-shadow: 0 6px 20px rgba(255,165,60,0.22); }

        /* Microcopy & tip */
        .microcopy { color: ${lampOn ? '#6b5b3e' : '#cfcfcf'}; font-size: .95rem; margin-top: 8px; text-align: center; }

        /* small moth / sparkle animation (optional) */
        .moth {
          position: absolute;
          top: 46px;
          left: 68%;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, #fff, #ffe8aa 40%, #ffd66a 60%, transparent 61%);
          box-shadow: 0 0 8px rgba(255,220,120,0.7);
          opacity: 0;
          transform-origin: center;
          z-index: 60;
        }
        .lamp-on .moth { animation: mothFly 2.6s ease-in-out infinite; opacity: 1; }

        @keyframes mothFly {
          0% { transform: translate(-6px, 0) rotate(-6deg) scale(.9); opacity: 0.0; }
          10% { opacity: 1; }
          30% { transform: translate(6px, 20px) rotate(12deg) scale(1); }
          60% { transform: translate(-12px, 40px) rotate(-18deg) scale(.95); }
          100% { transform: translate(6px, 0px) rotate(6deg) scale(.9); opacity: 0.0; }
        }

        /* Responsive tweaks */
        @media (max-width: 880px) {
          .scene { flex-direction: column-reverse; gap: 18px; align-items: center; }
          .lamp-col { order: -1; margin-bottom: 8px; }
          .light-cone { width: 420px; height: 300px; top: 100px; }
        }
      `}</style>

      {/* Scene */}
      <div className={`scene ${lampOn ? 'lamp-on' : ''}`}>

        {/* Desk with lamp / decorative side */}
        <div className="desk" aria-hidden>
          <div className="lamp-col">
            <div className="cord" />
            <button
              type="button"
              className={`lamp-btn ${lampOn ? 'on' : 'off'}`}
              onClick={toggleLamp}
              aria-pressed={lampOn}
              aria-label={lampOn ? 'Turn lamp off' : 'Turn lamp on'}
              title={lampOn ? 'Turn lamp off' : 'Turn lamp on'}
            >
              <span className={`filament`} />
            </button>

            {/* small moth sparkle */}
            <div className="moth" aria-hidden />
            <div style={{ marginTop: 8, color: lampOn ? '#6b5b3e' : '#a3a3a3', fontSize: 13, textAlign: 'center' }}>
              <div style={{ fontWeight: 600 }}>{lampOn ? 'Lamp is ON' : 'Lamp is OFF'}</div>
              <div style={{ fontSize: 12 }}>{lampOn ? 'Glow: warm' : 'Click to awaken'}</div>
            </div>
          </div>

          {/* light cone element (overlaps form area) */}
          <div className="light-cone" />
          {/* Desk subtle paper / items could be added here */}
        </div>

        {/* Form card: appears only when lampOn (fades in) */}
        <div style={{ position: 'relative' }}>
          {/* dim overlay when lamp is off */}
          <div className="dim-overlay" />

          <div className="form-card" role="region" aria-labelledby="signup-heading">
            <h2 id="signup-heading" style={{ textAlign: 'center', fontSize: 24, fontWeight: 700, color: '#2b2b2b' }}>
              Create your account
            </h2>
            <p style={{ marginTop: 6, marginBottom: 16, textAlign: 'center', color: '#6b5b3e' }}>
              Ready to brighten up your night? Sign up below. <br />
              <small style={{ color: '#8b7d6a' }}>Let’s bring your space to life 🌙</small>
            </p>

            <form onSubmit={handleSubmit} className="space-y-4" aria-hidden={!lampOn}>
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="username" className="sr-only">Username</label>
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                />
              </div>

              <div>
                <label htmlFor="email" className="sr-only">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                />
              </div>

              <div>
                <label htmlFor="password" className="sr-only">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                />
              </div>

              <div>
                <button type="submit" className="signup-btn" aria-label="Light up my account">
                  <User className="w-4 h-4" />
                  <span>Light up my account ✨</span>
                </button>
              </div>

              <div style={{ textAlign: 'center', marginTop: 6 }}>
                <Link to="/login" style={{ color: '#7b6b3f', fontWeight: 600 }}>
                  Already have an account? Sign in
                </Link>
              </div>

              <div style={{ marginTop: 10, textAlign: 'center', color: '#8b7d6a', fontSize: 13 }}>
                <em>Tip: click any input to see the focus glow ✨</em>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
