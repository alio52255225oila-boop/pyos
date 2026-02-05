import { useApp } from '../context/AppContext';
import { Users, Target, Award, Heart, Rocket, Globe, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

export function About() {
  const { isDark, t, language } = useApp();
  const isRtl = language === 'fa';
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const team = [
    { name: language === 'fa' ? 'علی رضایی' : 'Ali Rezaei', role: language === 'fa' ? 'بنیان‌گذار و مدیرعامل' : 'Founder & CEO', avatar: '👨‍💻' },
    { name: language === 'fa' ? 'سارا محمدی' : 'Sara Mohammadi', role: language === 'fa' ? 'مدیر فنی' : 'CTO', avatar: '👩‍💻' },
    { name: language === 'fa' ? 'محمد حسینی' : 'Mohammad Hosseini', role: language === 'fa' ? 'توسعه‌دهنده ارشد' : 'Lead Developer', avatar: '🧑‍💻' },
    { name: language === 'fa' ? 'نازنین کریمی' : 'Nazanin Karimi', role: language === 'fa' ? 'طراح رابط کاربری' : 'UI Designer', avatar: '👩‍🎨' },
  ];

  const values = [
    { icon: Target, title: language === 'fa' ? 'ماموریت ما' : 'Our Mission', desc: language === 'fa' ? 'ایجاد سیستم عاملی که برای همه قابل دسترس باشد' : 'Creating an OS accessible to everyone', color: 'from-blue-500 to-cyan-500' },
    { icon: Award, title: language === 'fa' ? 'کیفیت' : 'Quality', desc: language === 'fa' ? 'تعهد به ارائه بهترین کیفیت در هر خط کد' : 'Commitment to delivering the best quality', color: 'from-yellow-500 to-orange-500' },
    { icon: Heart, title: language === 'fa' ? 'جامعه' : 'Community', desc: language === 'fa' ? 'ساخته شده با عشق توسط جامعه توسعه‌دهندگان' : 'Built with love by the developer community', color: 'from-pink-500 to-rose-500' },
    { icon: Users, title: language === 'fa' ? 'همکاری' : 'Collaboration', desc: language === 'fa' ? 'کار تیمی و همکاری باز با همه' : 'Teamwork and open collaboration', color: 'from-purple-500 to-indigo-500' },
  ];

  const milestones = [
    { year: '2025', event: language === 'fa' ? 'تاسیس Py OS' : 'Py OS Founded', icon: Rocket },
    { year: '2025', event: language === 'fa' ? 'انتشار نسخه 1.0' : 'Version 1.0 Released', icon: Globe },
    { year: '2025', event: language === 'fa' ? 'پشتیبانی از دو زبان' : 'Bilingual Support', icon: Users },
    { year: '2025', event: language === 'fa' ? 'رسیدن به 10K دانلود' : 'Reached 10K Downloads', icon: Zap },
  ];

  return (
    <div className={`min-h-screen pt-20 overflow-hidden ${isDark ? 'bg-slate-950' : 'bg-gray-50'}`}>
      {/* Hero */}
      <section className="py-20 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className={`absolute w-[500px] h-[500px] rounded-full blur-3xl opacity-20 top-0 left-1/4 animate-morph ${isDark ? 'bg-cyan-500' : 'bg-cyan-400'}`} />
          <div className={`absolute w-[400px] h-[400px] rounded-full blur-3xl opacity-20 bottom-0 right-1/4 animate-morph delay-300 ${isDark ? 'bg-purple-500' : 'bg-purple-400'}`} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className={`max-w-3xl mx-auto text-center ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <h1 className={`text-5xl md:text-6xl font-bold mb-6`}>
              <span className="gradient-text text-glow">{t('aboutTitle')}</span>
            </h1>
            <p className={`text-xl leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {language === 'fa'
                ? 'Py OS یک سیستم عامل نوآورانه و مدرن است. هدف ما ایجاد یک سیستم عامل ساده، امن و قدرتمند برای همه کاربران است.'
                : 'Py OS is an innovative and modern operating system. Our goal is to create a simple, secure, and powerful OS for all users.'}
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className={`py-24 relative ${isDark ? 'bg-slate-900/50' : 'bg-white'}`}>
        <div className="container mx-auto px-4">
          <div className={`grid md:grid-cols-2 gap-16 items-center`}>
            <div className={`${isRtl ? 'text-right order-2 md:order-1' : 'text-left'} ${isVisible ? 'animate-slide-in-left delay-200' : 'opacity-0'}`}>
              <h2 className={`text-4xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {language === 'fa' ? '📖 داستان ما' : '📖 Our Story'}
              </h2>
              <div className={`space-y-4 text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                <p>
                  {language === 'fa'
                    ? 'Py OS در سال ۲۰۲۵ با هدف ایجاد یک سیستم عامل سبک برای کامپیوترهای قدیمی و ضعیف آغاز شد.'
                    : 'Py OS started in 2025 with the goal of creating a lightweight OS for old and low-end computers.'}
                </p>
                <p>
                  {language === 'fa'
                    ? 'ما معتقدیم که همه باید بتوانند از کامپیوترهای خود استفاده کنند، حتی اگر سخت‌افزار قدیمی داشته باشند.'
                    : 'We believe everyone should be able to use their computers, even if they have old hardware.'}
                </p>
                <p>
                  {language === 'fa'
                    ? 'Py OS با حداقل منابع اجرا می‌شود و تجربه‌ای روان را برای کاربران فراهم می‌کند.'
                    : 'Py OS runs with minimal resources and provides a smooth experience for users.'}
                </p>
              </div>
            </div>
            
            {/* Stats Grid */}
            <div className={`${isRtl ? 'order-1 md:order-2' : ''} ${isVisible ? 'animate-slide-in-right delay-300' : 'opacity-0'}`}>
              <div className={`rounded-3xl overflow-hidden p-8 ${isDark ? 'bg-slate-800/50 border border-slate-700' : 'bg-gray-50 border border-gray-200'}`}>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { value: '2025', label: language === 'fa' ? 'سال تاسیس' : 'Founded' },
                    { value: '50K+', label: language === 'fa' ? 'کاربر' : 'Users' },
                    { value: '100+', label: language === 'fa' ? 'مشارکت‌کننده' : 'Contributors' },
                    { value: '15+', label: language === 'fa' ? 'کشور' : 'Countries' },
                  ].map((stat, index) => (
                    <div 
                      key={index} 
                      className={`p-6 rounded-2xl text-center transition-all duration-300 hover:scale-105 ${isDark ? 'bg-slate-700/50 hover:bg-slate-700' : 'bg-white hover:shadow-lg'}`}
                    >
                      <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                      <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className={`py-24 ${isDark ? 'bg-slate-950' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-4">
          <h2 className={`text-4xl font-bold text-center mb-16 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            <span className="gradient-text">{language === 'fa' ? '🚀 مسیر پیشرفت' : '🚀 Our Journey'}</span>
          </h2>
          
          <div className="max-w-4xl mx-auto relative">
            {/* Timeline Line */}
            <div className={`absolute ${isRtl ? 'right-6' : 'left-6'} top-0 bottom-0 w-0.5 ${isDark ? 'bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500' : 'bg-gradient-to-b from-cyan-400 via-blue-400 to-purple-400'}`} />
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div 
                  key={index} 
                  className={`relative flex items-center gap-8 ${isRtl ? 'flex-row-reverse' : ''}`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center z-10 animate-pulse-glow`}>
                    <milestone.icon className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Content */}
                  <div className={`flex-1 p-6 rounded-2xl transition-all duration-300 hover:scale-[1.02] hover-lift ${isDark ? 'bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50' : 'bg-white border border-gray-200 hover:shadow-xl'} ${isRtl ? 'text-right' : 'text-left'}`}>
                    <span className="text-cyan-500 font-bold text-lg">{milestone.year}</span>
                    <h3 className={`text-xl font-semibold mt-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {milestone.event}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={`py-24 relative ${isDark ? 'bg-slate-900/50' : 'bg-white'}`}>
        <div className="container mx-auto px-4">
          <h2 className={`text-4xl font-bold text-center mb-16 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            <span className="gradient-text">{language === 'fa' ? '💎 ارزش‌های ما' : '💎 Our Values'}</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className={`group p-8 rounded-3xl text-center transition-all duration-500 hover-lift ${isDark ? 'bg-slate-800/50 hover:bg-slate-800 border border-slate-700' : 'bg-gray-50 hover:bg-white border border-gray-100 hover:shadow-2xl'}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 animate-pulse-glow`}>
                  <value.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {value.title}
                </h3>
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} leading-relaxed`}>
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={`py-24 ${isDark ? 'bg-slate-950' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-4">
          <h2 className={`text-4xl font-bold text-center mb-16 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            <span className="gradient-text">{t('ourTeam')}</span>
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <div
                key={index}
                className={`group p-8 rounded-3xl text-center transition-all duration-500 hover-lift ${isDark ? 'bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50' : 'bg-white hover:shadow-2xl border border-gray-100'}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-7xl mb-6 transition-transform duration-500 group-hover:scale-125 group-hover:animate-wave">
                  {member.avatar}
                </div>
                <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {member.name}
                </h3>
                <p className={`${isDark ? 'text-cyan-400' : 'text-cyan-600'} font-medium`}>
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
