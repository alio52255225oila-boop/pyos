import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Zap, Shield, Palette, Code, ChevronRight, Download, Star, Sparkles, Cpu, Globe, Layers } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Home() {
  const { isDark, t, language, downloadCount } = useApp();
  const isRtl = language === 'fa';
  const [isVisible, setIsVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const features = [
    { icon: Zap, title: t('feature1'), desc: t('feature1Desc'), color: 'from-yellow-400 to-orange-500' },
    { icon: Shield, title: t('feature2'), desc: t('feature2Desc'), color: 'from-green-400 to-emerald-500' },
    { icon: Palette, title: t('feature3'), desc: t('feature3Desc'), color: 'from-pink-400 to-rose-500' },
    { icon: Code, title: t('feature4'), desc: t('feature4Desc'), color: 'from-purple-400 to-indigo-500' },
  ];

  const floatingIcons = [
    { icon: Cpu, x: 10, y: 20, delay: 0 },
    { icon: Globe, x: 85, y: 15, delay: 1 },
    { icon: Layers, x: 5, y: 60, delay: 2 },
    { icon: Sparkles, x: 90, y: 70, delay: 1.5 },
    { icon: Shield, x: 15, y: 80, delay: 0.5 },
    { icon: Zap, x: 80, y: 40, delay: 2.5 },
  ];

  return (
    <div className={`min-h-screen overflow-hidden ${isDark ? 'bg-slate-950' : 'bg-gray-50'}`}>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Animated Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Gradient Orbs */}
          <div 
            className="absolute w-[600px] h-[600px] rounded-full blur-3xl opacity-30 animate-morph"
            style={{
              background: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
              top: '10%',
              left: '20%',
              transform: `translate(${mousePos.x * 0.02}px, ${mousePos.y * 0.02}px)`,
            }}
          />
          <div 
            className="absolute w-[500px] h-[500px] rounded-full blur-3xl opacity-20 animate-morph delay-300"
            style={{
              background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
              bottom: '10%',
              right: '15%',
              transform: `translate(${mousePos.x * -0.01}px, ${mousePos.y * -0.01}px)`,
            }}
          />
          
          {/* Floating Icons */}
          {floatingIcons.map((item, index) => (
            <div
              key={index}
              className={`absolute animate-float opacity-20 ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`}
              style={{
                left: `${item.x}%`,
                top: `${item.y}%`,
                animationDelay: `${item.delay}s`,
              }}
            >
              <item.icon className="w-8 h-8" />
            </div>
          ))}

          {/* Grid Pattern */}
          <div 
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, ${isDark ? 'white' : 'black'} 1px, transparent 0)`,
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        <div className={`container mx-auto px-4 relative z-10 ${isRtl ? 'text-right' : 'text-left'}`}>
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div 
              className={`inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full mb-4 sm:mb-6 animate-bounce-slow ${isDark ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'bg-cyan-100 text-cyan-700'} ${isRtl ? 'flex-row-reverse' : ''}`}
              style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.5s ease' }}
            >
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 animate-wave" />
              <span className="text-xs sm:text-sm">{language === 'fa' ? 'سبک، سریع، برای همه!' : 'Light, Fast, For Everyone!'}</span>
            </div>

            {/* Main Title */}
            <h1 
              className={`text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold mb-4 sm:mb-6 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}
            >
              <span className="gradient-text text-glow">
                Py OS
              </span>
            </h1>

            {/* Subtitle with typing effect */}
            <p 
              className={`text-lg sm:text-xl md:text-2xl lg:text-3xl mb-3 sm:mb-4 font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'} ${isVisible ? 'animate-slide-up delay-100' : 'opacity-0'}`}
            >
              {language === 'fa' ? 'سیستم عامل سبک و سریع' : 'Lightweight & Fast OS'}
            </p>

            <p 
              className={`text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto px-4 ${isDark ? 'text-gray-400' : 'text-gray-600'} ${isVisible ? 'animate-slide-up delay-200' : 'opacity-0'}`}
            >
              {language === 'fa' 
                ? 'یک سیستم عامل سبک برای کامپیوترهای قدیمی و ضعیف - اجرا روی هر سخت‌افزاری!'
                : 'A lightweight OS for old and low-end computers - runs on any hardware!'}
            </p>

            {/* CTA Buttons */}
            <div 
              className={`flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 px-4 ${isRtl ? 'sm:flex-row-reverse' : ''} ${isVisible ? 'animate-slide-up delay-300' : 'opacity-0'}`}
            >
              <Link
                to="/download"
                className={`group relative flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl sm:rounded-2xl font-semibold overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/30 animate-pulse-glow text-sm sm:text-base ${isRtl ? 'flex-row-reverse' : ''}`}
              >
                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <Download className="w-4 h-4 sm:w-5 sm:h-5 relative z-10 group-hover:animate-bounce" />
                <span className="relative z-10">{t('downloadNow')}</span>
              </Link>
              <Link
                to="/about"
                className={`group flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-semibold transition-all duration-300 hover:scale-105 text-sm sm:text-base ${isDark ? 'bg-slate-800/50 text-white hover:bg-slate-700 border border-slate-700 hover:border-cyan-500' : 'bg-white text-gray-900 hover:bg-gray-100 shadow-lg hover:shadow-xl border border-gray-200'} ${isRtl ? 'flex-row-reverse' : ''}`}
              >
                {t('learnMore')}
                <ChevronRight className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-2 ${isRtl ? 'rotate-180 group-hover:-translate-x-2' : ''}`} />
              </Link>
            </div>
          </div>

          {/* OS Preview with Glassmorphism */}
          <div className={`mt-20 max-w-4xl mx-auto ${isVisible ? 'animate-scale-in delay-400' : 'opacity-0'}`}>
            <div 
              className={`rounded-3xl overflow-hidden shadow-2xl border transition-all duration-500 hover:scale-[1.02] hover:shadow-cyan-500/20 ${isDark ? 'bg-slate-900/80 border-slate-700/50 glass-dark' : 'bg-white/80 border-gray-200 glass'}`}
            >
              {/* Window Header */}
              <div className={`flex items-center gap-2 px-4 py-3 ${isDark ? 'bg-slate-800/80' : 'bg-gray-100/80'}`}>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500 hover:scale-125 transition-transform cursor-pointer" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500 hover:scale-125 transition-transform cursor-pointer" />
                  <div className="w-3 h-3 rounded-full bg-green-500 hover:scale-125 transition-transform cursor-pointer" />
                </div>
                <span className={`text-xs sm:text-sm font-mono ${isDark ? 'text-gray-400' : 'text-gray-600'} mx-auto`}>
                  Py OS Terminal — v1.0.0
                </span>
              </div>
              
              {/* Terminal Content */}
              <div className={`p-6 font-mono text-sm ${isDark ? 'bg-slate-900/90' : 'bg-gray-900'} text-green-400`}>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400">➜</span>
                    <span className="text-purple-400">~</span>
                    <span>pyos --welcome</span>
                  </div>
                  <p className="text-cyan-400 pl-4">
                    🚀 {language === 'fa' ? 'به Py OS خوش آمدید!' : 'Welcome to Py OS!'}
                  </p>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400">➜</span>
                    <span className="text-purple-400">~</span>
                    <span>pyos system --status</span>
                  </div>
                  <div className="pl-4 space-y-1">
                    <p><span className="text-yellow-400">CPU:</span> <span className="text-white">2%</span> ████░░░░░░░░░░░░</p>
                    <p><span className="text-yellow-400">RAM:</span> <span className="text-white">512MB</span> ██████░░░░░░░░░░</p>
                    <p><span className="text-yellow-400">Boot:</span> <span className="text-white">3.2s</span> ⚡ {language === 'fa' ? 'فوق سریع' : 'Ultra Fast'}</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400">➜</span>
                    <span className="text-purple-400">~</span>
                    <span className="animate-pulse">█</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`py-24 relative ${isDark ? 'bg-slate-900/50' : 'bg-white'}`}>
        {/* Section Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className={`absolute w-96 h-96 rounded-full blur-3xl opacity-10 -top-20 -left-20 ${isDark ? 'bg-cyan-500' : 'bg-cyan-400'}`} />
          <div className={`absolute w-96 h-96 rounded-full blur-3xl opacity-10 -bottom-20 -right-20 ${isDark ? 'bg-purple-500' : 'bg-purple-400'}`} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              <span className="gradient-text">{t('whyPyOS')}</span>
            </h2>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {language === 'fa' ? 'ویژگی‌هایی که ما را متمایز می‌کند' : 'Features that set us apart'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group p-8 rounded-3xl transition-all duration-500 hover-lift hover-glow cursor-pointer ${isDark ? 'bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50' : 'bg-gray-50 hover:bg-white border border-gray-100 hover:border-gray-200 hover:shadow-2xl'} ${isRtl ? 'text-right' : 'text-left'}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {feature.title}
                </h3>
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} leading-relaxed`}>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section with Animated Numbers */}
      <section className={`py-24 ${isDark ? 'bg-slate-950' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: `${downloadCount > 50000 ? downloadCount.toLocaleString() : '50K+'}`, label: language === 'fa' ? 'دانلود' : 'Downloads', icon: Download },
              { value: '99.9%', label: language === 'fa' ? 'آپتایم' : 'Uptime', icon: Shield },
              { value: '3s', label: language === 'fa' ? 'زمان بوت' : 'Boot Time', icon: Zap },
              { value: '4.9', label: language === 'fa' ? 'امتیاز' : 'Rating', icon: Star },
            ].map((stat, index) => (
              <div 
                key={index} 
                className={`group p-6 rounded-3xl transition-all duration-300 hover-lift ${isDark ? 'hover:bg-slate-800/50' : 'hover:bg-white hover:shadow-xl'}`}
              >
                <div className={`w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center transition-transform group-hover:scale-110`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className={`${isDark ? 'text-gray-400' : 'text-gray-600'} font-medium`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-24 relative overflow-hidden ${isDark ? 'bg-gradient-to-br from-cyan-900/20 via-slate-900 to-purple-900/20' : 'bg-gradient-to-br from-cyan-100 via-white to-blue-100'}`}>
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-30">
            <div className={`absolute inset-0 rounded-full border-2 ${isDark ? 'border-cyan-500/30' : 'border-cyan-400/30'} animate-pulse`} />
            <div className={`absolute inset-10 rounded-full border-2 ${isDark ? 'border-cyan-500/20' : 'border-cyan-400/20'} animate-pulse delay-100`} />
            <div className={`absolute inset-20 rounded-full border-2 ${isDark ? 'border-cyan-500/10' : 'border-cyan-400/10'} animate-pulse delay-200`} />
          </div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {language === 'fa' ? 'همین الان شروع کنید' : 'Get Started Today'}
          </h2>
          <p className={`text-lg mb-10 max-w-2xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            {language === 'fa' ? 'Py OS را دانلود کنید و تجربه جدیدی را کشف کنید' : 'Download Py OS and discover a new experience'}
          </p>
          <Link
            to="/download"
            className="group relative inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white rounded-2xl font-bold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/30 animate-gradient"
          >
            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <Download className="w-6 h-6 relative z-10 group-hover:animate-bounce" />
            <span className="relative z-10">{t('downloadNow')}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
