'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, LogOut, Calendar, DollarSign, Tag, ClipboardList } from 'lucide-react';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [subs, setSubs] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [renewalDate, setRenewalDate] = useState('');
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) router.push('/login');
      else { setUser(user); fetchSubscriptions(user.id); }
    };
    checkUser();
  }, []);

  const fetchSubscriptions = async (userId) => {
    const { data, error } = await supabase.from('subscriptions').select('*').eq('user_id', userId);
    if (!error) setSubs(data);
  };

  const addSubscription = async (e) => {
    e.preventDefault();
    if (!name || !price || !renewalDate) return;
    const { error } = await supabase.from('subscriptions').insert([
      { name, price: parseFloat(price), renewal_date: renewalDate, user_id: user.id }
    ]);
    if (!error) { setName(''); setPrice(''); setRenewalDate(''); fetchSubscriptions(user.id); }
  };

  const deleteSubscription = async (id) => {
    const { error } = await supabase.from('subscriptions').delete().eq('id', id);
    if (!error) fetchSubscriptions(user.id);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  const totalPrice = subs.reduce((sum, item) => sum + item.price, 0);

  if (!user) return <div className="flex flex-col items-center justify-center min-h-screen font-bold text-gray-500 animate-pulse text-lg" style={{ backgroundColor: '#e8eaed' }}>جاري فتح خزنتك بأمان...</div>;

  return (
    <div className="min-h-screen relative overflow-hidden font-sans pb-12" style={{ backgroundColor: '#e8eaed' }}>
      
      {/* نيون الخلفية الموحد للوحة التحكم */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/15 rounded-full blur-[140px] animate-neon-1 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[450px] h-[450px] bg-indigo-500/15 rounded-full blur-[120px] animate-neon-2 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto p-4 md:p-8 relative z-10">
        
        {/* هيدر لوحة التحكم */}
        <div className="flex justify-between items-center mb-8 bg-white/80 backdrop-blur-md p-5 rounded-3xl shadow-md border border-white/50">
          <div>
            <h1 className="text-xl md:text-2xl font-black text-gray-800">خزنة اشتراكاتك الذكية</h1>
            <p className="text-gray-400 text-xs mt-1 font-medium">{user.email}</p>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2.5 border border-red-200 text-red-500 bg-red-50/50 rounded-xl font-bold text-xs hover:bg-red-500 hover:text-white hover:scale-105 active:scale-95 shadow-sm transition-all duration-200">
            <LogOut size={16} /> تسجيل خروج
          </button>
        </div>

        {/* بطاقة الإجمالي الحية */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 md:p-8 rounded-3xl shadow-xl shadow-blue-600/10 mb-8 flex justify-between items-center transform hover:scale-[1.005] transition-all duration-300">
          <div>
            <p className="text-blue-100 text-xs font-bold tracking-wider mb-1">إجمالي التزاماتك المالية الشهرية</p>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight">${totalPrice.toFixed(2)}</h2>
          </div>
          <div className="bg-white/10 backdrop-blur-md text-white border border-white/10 px-4 py-2 rounded-2xl text-xs font-black shadow-inner">
            {subs.length} اشتراكات نشطة
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* نموذج الإضافة */}
          <div className="bg-white/90 backdrop-blur-sm p-6 rounded-3xl shadow-md border border-white h-fit transform hover:shadow-xl transition-all duration-300">
            <h3 className="font-black text-base text-gray-800 mb-5 flex items-center gap-2">
              <div className="bg-blue-50 p-2 rounded-lg text-blue-600"><Plus size={16} /></div> إضافة التزام جديد
            </h3>
            <form onSubmit={addSubscription} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-400 block mb-1">اسم الخدمة الرقمية</label>
                <div className="relative">
                  <Tag className="absolute right-3 top-3 text-gray-400" size={16} />
                  <input type="text" required className="w-full pl-4 pr-9 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all" placeholder="مثال: Netflix" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 block mb-1">التكلفة المالية ($ شهرياً)</label>
                <div className="relative">
                  <DollarSign className="absolute right-3 top-3 text-gray-400" size={16} />
                  <input type="number" step="0.01" required className="w-full pl-4 pr-9 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all" placeholder="0.00" value={price} onChange={(e) => setPrice(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 block mb-1">تاريخ تجديد الفاتورة القادمة</label>
                <div className="relative">
                  <Calendar className="absolute right-3 top-3 text-gray-400" size={16} />
                  <input type="date" required className="w-full pl-4 pr-9 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all" value={renewalDate} onChange={(e) => setRenewalDate(e.target.value)} />
                </div>
              </div>
              <button type="submit" className="w-full py-3 bg-blue-600 text-white font-black rounded-xl text-sm hover:bg-blue-700 shadow-md hover:scale-[1.02] active:scale-95 transition-all duration-200">
                حفظ في الخزنة
              </button>
            </form>
          </div>

          {/* عرض الاشتراكات */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-black text-base text-gray-800 flex items-center gap-2 mb-2">
              <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600"><ClipboardList size={16} /></div> التزاماتك المدرجة حالياً
            </h3>
            {subs.length === 0 ? (
              <div className="text-center py-16 bg-white/70 backdrop-blur-sm rounded-3xl border border-dashed border-gray-300 text-gray-400 font-bold text-sm">
                الخزنة فارغة تماماً! ابدأ بملء بياناتك وتوفير أموالك الآن.
              </div>
            ) : (
              subs.map((sub) => (
                <div key={sub.id} className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl border border-white flex justify-between items-center hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 group">
                  <div>
                    <h4 className="font-black text-sm text-gray-800">{sub.name}</h4>
                    <p className="text-[11px] text-gray-400 font-medium flex items-center gap-1 mt-1">
                      <Calendar size={12} /> تاريخ التجديد المجدول: {sub.renewal_date}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-black text-lg text-blue-600">${sub.price.toFixed(2)}</span>
                    <button onClick={() => deleteSubscription(sub.id)} className="text-gray-300 hover:text-red-500 hover:bg-red-50 p-2 rounded-xl transition-all duration-200">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
