import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Sun, Moon, Globe, ShoppingCart, Menu, X, Terminal } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Navbar() {
  const { isDark, toggleTheme, language, toggleLanguage, t, user, logout, cart } = useApp();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isRtl = language === 'fa';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: t('home') },
    { path: '/about', label: t('about') },
    { path: '/download', label: t('download') },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? (isDark ? 'bg-slate-900/95 shadow-lg shadow-black/20' : 'bg-white/95 shadow-lg') : 'bg-transparent'} backdrop-blur-md border-b ${scrolled ? (isDark ? 'border-slate-700/50' : 'border-gray-200/50') : 'border-transparent'}`}>
      <div className="container mx-auto px-2 sm:px-4">
        <div className={`flex items-center justify-between h-14 sm:h-16 ${isRtl ? 'flex-row-reverse' : ''}`}>
          {/* Logo */}
          <Link to="/" className={`group flex items-center gap-1.5 sm:gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg sm:rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg group-hover:shadow-cyan-500/30">
              <Terminal className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <span className={`text-base sm:text-xl font-bold transition-all duration-300 group-hover:text-cyan-500 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Py OS
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className={`hidden md:flex items-center gap-1 ${isRtl ? 'flex-row-reverse' : ''}`}>
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  isActive(link.path)
                    ? 'text-white'
                    : isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {isActive(link.path) && (
                  <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl -z-10 animate-scale-in" />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className={`hidden md:flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl transition-all duration-300 hover:scale-110 ${isDark ? 'text-yellow-400 hover:bg-yellow-500/10' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={toggleLanguage}
              className={`p-2.5 rounded-xl transition-all duration-300 hover:scale-110 flex items-center gap-1 ${isDark ? 'text-gray-300 hover:bg-slate-800' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <Globe className="w-5 h-5" />
              <span className="text-sm font-medium">{language === 'fa' ? 'EN' : 'فا'}</span>
            </button>

            <Link 
              to="/cart" 
              className={`relative p-2.5 rounded-xl transition-all duration-300 hover:scale-110 ${isDark ? 'text-gray-300 hover:bg-slate-800' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <ShoppingCart className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold rounded-full flex items-center justify-center animate-bounce-slow">
                  {cart.length}
                </span>
              )}
            </Link>

            {user ? (
              <div className={`flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
                {user.isAdmin && (
                  <Link 
                    to="/admin" 
                    className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25"
                  >
                    {t('admin')}
                  </Link>
                )}
                <span className={`px-3 py-1 rounded-lg ${isDark ? 'bg-slate-800 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                  {user.username}
                </span>
                <button 
                  onClick={logout} 
                  className="px-4 py-2 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-xl font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/25"
                >
                  {t('logout')}
                </button>
              </div>
            ) : (
              <div className={`flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <Link 
                  to="/login" 
                  className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 hover:scale-105 ${isDark ? 'text-gray-300 hover:bg-slate-800' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  {t('login')}
                </Link>
                <Link 
                  to="/register" 
                  className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25"
                >
                  {t('register')}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden p-2 rounded-xl transition-all duration-300 ${isDark ? 'text-white hover:bg-slate-800' : 'text-gray-900 hover:bg-gray-100'}`}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-500 ${isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className={`py-4 border-t ${isDark ? 'border-slate-700' : 'border-gray-200'}`}>
            <div className="flex flex-col gap-2">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive(link.path)
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                      : isDark ? 'text-gray-300 hover:bg-slate-800' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              
              <div className={`flex items-center gap-2 px-4 py-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <button 
                  onClick={toggleTheme} 
                  className={`p-2.5 rounded-xl ${isDark ? 'text-yellow-400 bg-slate-800' : 'text-gray-600 bg-gray-100'}`}
                >
                  {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
                <button 
                  onClick={toggleLanguage} 
                  className={`p-2.5 rounded-xl ${isDark ? 'text-gray-300 bg-slate-800' : 'text-gray-600 bg-gray-100'}`}
                >
                  <Globe className="w-5 h-5" />
                </button>
                <Link 
                  to="/cart" 
                  onClick={() => setIsMenuOpen(false)} 
                  className={`relative p-2.5 rounded-xl ${isDark ? 'text-gray-300 bg-slate-800' : 'text-gray-600 bg-gray-100'}`}
                >
                  <ShoppingCart className="w-5 h-5" />
                  {cart.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-500 text-white text-xs rounded-full flex items-center justify-center">
                      {cart.length}
                    </span>
                  )}
                </Link>
              </div>
              
              {user ? (
                <>
                  {user.isAdmin && (
                    <Link 
                      to="/admin" 
                      onClick={() => setIsMenuOpen(false)} 
                      className="mx-4 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl text-center font-medium"
                    >
                      {t('admin')}
                    </Link>
                  )}
                  <button 
                    onClick={() => { logout(); setIsMenuOpen(false); }} 
                    className="mx-4 px-4 py-3 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-xl font-medium"
                  >
                    {t('logout')}
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    to="/login" 
                    onClick={() => setIsMenuOpen(false)} 
                    className={`mx-4 px-4 py-3 rounded-xl text-center ${isDark ? 'text-gray-300 bg-slate-800' : 'text-gray-600 bg-gray-100'}`}
                  >
                    {t('login')}
                  </Link>
                  <Link 
                    to="/register" 
                    onClick={() => setIsMenuOpen(false)} 
                    className="mx-4 px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl text-center font-medium"
                  >
                    {t('register')}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
