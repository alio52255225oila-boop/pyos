import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  username: string;
  email: string;
  isAdmin: boolean;
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface Comment {
  id: string;
  username: string;
  text: string;
  date: string;
  rating: number;
}

interface AppContextType {
  isDark: boolean;
  toggleTheme: () => void;
  language: 'fa' | 'en';
  toggleLanguage: () => void;
  t: (key: string) => string;
  user: User | null;
  login: (username: string, password: string) => boolean;
  register: (username: string, email: string, password: string) => boolean;
  logout: () => void;
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  visitCount: number;
  downloadCount: number;
  incrementDownload: () => void;
  comments: Comment[];
  addComment: (text: string, rating: number) => void;
}

const translations: Record<string, Record<string, string>> = {
  fa: {
    home: 'خانه',
    about: 'درباره ما',
    download: 'دانلود',
    login: 'ورود',
    register: 'ثبت نام',
    cart: 'سبد خرید',
    admin: 'پنل مدیریت',
    logout: 'خروج',
    welcome: 'به Py OS خوش آمدید',
    welcomeDesc: 'یک سیستم عامل مدرن، امن و سریع برای نسل جدید',
    downloadNow: 'دانلود رایگان',
    buyPro: 'خرید نسخه حرفه‌ای',
    features: 'ویژگی‌ها',
    feature1: 'سبک و سریع',
    feature1Desc: 'بوت شدن در کمتر از ۳ ثانیه',
    feature2: 'کم‌مصرف',
    feature2Desc: 'اجرا با حداقل ۲۵۶ مگابایت رم',
    feature3: 'رابط کاربری ساده',
    feature3Desc: 'طراحی ساده و کاربرپسند',
    feature4: 'همه‌کاره',
    feature4Desc: 'اجرا روی هر سخت‌افزاری',
    aboutTitle: 'درباره Py OS',
    aboutDesc: 'Py OS یک سیستم عامل نوآورانه و مدرن است. هدف ما ایجاد یک سیستم عامل ساده، امن و قدرتمند برای همه کاربران است.',
    ourTeam: 'تیم ما',
    downloadTitle: 'دانلود Py OS',
    freeVersion: 'نسخه رایگان',
    proVersion: 'نسخه حرفه‌ای',
    downloadBtn: 'دانلود',
    addToCartBtn: 'افزودن به سبد',
    comments: 'نظرات',
    writeComment: 'نظر خود را بنویسید...',
    submitComment: 'ثبت نظر',
    username: 'نام کاربری',
    email: 'ایمیل',
    password: 'رمز عبور',
    loginBtn: 'ورود',
    registerBtn: 'ثبت نام',
    noAccount: 'حساب کاربری ندارید؟',
    hasAccount: 'حساب کاربری دارید؟',
    adminPanel: 'پنل مدیریت',
    totalVisits: 'تعداد بازدید',
    totalDownloads: 'تعداد دانلود',
    statistics: 'آمار سایت',
    cartEmpty: 'سبد خرید خالی است',
    total: 'جمع کل',
    checkout: 'پرداخت',
    remove: 'حذف',
    price: 'قیمت',
    free: 'رایگان',
    rating: 'امتیاز',
    version: 'نسخه',
    size: 'حجم',
    requirements: 'نیازمندی‌ها',
    copyright: '© ۲۰۲۴ Py OS - تمامی حقوق محفوظ است',
    heroTitle: 'سیستم عامل آینده',
    heroSubtitle: 'سریع، امن، زیبا',
    learnMore: 'بیشتر بدانید',
    whyPyOS: 'چرا Py OS؟',
    testimonials: 'نظرات کاربران',
    contactUs: 'تماس با ما',
    newsletter: 'خبرنامه',
    subscribeBtn: 'عضویت',
    emailPlaceholder: 'ایمیل خود را وارد کنید',
  },
  en: {
    home: 'Home',
    about: 'About Us',
    download: 'Download',
    login: 'Login',
    register: 'Register',
    cart: 'Cart',
    admin: 'Admin Panel',
    logout: 'Logout',
    welcome: 'Welcome to Py OS',
    welcomeDesc: 'A modern, secure, and fast operating system for the next generation',
    downloadNow: 'Download Free',
    buyPro: 'Buy Pro Version',
    features: 'Features',
    feature1: 'Light & Fast',
    feature1Desc: 'Boot in less than 3 seconds',
    feature2: 'Low Resources',
    feature2Desc: 'Runs with just 256MB RAM',
    feature3: 'Simple UI',
    feature3Desc: 'Simple and user-friendly design',
    feature4: 'Universal',
    feature4Desc: 'Runs on any hardware',
    aboutTitle: 'About Py OS',
    aboutDesc: 'Py OS is an innovative and modern operating system. Our goal is to create a simple, secure, and powerful operating system for all users.',
    ourTeam: 'Our Team',
    downloadTitle: 'Download Py OS',
    freeVersion: 'Free Version',
    proVersion: 'Pro Version',
    downloadBtn: 'Download',
    addToCartBtn: 'Add to Cart',
    comments: 'Comments',
    writeComment: 'Write your comment...',
    submitComment: 'Submit',
    username: 'Username',
    email: 'Email',
    password: 'Password',
    loginBtn: 'Login',
    registerBtn: 'Register',
    noAccount: "Don't have an account?",
    hasAccount: 'Already have an account?',
    adminPanel: 'Admin Panel',
    totalVisits: 'Total Visits',
    totalDownloads: 'Total Downloads',
    statistics: 'Site Statistics',
    cartEmpty: 'Cart is empty',
    total: 'Total',
    checkout: 'Checkout',
    remove: 'Remove',
    price: 'Price',
    free: 'Free',
    rating: 'Rating',
    version: 'Version',
    size: 'Size',
    requirements: 'Requirements',
    copyright: '© 2024 Py OS - All rights reserved',
    heroTitle: 'The OS of the Future',
    heroSubtitle: 'Fast, Secure, Beautiful',
    learnMore: 'Learn More',
    whyPyOS: 'Why Py OS?',
    testimonials: 'Testimonials',
    contactUs: 'Contact Us',
    newsletter: 'Newsletter',
    subscribeBtn: 'Subscribe',
    emailPlaceholder: 'Enter your email',
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('pyos-theme');
    return saved ? saved === 'dark' : true;
  });
  
  const [language, setLanguage] = useState<'fa' | 'en'>(() => {
    const saved = localStorage.getItem('pyos-language');
    return (saved as 'fa' | 'en') || 'fa';
  });
  
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('pyos-user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('pyos-cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [visitCount, setVisitCount] = useState(() => {
    const saved = localStorage.getItem('pyos-visits');
    return saved ? parseInt(saved) : 0;
  });
  
  const [downloadCount, setDownloadCount] = useState(() => {
    const saved = localStorage.getItem('pyos-downloads');
    return saved ? parseInt(saved) : 0;
  });
  
  const [comments, setComments] = useState<Comment[]>(() => {
    const saved = localStorage.getItem('pyos-comments');
    return saved ? JSON.parse(saved) : [
      { id: '1', username: 'علی محمدی', text: 'سیستم عامل فوق‌العاده‌ای است!', date: '2024-01-15', rating: 5 },
      { id: '2', username: 'سارا احمدی', text: 'سرعت بوت شدن واقعاً عالیه', date: '2024-01-14', rating: 4 },
      { id: '3', username: 'John Doe', text: 'Amazing OS! Love the Python integration.', date: '2024-01-13', rating: 5 },
    ];
  });

  useEffect(() => {
    const newVisits = visitCount + 1;
    setVisitCount(newVisits);
    localStorage.setItem('pyos-visits', newVisits.toString());
  }, []);

  useEffect(() => {
    localStorage.setItem('pyos-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem('pyos-language', language);
  }, [language]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('pyos-user', JSON.stringify(user));
    } else {
      localStorage.removeItem('pyos-user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('pyos-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('pyos-comments', JSON.stringify(comments));
  }, [comments]);

  const toggleTheme = () => setIsDark(!isDark);
  const toggleLanguage = () => setLanguage(language === 'fa' ? 'en' : 'fa');
  const t = (key: string) => translations[language][key] || key;

  const login = (username: string, password: string): boolean => {
    if (username === 'admin' && password === 'admin') {
      setUser({ username: 'admin', email: 'admin@pyos.com', isAdmin: true });
      return true;
    }
    const users = JSON.parse(localStorage.getItem('pyos-users') || '[]');
    const found = users.find((u: any) => u.username === username && u.password === password);
    if (found) {
      setUser({ username: found.username, email: found.email, isAdmin: false });
      return true;
    }
    return false;
  };

  const register = (username: string, email: string, password: string): boolean => {
    const users = JSON.parse(localStorage.getItem('pyos-users') || '[]');
    if (users.find((u: any) => u.username === username || u.email === email)) {
      return false;
    }
    users.push({ username, email, password });
    localStorage.setItem('pyos-users', JSON.stringify(users));
    setUser({ username, email, isAdmin: false });
    return true;
  };

  const logout = () => setUser(null);

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const clearCart = () => setCart([]);

  const incrementDownload = () => {
    const newCount = downloadCount + 1;
    setDownloadCount(newCount);
    localStorage.setItem('pyos-downloads', newCount.toString());
  };

  const addComment = (text: string, rating: number) => {
    if (!user) return;
    const newComment: Comment = {
      id: Date.now().toString(),
      username: user.username,
      text,
      date: new Date().toISOString().split('T')[0],
      rating
    };
    setComments(prev => [newComment, ...prev]);
  };

  return (
    <AppContext.Provider value={{
      isDark, toggleTheme, language, toggleLanguage, t,
      user, login, register, logout,
      cart, addToCart, removeFromCart, clearCart,
      visitCount, downloadCount, incrementDownload,
      comments, addComment
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
