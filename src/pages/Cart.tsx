import { useApp } from '../context/AppContext';
import { ShoppingCart, Trash2, CreditCard, Package } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Cart() {
  const { isDark, t, language, cart, removeFromCart, clearCart } = useApp();
  const isRtl = language === 'fa';

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    alert(language === 'fa' ? 'متشکریم! خرید شما با موفقیت انجام شد.' : 'Thank you! Your purchase was successful.');
    clearCart();
  };

  return (
    <div className={`min-h-screen pt-20 ${isDark ? 'bg-slate-950' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className={`mb-8 ${isRtl ? 'text-right' : 'text-left'}`}>
          <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {t('cart')}
          </h1>
        </div>

        {cart.length === 0 ? (
          /* Empty Cart */
          <div className="flex flex-col items-center justify-center py-20">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 ${isDark ? 'bg-slate-800' : 'bg-gray-100'}`}>
              <ShoppingCart className={`w-12 h-12 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
            </div>
            <h2 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {t('cartEmpty')}
            </h2>
            <p className={`mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {language === 'fa' ? 'محصولی به سبد خرید اضافه نشده است' : 'No items added to cart'}
            </p>
            <Link
              to="/download"
              className="px-6 py-3 bg-cyan-500 text-white rounded-xl font-semibold hover:bg-cyan-600 transition-colors"
            >
              {language === 'fa' ? 'مشاهده محصولات' : 'Browse Products'}
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className={`p-6 rounded-2xl ${isDark ? 'bg-slate-800' : 'bg-white shadow-lg'}`}
                >
                  <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-20 h-20 rounded-xl flex items-center justify-center ${isDark ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20' : 'bg-gradient-to-br from-cyan-100 to-blue-100'}`}>
                      <Package className="w-10 h-10 text-cyan-500" />
                    </div>
                    <div className={`flex-1 ${isRtl ? 'text-right' : 'text-left'}`}>
                      <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {item.name}
                      </h3>
                      <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {language === 'fa' ? `تعداد: ${item.quantity}` : `Quantity: ${item.quantity}`}
                      </p>
                    </div>
                    <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                      <span className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className={`p-6 rounded-2xl sticky top-24 ${isDark ? 'bg-slate-800' : 'bg-white shadow-lg'}`}>
                <h2 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'} ${isRtl ? 'text-right' : 'text-left'}`}>
                  {language === 'fa' ? 'خلاصه سفارش' : 'Order Summary'}
                </h2>

                <div className={`space-y-4 mb-6 ${isRtl ? 'text-right' : 'text-left'}`}>
                  {cart.map((item) => (
                    <div key={item.id} className={`flex justify-between ${isRtl ? 'flex-row-reverse' : ''}`}>
                      <span className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {item.name} × {item.quantity}
                      </span>
                      <span className={`${isDark ? 'text-white' : 'text-gray-900'}`}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className={`border-t pt-4 mb-6 ${isDark ? 'border-slate-700' : 'border-gray-200'}`}>
                  <div className={`flex justify-between text-lg font-bold ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{t('total')}</span>
                    <span className={`${isDark ? 'text-white' : 'text-gray-900'}`}>${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className={`w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <CreditCard className="w-5 h-5" />
                  {t('checkout')}
                </button>

                <button
                  onClick={clearCart}
                  className={`w-full mt-3 py-3 rounded-xl font-medium transition-colors ${isDark ? 'bg-slate-700 text-gray-300 hover:bg-slate-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  {language === 'fa' ? 'پاک کردن سبد' : 'Clear Cart'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
