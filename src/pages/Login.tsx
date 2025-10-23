import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [lampOn, setLampOn] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const success = await login(email, password);
    if (success) navigate('/');
    else setError('Invalid email or password');
  };

  const toggleLamp = () => setLampOn((prev) => !prev);

  return (
    <div className={`min-h-screen flex flex-col items-center justify-start py-12 px-4 transition-all duration-700 ${
      lampOn ? 'bg-yellow-50' : 'bg-gray-900'
    }`}>
      <style>{`
        .lamp {
          position: relative;
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, #fffbe0, #ffd84d 60%, #ffbb00);
          box-shadow: 0 0 25px rgba(255, 220, 100, 0.7);
          cursor: pointer;
          transition: all 0.4s ease;
        }
        .lamp.off {
          background: #555;
          box-shadow: none;
        }
        .cord {
          width: 6px;
          height: 100px;
          background: linear-gradient(180deg, #7b5cff, #5b3cff);
          margin-bottom: 12px;
          border-radius: 6px;
        }
        .light-cone {
          position: absolute;
          top: 140px;
          left: 50%;
          transform: translateX(-50%);
          width: 500px;
          height: 300px;
          background: radial-gradient(ellipse at 50% 0%, rgba(255, 240, 150, 0.8), rgba(255, 255, 200, 0.1) 70%);
          border-radius: 50% / 25%;
          opacity: 0;
          transition: opacity 0.8s ease;
          pointer-events: none;
          filter: blur(2px);
        }
        .lamp-on .light-cone {
          opacity: 1;
        }
      `}</style>

      {/* Lamp */}
      <div className={`flex flex-col items-center mt-4 ${lampOn ? 'lamp-on' : ''}`}>
        <div className="cord" />
        <div
          className={`lamp ${lampOn ? 'on' : 'off'}`}
          onClick={toggleLamp}
          title="Click to toggle lamp"
        />
        <div className="light-cone" />
      </div>

      {/* Login Form - only visible when lamp is ON */}
      {lampOn && (
        <div className="mt-16 max-w-md w-full bg-white rounded-xl shadow-lg p-8 transition-all duration-500 relative z-10">
          <h2 className="text-center text-3xl font-bold text-gray-900">Sign in to your account</h2>
          <p className="text-center text-sm text-gray-500 mb-6">Lamp is on, you can now log in 🌕</p>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="sr-only">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="relative block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500"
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
                className="relative block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500"
                placeholder="Password"
              />
            </div>

            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-yellow-500 hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Sign in
            </button>

            <div className="text-center">
              <Link to="/signup" className="font-medium text-yellow-600 hover:text-yellow-500">
                Don't have an account? Sign up
              </Link>
            </div>
          </form>
        </div>
      )}

      {/* Text hint when lamp is off */}
      {!lampOn && (
        <p className="text-gray-400 mt-10 text-sm">💡 Click the lamp to switch on the light</p>
      )}
    </div>
  );
};

export default Login;
