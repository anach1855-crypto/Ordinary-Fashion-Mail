import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, ArrowRight, Chrome } from 'lucide-react';

interface AuthPageProps {
  onBack: () => void;
  onSuccess: (user: any) => void;
}

export default function AuthPage({ onBack, onSuccess }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [authMethod, setAuthMethod] = useState<'email' | 'phone' | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [registeredUsers, setRegisteredUsers] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem('registeredUsers');
    return saved ? JSON.parse(saved) : {};
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (isLogin) {
      // Check if user is registered
      if (registeredUsers[inputValue] && registeredUsers[inputValue] === password) {
        onSuccess({ name: inputValue.split('@')[0] || 'User', email: authMethod === 'email' ? inputValue : '' });
      } else {
        setError('Invalid credentials or user not registered.');
      }
    } else {
      // Register user
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      
      if (registeredUsers[inputValue]) {
        setError('User already registered. Please login.');
      } else {
        setRegisteredUsers(prev => ({ ...prev, [inputValue]: password }));
        setIsLogin(true);
        setPassword('');
        setConfirmPassword('');
        alert('Registration successful! Now you can log in with your credentials.');
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-md mx-auto bg-white rounded-[40px] p-8 shadow-xl mt-10 border border-gray-100"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black text-gray-900 mb-2">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="text-gray-500 font-medium">
          {isLogin ? 'Login to continue shopping' : 'Register to get exclusive offers'}
        </p>
      </div>

      {!authMethod ? (
        <div className="space-y-4">
          <button
            onClick={() => setAuthMethod('email')}
            className="w-full flex items-center justify-between p-5 bg-gray-50 rounded-3xl hover:bg-gray-100 transition-colors group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#e91e63] shadow-sm">
                <Mail size={24} />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900">{isLogin ? 'Login with Gmail' : 'Register with Gmail'}</p>
                <p className="text-xs text-gray-400">Use your google account</p>
              </div>
            </div>
            <ArrowRight size={20} className="text-gray-300 group-hover:text-[#e91e63] transition-colors" />
          </button>

          <button
            onClick={() => setAuthMethod('phone')}
            className="w-full flex items-center justify-between p-5 bg-gray-50 rounded-3xl hover:bg-gray-100 transition-colors group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#e91e63] shadow-sm">
                <Phone size={24} />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900">{isLogin ? 'Log in with Number' : 'Register with Number'}</p>
                <p className="text-xs text-gray-400">Use your mobile phone</p>
              </div>
            </div>
            <ArrowRight size={20} className="text-gray-300 group-hover:text-[#e91e63] transition-colors" />
          </button>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-4 text-gray-400 font-bold tracking-widest">Or</span>
            </div>
          </div>

          <button className="w-full flex items-center justify-center gap-3 p-4 border-2 border-gray-100 rounded-3xl font-bold text-gray-700 hover:bg-gray-50 transition-colors">
            <Chrome size={20} className="text-blue-500" />
            Quick Login with Google
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-wider ml-2">
              {authMethod === 'email' ? 'Gmail Address' : 'Phone Number'}
            </label>
            <input
              type={authMethod === 'email' ? 'email' : 'tel'}
              required
              placeholder={authMethod === 'email' ? 'example@gmail.com' : '01XXXXXXXXX'}
              className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-[#e91e63] focus:bg-white rounded-3xl outline-none transition-all font-bold text-gray-900"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-wider ml-2">Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-[#e91e63] focus:bg-white rounded-3xl outline-none transition-all font-bold text-gray-900"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {!isLogin && (
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-wider ml-2">Confirm Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-[#e91e63] focus:bg-white rounded-3xl outline-none transition-all font-bold text-gray-900"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          )}

          {error && (
            <p className="text-[#e91e63] text-sm font-bold ml-2">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-[#e91e63] text-white py-5 rounded-3xl font-black text-lg shadow-xl shadow-pink-100 hover:bg-[#d81b60] transition-all active:scale-[0.98]"
          >
            {isLogin ? 'Login' : 'Register'}
          </button>

          <button
            type="button"
            onClick={() => setAuthMethod(null)}
            className="w-full text-gray-400 font-bold text-sm hover:text-gray-600 transition-colors"
          >
            Back to options
          </button>
        </form>
      )}

      <div className="mt-8 text-center">
        <p className="text-gray-500 font-medium">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-[#e91e63] font-black hover:underline"
          >
            {isLogin ? 'Register Now' : 'Login Now'}
          </button>
        </p>
      </div>
    </motion.div>
  );
}
