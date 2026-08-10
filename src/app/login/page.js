'use client';
import { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useRouter } from 'next/navigation';
import { KeyRound, Mail, ArrowRight, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) alert('خطأ في تسجيل الدخول: ' + error.message);
    else router.push('/dashboard');
    setLoading(true);
  };

  const handleSignUp = async () => {
    if (!email || !password) return alert('الرجاء كتابة البريد وكلمة المرور أولاً');
    setLoading(true);
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) alert('خطأ في إنشاء الحساب: ' + error.message);
    else alert('تم إنشاء الحساب! تحقق من بريدك الإلكتروني لتأكيد الرابط لتتمكن من الدخول.');
    setLoading(false);
  };

  // 🛠️ وظيفة استعادة كلمة المرور الجديدة
  const handleForgotPassword = async () => {
    if (!email) return alert('الرجاء كتابة بريدك الإلكتروني أولاً في الخانة المخصصة لإرسال رابط الاستعادة.');
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login`,
    });
    if (error) alert('خطأ: ' + error.message);
    else alert('تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني بنجاح!');
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen relative overflow-hidden p-4 select-none" style={{ backgroundColor: '#e8eaed' }}>
      
      {/* نيون الخلفية المتناسق مع الرئيسية */}
      <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-[120px] animate-neon-1"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-indigo-500/20 rounded-full blur-[120px] animate-neon-2"></div>

      <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-white w-full max-w-md relative z-10 transform hover:scale-[1.01] transition-all duration-300">
        
        {/* زر العودة للرئيسية بحركة حية */}
        <a href="/" className="inline-flex items-center gap-1 text-xs font-bold text-gray-400 hover:text-blue-600 mb-6 group transition-colors">
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /> العودة للرئيسية
        </a>

        <h2 className="text-2xl font-black text-gray-800 text-center mb-2">أهلاً بك مجدداً</h2>
        <p className="text-sm text-gray-400 text-center mb-8">ابدأ في تتبع ميزانيتك بذكاء</p>
        
        <form onSubmit={handleLogin} className="space-y-5">
          <div className="relative">
            <label className="block text-xs font-bold text-gray-500 mb-1">البريد الإلكتروني</label>
            <div className="relative">
              <Mail className="absolute right-3 top-3.5 text-gray-400" size={18} />
              <input type="email" required className="w-full pl-4 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </div>

          <div className="relative">
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-bold text-gray-500">كلمة المرور</label>
              
              {/* 🛠️ خيار هل نسيت كلمة المرور الجديد والمطلوب */}
              <button type="button" onClick={handleForgotPassword} className="text-xs font-bold text-blue-600 hover:underline">
                هل نسيت كلمة المرور؟
              </button>
            </div>
            <div className="relative">
              <KeyRound className="absolute right-3 top-3.5 text-gray-400" size={18} />
              <input type={showPassword ? 'text' : 'password'} required className="w-full pl-12 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute left-3 top-3.5 text-gray-400 hover:text-blue-600 transition-colors">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full py-3.5 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-600/10 hover:shadow-blue-600/20 hover:scale-[1.02] active:scale-95 transition-all duration-200 text-sm">
            {loading ? 'جاري التحميل...' : 'تسجيل الدخول'}
          </button>
        </form>

        <div className="relative flex py-4 items-center">
          <div className="flex-grow border-t border-gray-200"></div>
          <span className="flex-shrink mx-4 text-gray-400 text-xs font-bold">ليس لديك حساب؟</span>
          <div className="flex-grow border-t border-gray-200"></div>
        </div>

        <button onClick={handleSignUp} disabled={loading} className="w-full py-3.5 border-2 border-dashed border-blue-600 text-blue-600 font-bold rounded-xl hover:bg-blue-50 hover:scale-[1.02] active:scale-95 transition-all duration-200 text-sm">
          إنشاء حساب جديد بالبيانات أعلاه
        </button>
      </div>
    </div>
  );
}
