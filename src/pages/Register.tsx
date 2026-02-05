import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { UserPlus, Eye, EyeOff, Terminal } from 'lucide-react';

export function Register() {
  const { isDark, t, language, register } = useApp();
  const navigate = useNavigate();
  const isRtl = language === 'fa';
  
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !email || !password || !confirmPassword) {
      setError(language === 'fa' ? 'لطفاً همه فیلدها را پر کنید' : 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      setError(language === 'fa' ? 'رمز عبور و تکرار آن مطابقت ندارند' : 'Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError(language === 'fa' ? 'رمز عبور باید حداقل ۶ کاراکتر باشد' : 'Password must be at least 6 characters');
      return;
    }

    const success = register(username, email, password);
    if (success) {
      navigate('/');
    } else {
      setError(language === 'fa' ? 'این نام کاربری یا ایمیل قبلاً ثبت شده است' : 'This username or email is already registered');
    }
  };

  return (
    <div className={`min-h-screen pt-20 flex items-center justify-center ${isDark ? 'bg-slate-950' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-4 py-8">
        <div className={`max-w-md mx-auto p-8 rounded-2xl ${isDark ? 'bg-slate-800' : 'bg-white shadow-xl'}`}>
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl flex items-center justify-center">
              <Terminal className="w-8 h-8 text-white" />
            </div>
            <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {t('register')}
            </h1>
            <p className={`mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {language === 'fa' ? 'یک حساب کاربری جدید بسازید' : 'Create a new account'}
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500 text-center">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className={`block mb-2 font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} ${isRtl ? 'text-right' : 'text-left'}`}>
                {t('username')}
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl ${isDark ? 'bg-slate-700 text-white border-slate-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:ring-2 focus:ring-cyan-500 outline-none ${isRtl ? 'text-right' : 'text-left'}`}
                placeholder={language === 'fa' ? 'نام کاربری' : 'Username'}
              />
            </div>

            <div>
              <label className={`block mb-2 font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} ${isRtl ? 'text-right' : 'text-left'}`}>
                {t('email')}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl ${isDark ? 'bg-slate-700 text-white border-slate-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:ring-2 focus:ring-cyan-500 outline-none ${isRtl ? 'text-right' : 'text-left'}`}
                placeholder={language === 'fa' ? 'ایمیل' : 'Email'}
              />
            </div>

            <div>
              <label className={`block mb-2 font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} ${isRtl ? 'text-right' : 'text-left'}`}>
                {t('password')}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl ${isDark ? 'bg-slate-700 text-white border-slate-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:ring-2 focus:ring-cyan-500 outline-none ${isRtl ? 'text-right pr-4 pl-12' : 'text-left pl-4 pr-12'}`}
                  placeholder={language === 'fa' ? 'رمز عبور' : 'Password'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'left-4' : 'right-4'} ${isDark ? 'text-gray-400' : 'text-gray-500'}`}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div>
              <label className={`block mb-2 font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} ${isRtl ? 'text-right' : 'text-left'}`}>
                {language === 'fa' ? 'تکرار رمز عبور' : 'Confirm Password'}
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl ${isDark ? 'bg-slate-700 text-white border-slate-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:ring-2 focus:ring-cyan-500 outline-none ${isRtl ? 'text-right' : 'text-left'}`}
                placeholder={language === 'fa' ? 'تکرار رمز عبور' : 'Confirm Password'}
              />
            </div>

            <button
              type="submit"
              className={`w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all ${isRtl ? 'flex-row-reverse' : ''}`}
            >
              <UserPlus className="w-5 h-5" />
              {t('registerBtn')}
            </button>
          </form>

          {/* Login Link */}
          <div className={`mt-6 text-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {t('hasAccount')}{' '}
            <Link to="/login" className="text-cyan-500 hover:text-cyan-400 font-medium">
              {t('login')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
