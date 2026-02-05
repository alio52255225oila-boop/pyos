import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Download, Check, Star, Send, User, Sparkles, Crown } from 'lucide-react';

export function DownloadPage() {
  const { isDark, t, language, incrementDownload, addToCart, user, comments, addComment } = useApp();
  const isRtl = language === 'fa';
  const [commentText, setCommentText] = useState('');
  const [rating, setRating] = useState(5);
  const [downloadStartedFa, setDownloadStartedFa] = useState(false);
  const [downloadStartedEn, setDownloadStartedEn] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleDownloadFa = () => {
    incrementDownload();
    setDownloadStartedFa(true);
    setTimeout(() => setDownloadStartedFa(false), 3000);
  };

  const handleDownloadEn = () => {
    incrementDownload();
    setDownloadStartedEn(true);
    setTimeout(() => setDownloadStartedEn(false), 3000);
  };

  const handleAddToCart = () => {
    addToCart({
      id: 'pyos-pro',
      name: language === 'fa' ? 'Py OS نسخه حرفه‌ای' : 'Py OS Pro Version',
      price: 49.99
    });
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim() && user) {
      addComment(commentText, rating);
      setCommentText('');
      setRating(5);
    }
  };

  const freeFeatures = [
    language === 'fa' ? 'اجرا روی کامپیوترهای ضعیف' : 'Runs on low-end PCs',
    language === 'fa' ? 'مصرف کم منابع' : 'Low resource usage',
    language === 'fa' ? 'بوت سریع در ۳ ثانیه' : 'Fast boot in 3 seconds',
    language === 'fa' ? 'رابط کاربری ساده' : 'Simple UI',
    language === 'fa' ? 'پشتیبانی جامعه' : 'Community Support',
  ];

  const proFeatures = [
    language === 'fa' ? 'تمام ویژگی‌های رایگان' : 'All Free Features',
    language === 'fa' ? 'تم‌های سفارشی' : 'Custom Themes',
    language === 'fa' ? 'پشتیبانی اختصاصی ۲۴/۷' : '24/7 Priority Support',
    language === 'fa' ? 'به‌روزرسانی خودکار' : 'Auto Updates',
    language === 'fa' ? 'ابزارهای پیشرفته' : 'Advanced Tools',
    language === 'fa' ? 'بدون تبلیغات' : 'No Ads',
  ];

  return (
    <div className={`min-h-screen pt-16 sm:pt-20 overflow-hidden ${isDark ? 'bg-slate-950' : 'bg-gray-50'}`}>
      {/* Header */}
      <section className="py-8 sm:py-12 md:py-20 relative">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className={`absolute w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full blur-3xl opacity-20 top-0 left-1/4 animate-morph ${isDark ? 'bg-cyan-500' : 'bg-cyan-400'}`} />
          <div className={`absolute w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] rounded-full blur-3xl opacity-20 bottom-0 right-1/4 animate-morph delay-300 ${isDark ? 'bg-purple-500' : 'bg-purple-400'}`} />
        </div>

        <div className="container mx-auto px-3 sm:px-4 text-center relative z-10">
          <div className={`${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full mb-4 sm:mb-6 animate-bounce-slow ${isDark ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'bg-cyan-100 text-cyan-700'}`}>
              <Download className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm">{language === 'fa' ? 'آماده دانلود!' : 'Ready to Download!'}</span>
            </div>
            <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4`}>
              <span className="gradient-text text-glow">{t('downloadTitle')}</span>
            </h1>
            <p className={`text-sm sm:text-base md:text-xl px-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {language === 'fa' ? 'سیستم عامل سبک برای کامپیوترهای قدیمی و ضعیف' : 'Lightweight OS for old and low-end computers'}
            </p>
          </div>
        </div>
      </section>

      {/* Free Downloads - Persian & English */}
      <section className="pb-8 sm:pb-12 md:pb-16">
        <div className="container mx-auto px-3 sm:px-4">
          <h2 className={`text-xl sm:text-2xl md:text-3xl font-bold text-center mb-6 sm:mb-8 md:mb-12 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            <span className="gradient-text">🆓 {language === 'fa' ? 'نسخه رایگان' : 'Free Version'}</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-4xl mx-auto">
            {/* Persian Version */}
            <div 
              className={`group rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 transition-all duration-500 hover-lift ${isDark ? 'bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50' : 'bg-white shadow-xl hover:shadow-2xl border border-gray-100'} ${isVisible ? 'animate-slide-in-left delay-200' : 'opacity-0'}`}
              onMouseEnter={() => setHoveredCard('fa')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className={`${isRtl ? 'text-right' : 'text-left'}`}>
                <div className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center mb-4 sm:mb-6 transition-transform duration-500 ${hoveredCard === 'fa' ? 'scale-110 rotate-6' : ''}`}>
                  <span className="text-2xl sm:text-3xl">🇮🇷</span>
                </div>
                <h3 className={`text-lg sm:text-xl md:text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {language === 'fa' ? 'نسخه فارسی' : 'Persian Version'}
                </h3>
                <p className={`text-xs sm:text-sm mb-3 sm:mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {language === 'fa' ? 'رابط کاربری کاملاً فارسی' : 'Fully Persian UI'}
                </p>
                <div className="flex items-baseline gap-1 mb-4 sm:mb-6">
                  <span className={`text-3xl sm:text-4xl md:text-5xl font-bold gradient-text`}>
                    {t('free')}
                  </span>
                </div>
              </div>

              <ul className={`space-y-2 sm:space-y-3 mb-4 sm:mb-6 ${isRtl ? 'text-right' : 'text-left'}`}>
                {freeFeatures.slice(0, 3).map((feature, index) => (
                  <li 
                    key={index} 
                    className={`flex items-center gap-2 sm:gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}
                  >
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
                    </div>
                    <span className={`text-xs sm:text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={handleDownloadFa}
                disabled={downloadStartedFa}
                className={`w-full flex items-center justify-center gap-2 sm:gap-3 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base md:text-lg transition-all duration-300 ${
                  downloadStartedFa
                    ? 'bg-green-500 text-white scale-105'
                    : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 hover:scale-105 hover:shadow-lg'
                } ${isRtl ? 'flex-row-reverse' : ''}`}
              >
                {downloadStartedFa ? (
                  <>
                    <Check className="w-5 h-5 sm:w-6 sm:h-6 animate-bounce" />
                    {language === 'fa' ? 'دانلود شروع شد!' : 'Download Started!'}
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                    {language === 'fa' ? 'دانلود نسخه فارسی' : 'Download Persian'}
                  </>
                )}
              </button>

              <div className={`mt-3 sm:mt-4 text-center text-xs sm:text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                {t('version')}: 1.0.0 | {t('size')}: 850 MB
              </div>
            </div>

            {/* English Version */}
            <div 
              className={`group rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 transition-all duration-500 hover-lift ${isDark ? 'bg-slate-800/50 border border-slate-700 hover:border-blue-500/50' : 'bg-white shadow-xl hover:shadow-2xl border border-gray-100'} ${isVisible ? 'animate-slide-in-right delay-300' : 'opacity-0'}`}
              onMouseEnter={() => setHoveredCard('en')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className={`${isRtl ? 'text-right' : 'text-left'}`}>
                <div className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center mb-4 sm:mb-6 transition-transform duration-500 ${hoveredCard === 'en' ? 'scale-110 rotate-6' : ''}`}>
                  <span className="text-2xl sm:text-3xl">🇬🇧</span>
                </div>
                <h3 className={`text-lg sm:text-xl md:text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {language === 'fa' ? 'نسخه انگلیسی' : 'English Version'}
                </h3>
                <p className={`text-xs sm:text-sm mb-3 sm:mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {language === 'fa' ? 'رابط کاربری کاملاً انگلیسی' : 'Fully English UI'}
                </p>
                <div className="flex items-baseline gap-1 mb-4 sm:mb-6">
                  <span className={`text-3xl sm:text-4xl md:text-5xl font-bold gradient-text`}>
                    {t('free')}
                  </span>
                </div>
              </div>

              <ul className={`space-y-2 sm:space-y-3 mb-4 sm:mb-6 ${isRtl ? 'text-right' : 'text-left'}`}>
                {freeFeatures.slice(0, 3).map((feature, index) => (
                  <li 
                    key={index} 
                    className={`flex items-center gap-2 sm:gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}
                  >
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
                    </div>
                    <span className={`text-xs sm:text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={handleDownloadEn}
                disabled={downloadStartedEn}
                className={`w-full flex items-center justify-center gap-2 sm:gap-3 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base md:text-lg transition-all duration-300 ${
                  downloadStartedEn
                    ? 'bg-blue-500 text-white scale-105'
                    : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:from-blue-600 hover:to-indigo-700 hover:scale-105 hover:shadow-lg'
                } ${isRtl ? 'flex-row-reverse' : ''}`}
              >
                {downloadStartedEn ? (
                  <>
                    <Check className="w-5 h-5 sm:w-6 sm:h-6 animate-bounce" />
                    {language === 'fa' ? 'دانلود شروع شد!' : 'Download Started!'}
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                    {language === 'fa' ? 'دانلود نسخه انگلیسی' : 'Download English'}
                  </>
                )}
              </button>

              <div className={`mt-3 sm:mt-4 text-center text-xs sm:text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                {t('version')}: 1.0.0 | {t('size')}: 800 MB
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pro Version */}
      <section className={`py-8 sm:py-12 md:py-16 ${isDark ? 'bg-slate-900/50' : 'bg-white'}`}>
        <div className="container mx-auto px-3 sm:px-4">
          <h2 className={`text-xl sm:text-2xl md:text-3xl font-bold text-center mb-6 sm:mb-8 md:mb-12 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            <span className="gradient-text">👑 {language === 'fa' ? 'نسخه حرفه‌ای' : 'Pro Version'}</span>
          </h2>

          <div 
            className={`group relative rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 overflow-hidden transition-all duration-500 hover-lift animate-pulse-glow max-w-2xl mx-auto ${isDark ? 'bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border border-cyan-500/30' : 'bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-400 shadow-xl'} ${isVisible ? 'animate-scale-in delay-400' : 'opacity-0'}`}
            onMouseEnter={() => setHoveredCard('pro')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Popular Badge */}
            <div className="absolute top-3 sm:top-4 right-3 sm:right-4 flex items-center gap-1 px-2 py-1 sm:px-3 sm:py-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs sm:text-sm font-bold rounded-full animate-bounce-slow">
              <Crown className="w-3 h-3 sm:w-4 sm:h-4" />
              {language === 'fa' ? 'محبوب' : 'Popular'}
            </div>

            {/* Shimmer Effect */}
            <div className="absolute inset-0 animate-shimmer opacity-10" />

            <div className={`relative ${isRtl ? 'text-right' : 'text-left'}`}>
              <div className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center mb-4 sm:mb-6 transition-transform duration-500 ${hoveredCard === 'pro' ? 'scale-110 rotate-6' : ''}`}>
                <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className={`text-lg sm:text-xl md:text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {t('proVersion')}
              </h3>
              <p className={`text-xs sm:text-sm mb-3 sm:mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {language === 'fa' ? 'تمام ویژگی‌ها + پشتیبانی اختصاصی' : 'All features + Priority support'}
              </p>
              <div className={`flex items-baseline gap-2 mb-4 sm:mb-6 ${isRtl ? 'flex-row-reverse justify-end' : ''}`}>
                <span className={`text-3xl sm:text-4xl md:text-5xl font-bold gradient-text`}>$49.99</span>
                <span className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  / {language === 'fa' ? 'یکبار' : 'once'}
                </span>
              </div>
            </div>

            <ul className={`relative grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mb-4 sm:mb-6 ${isRtl ? 'text-right' : 'text-left'}`}>
              {proFeatures.map((feature, index) => (
                <li 
                  key={index} 
                  className={`flex items-center gap-2 sm:gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 sm:w-4 sm:h-4 text-cyan-500" />
                  </div>
                  <span className={`text-xs sm:text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={handleAddToCart}
              className={`relative w-full flex items-center justify-center gap-2 sm:gap-3 py-3 sm:py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base md:text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/30 ${isRtl ? 'flex-row-reverse' : ''}`}
            >
              <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10">{t('addToCartBtn')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* System Requirements */}
      <section className={`py-8 sm:py-12 ${isDark ? 'bg-slate-950' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-3 sm:px-4">
          <div className={`max-w-3xl mx-auto p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl transition-all duration-300 hover-lift ${isDark ? 'bg-slate-800/50 border border-slate-700' : 'bg-white shadow-xl border border-gray-100'} ${isVisible ? 'animate-scale-in delay-500' : 'opacity-0'}`}>
            <h3 className={`text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 ${isDark ? 'text-white' : 'text-gray-900'} ${isRtl ? 'text-right' : 'text-left'}`}>
              💻 {t('requirements')}
            </h3>
            <p className={`text-xs sm:text-sm mb-4 sm:mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'} ${isRtl ? 'text-right' : 'text-left'}`}>
              {language === 'fa' ? 'Py OS برای اجرا روی کامپیوترهای قدیمی و ضعیف طراحی شده است!' : 'Py OS is designed to run on old and low-end computers!'}
            </p>
            <div className={`grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 md:gap-6 ${isRtl ? 'text-right' : 'text-left'}`}>
              {[
                { label: 'CPU', value: '500 MHz+' },
                { label: 'RAM', value: '256 MB+' },
                { label: language === 'fa' ? 'فضای دیسک' : 'Disk', value: '1 GB+' },
                { label: language === 'fa' ? 'معماری' : 'Arch', value: 'x86/x64' },
              ].map((req, index) => (
                <div key={index} className={`p-3 sm:p-4 rounded-lg sm:rounded-xl transition-all duration-300 hover:scale-105 ${isDark ? 'bg-slate-700/50' : 'bg-gray-50'}`}>
                  <div className={`font-bold text-xs sm:text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{req.label}</div>
                  <div className="text-cyan-500 font-semibold text-sm sm:text-base">{req.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Comments Section */}
      <section className={`py-8 sm:py-12 md:py-24 ${isDark ? 'bg-slate-900/50' : 'bg-white'}`}>
        <div className="container mx-auto px-3 sm:px-4">
          <h2 className={`text-xl sm:text-2xl md:text-4xl font-bold text-center mb-8 sm:mb-12 md:mb-16`}>
            <span className="gradient-text">💬 {t('comments')}</span>
          </h2>

          {/* Add Comment Form */}
          {user ? (
            <form onSubmit={handleSubmitComment} className={`max-w-2xl mx-auto mb-8 sm:mb-12 md:mb-16 p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl transition-all duration-300 hover-lift ${isDark ? 'bg-slate-800/50 border border-slate-700' : 'bg-gray-50 border border-gray-100'}`}>
              <div className={`mb-4 sm:mb-6 ${isRtl ? 'text-right' : 'text-left'}`}>
                <label className={`block mb-2 sm:mb-3 font-bold text-sm sm:text-base ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('rating')}
                </label>
                <div className={`flex gap-1 sm:gap-2 ${isRtl ? 'flex-row-reverse justify-end' : ''}`}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="focus:outline-none transition-transform hover:scale-125"
                    >
                      <Star
                        className={`w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 transition-all duration-300 ${star <= rating ? 'text-yellow-400 fill-yellow-400 scale-110' : isDark ? 'text-gray-600' : 'text-gray-300'}`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-4 sm:mb-6">
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder={t('writeComment')}
                  className={`w-full p-3 sm:p-4 rounded-xl sm:rounded-2xl resize-none h-24 sm:h-32 transition-all duration-300 focus:scale-[1.02] text-sm sm:text-base ${isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-cyan-500' : 'bg-white text-gray-900 border-gray-300 focus:border-cyan-500'} border-2 focus:ring-2 focus:ring-cyan-500/20 outline-none ${isRtl ? 'text-right' : 'text-left'}`}
                />
              </div>

              <button
                type="submit"
                disabled={!commentText.trim()}
                className={`flex items-center gap-2 px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${isRtl ? 'flex-row-reverse mr-auto' : 'ml-auto'}`}
              >
                <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                {t('submitComment')}
              </button>
            </form>
          ) : (
            <div className={`max-w-2xl mx-auto mb-8 sm:mb-12 md:mb-16 p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl text-center ${isDark ? 'bg-slate-800/50 border border-slate-700' : 'bg-gray-50 border border-gray-100'}`}>
              <p className={`text-sm sm:text-base md:text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {language === 'fa' ? '🔐 برای ثبت نظر ابتدا وارد شوید' : '🔐 Please login to leave a comment'}
              </p>
            </div>
          )}

          {/* Comments List */}
          <div className="max-w-2xl mx-auto space-y-4 sm:space-y-6">
            {comments.map((comment, index) => (
              <div
                key={comment.id}
                className={`group p-4 sm:p-6 rounded-2xl sm:rounded-3xl transition-all duration-300 hover-lift ${isDark ? 'bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50' : 'bg-gray-50 border border-gray-100 hover:shadow-xl'}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`flex items-center justify-between mb-3 sm:mb-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div className={`flex items-center gap-2 sm:gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${isDark ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20' : 'bg-gradient-to-br from-cyan-100 to-blue-100'}`}>
                      <User className={`w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`} />
                    </div>
                    <div className={`${isRtl ? 'text-right' : 'text-left'}`}>
                      <div className={`font-bold text-sm sm:text-base ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {comment.username}
                      </div>
                      <div className={`text-xs sm:text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                        {comment.date}
                      </div>
                    </div>
                  </div>
                  <div className={`flex gap-0.5 sm:gap-1 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 ${star <= comment.rating ? 'text-yellow-400 fill-yellow-400' : isDark ? 'text-gray-600' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                </div>
                <p className={`text-sm sm:text-base md:text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'} ${isRtl ? 'text-right' : 'text-left'}`}>
                  {comment.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
