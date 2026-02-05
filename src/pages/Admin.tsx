import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Users, Download, TrendingUp, Eye, MessageSquare } from 'lucide-react';

export function Admin() {
  const { isDark, t, language, user, visitCount, downloadCount, comments } = useApp();
  const navigate = useNavigate();
  const isRtl = language === 'fa';

  useEffect(() => {
    if (!user || !user.isAdmin) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user || !user.isAdmin) {
    return null;
  }

  const stats = [
    {
      icon: Eye,
      label: t('totalVisits'),
      value: visitCount.toLocaleString(language === 'fa' ? 'fa-IR' : 'en-US'),
      color: 'from-blue-500 to-cyan-500',
      bgColor: isDark ? 'bg-blue-500/10' : 'bg-blue-50'
    },
    {
      icon: Download,
      label: t('totalDownloads'),
      value: downloadCount.toLocaleString(language === 'fa' ? 'fa-IR' : 'en-US'),
      color: 'from-green-500 to-emerald-500',
      bgColor: isDark ? 'bg-green-500/10' : 'bg-green-50'
    },
    {
      icon: MessageSquare,
      label: language === 'fa' ? 'تعداد نظرات' : 'Total Comments',
      value: comments.length.toLocaleString(language === 'fa' ? 'fa-IR' : 'en-US'),
      color: 'from-purple-500 to-pink-500',
      bgColor: isDark ? 'bg-purple-500/10' : 'bg-purple-50'
    },
    {
      icon: TrendingUp,
      label: language === 'fa' ? 'نرخ تبدیل' : 'Conversion Rate',
      value: visitCount > 0 ? `${((downloadCount / visitCount) * 100).toFixed(1)}%` : '0%',
      color: 'from-orange-500 to-red-500',
      bgColor: isDark ? 'bg-orange-500/10' : 'bg-orange-50'
    },
  ];

  // Recent activity - mock data
  const recentActivity = [
    { action: language === 'fa' ? 'دانلود نسخه رایگان' : 'Free version download', time: '5 min ago', icon: Download },
    { action: language === 'fa' ? 'ثبت نظر جدید' : 'New comment', time: '12 min ago', icon: MessageSquare },
    { action: language === 'fa' ? 'بازدید کننده جدید' : 'New visitor', time: '18 min ago', icon: Users },
    { action: language === 'fa' ? 'خرید نسخه Pro' : 'Pro purchase', time: '1 hour ago', icon: TrendingUp },
    { action: language === 'fa' ? 'دانلود نسخه رایگان' : 'Free version download', time: '2 hours ago', icon: Download },
  ];

  return (
    <div className={`min-h-screen pt-20 ${isDark ? 'bg-slate-950' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className={`mb-8 ${isRtl ? 'text-right' : 'text-left'}`}>
          <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {t('adminPanel')}
          </h1>
          <p className={`mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {language === 'fa' ? `خوش آمدید، ${user.username}` : `Welcome, ${user.username}`}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`p-6 rounded-2xl ${isDark ? 'bg-slate-800' : 'bg-white shadow-lg'}`}
            >
              <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
                <div className={`${isRtl ? 'text-right' : 'text-left'}`}>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {stat.label}
                  </p>
                  <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {stat.value}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Chart Placeholder */}
          <div className={`p-6 rounded-2xl ${isDark ? 'bg-slate-800' : 'bg-white shadow-lg'}`}>
            <h2 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'} ${isRtl ? 'text-right' : 'text-left'}`}>
              {t('statistics')}
            </h2>
            <div className={`h-64 flex items-end gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
              {[40, 70, 45, 90, 60, 80, 55].map((height, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-gradient-to-t from-cyan-500 to-blue-500 rounded-t-lg transition-all hover:opacity-80"
                    style={{ height: `${height}%` }}
                  />
                  <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][index]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className={`p-6 rounded-2xl ${isDark ? 'bg-slate-800' : 'bg-white shadow-lg'}`}>
            <h2 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'} ${isRtl ? 'text-right' : 'text-left'}`}>
              {language === 'fa' ? 'فعالیت‌های اخیر' : 'Recent Activity'}
            </h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-4 p-3 rounded-xl ${isDark ? 'bg-slate-700/50' : 'bg-gray-50'} ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`w-10 h-10 rounded-lg ${isDark ? 'bg-slate-600' : 'bg-gray-200'} flex items-center justify-center`}>
                    <activity.icon className={`w-5 h-5 ${isDark ? 'text-gray-300' : 'text-gray-600'}`} />
                  </div>
                  <div className={`flex-1 ${isRtl ? 'text-right' : 'text-left'}`}>
                    <p className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {activity.action}
                    </p>
                    <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Comments */}
        <div className={`mt-8 p-6 rounded-2xl ${isDark ? 'bg-slate-800' : 'bg-white shadow-lg'}`}>
          <h2 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'} ${isRtl ? 'text-right' : 'text-left'}`}>
            {language === 'fa' ? 'آخرین نظرات' : 'Recent Comments'}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className={`border-b ${isDark ? 'border-slate-700' : 'border-gray-200'}`}>
                  <th className={`py-3 px-4 ${isDark ? 'text-gray-400' : 'text-gray-600'} font-medium ${isRtl ? 'text-right' : 'text-left'}`}>
                    {language === 'fa' ? 'کاربر' : 'User'}
                  </th>
                  <th className={`py-3 px-4 ${isDark ? 'text-gray-400' : 'text-gray-600'} font-medium ${isRtl ? 'text-right' : 'text-left'}`}>
                    {language === 'fa' ? 'نظر' : 'Comment'}
                  </th>
                  <th className={`py-3 px-4 ${isDark ? 'text-gray-400' : 'text-gray-600'} font-medium ${isRtl ? 'text-right' : 'text-left'}`}>
                    {language === 'fa' ? 'امتیاز' : 'Rating'}
                  </th>
                  <th className={`py-3 px-4 ${isDark ? 'text-gray-400' : 'text-gray-600'} font-medium ${isRtl ? 'text-right' : 'text-left'}`}>
                    {language === 'fa' ? 'تاریخ' : 'Date'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {comments.slice(0, 5).map((comment) => (
                  <tr key={comment.id} className={`border-b ${isDark ? 'border-slate-700' : 'border-gray-100'}`}>
                    <td className={`py-3 px-4 ${isDark ? 'text-white' : 'text-gray-900'} ${isRtl ? 'text-right' : 'text-left'}`}>
                      {comment.username}
                    </td>
                    <td className={`py-3 px-4 ${isDark ? 'text-gray-300' : 'text-gray-600'} ${isRtl ? 'text-right' : 'text-left'}`}>
                      {comment.text.length > 50 ? comment.text.substring(0, 50) + '...' : comment.text}
                    </td>
                    <td className={`py-3 px-4 ${isRtl ? 'text-right' : 'text-left'}`}>
                      <span className="text-yellow-400">{'★'.repeat(comment.rating)}</span>
                    </td>
                    <td className={`py-3 px-4 ${isDark ? 'text-gray-400' : 'text-gray-500'} ${isRtl ? 'text-right' : 'text-left'}`}>
                      {comment.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
