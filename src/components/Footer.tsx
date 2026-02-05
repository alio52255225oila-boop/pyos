import { useApp } from '../context/AppContext';
import { Terminal, Github, Twitter, Mail, Heart } from 'lucide-react';

export function Footer() {
  const { isDark, t, language } = useApp();
  const isRtl = language === 'fa';
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`${isDark ? 'bg-slate-900 border-slate-700' : 'bg-gray-100 border-gray-200'} border-t relative overflow-hidden`}>
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute w-96 h-96 rounded-full blur-3xl opacity-5 -bottom-48 -left-48 ${isDark ? 'bg-cyan-500' : 'bg-cyan-400'}`} />
        <div className={`absolute w-96 h-96 rounded-full blur-3xl opacity-5 -bottom-48 -right-48 ${isDark ? 'bg-purple-500' : 'bg-purple-400'}`} />
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className={`grid grid-cols-1 md:grid-cols-4 gap-8 ${isRtl ? 'text-right' : 'text-left'}`}>
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <div className={`flex items-center gap-3 mb-4 ${isRtl ? 'flex-row-reverse justify-end' : ''}`}>
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center animate-pulse-glow">
                <Terminal className="w-6 h-6 text-white" />
              </div>
              <span className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Py OS</span>
            </div>
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-6 leading-relaxed`}>
              {language === 'fa' 
                ? 'سیستم عامل نسل آینده. سریع، امن و زیبا.'
                : 'The next generation operating system. Fast, secure, and beautiful.'}
            </p>
            <div className={`flex gap-4 ${isRtl ? 'flex-row-reverse justify-end' : ''}`}>
              {[
                { icon: Github, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Mail, href: '#' },
              ].map((social, index) => (
                <a 
                  key={index}
                  href={social.href} 
                  className={`p-3 rounded-xl transition-all duration-300 hover:scale-110 hover-glow ${isDark ? 'bg-slate-800 text-gray-400 hover:text-cyan-400 hover:bg-slate-700' : 'bg-white text-gray-600 hover:text-cyan-600 shadow-md hover:shadow-lg'}`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="col-span-1 md:col-span-2">
            <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {t('newsletter')}
            </h3>
            <p className={`mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {language === 'fa' 
                ? 'برای دریافت آخرین اخبار و به‌روزرسانی‌ها عضو شوید'
                : 'Subscribe to get the latest news and updates'}
            </p>
            <div className={`flex gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <input
                type="email"
                placeholder={t('emailPlaceholder')}
                className={`flex-1 px-4 py-3 rounded-xl transition-all duration-300 focus:scale-[1.02] ${isDark ? 'bg-slate-800 text-white border-slate-700 focus:border-cyan-500' : 'bg-white text-gray-900 border-gray-300 focus:border-cyan-500'} border-2 focus:ring-2 focus:ring-cyan-500/20 outline-none`}
              />
              <button className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25">
                {t('subscribeBtn')}
              </button>
            </div>
          </div>
        </div>

        <div className={`mt-12 pt-8 border-t ${isDark ? 'border-slate-700' : 'border-gray-200'}`}>
          <div className={`flex flex-col md:flex-row items-center justify-between gap-4 ${isRtl ? 'md:flex-row-reverse' : ''}`}>
            <p className={`flex items-center gap-2 ${isDark ? 'text-gray-400' : 'text-gray-600'} ${isRtl ? 'flex-row-reverse' : ''}`}>
              {language === 'fa' 
                ? `© ${currentYear} Py OS - تمامی حقوق محفوظ است`
                : `© ${currentYear} Py OS - All rights reserved`}
            </p>
            <p className={`flex items-center gap-2 text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'} ${isRtl ? 'flex-row-reverse' : ''}`}>
              {language === 'fa' ? 'ساخته شده با' : 'Made with'}
              <Heart className="w-4 h-4 text-red-500 animate-pulse" />
              {language === 'fa' ? 'توسط تیم Py OS' : 'by Py OS Team'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
