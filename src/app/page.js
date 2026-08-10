import { CreditCard, Bell, ShieldCheck, ArrowLeft, TrendingDown } from 'lucide-react';

export default function Home() {
  return (
    // الحاوية الرئيسية ممتدة ومرتبطة بكامل الشاشة لإحياء كل عناصر الصفحة
    <div className="flex flex-col min-h-screen relative overflow-hidden font-sans select-none z-10" style={{ backgroundColor: '#e8eaed' }}>
      
      {/* 🌟 الدوائر النيون المضيئة الكبرى - تم ربطها بكامل الشاشة وإجبار كرت الشاشة على تحريكها في الخلفية الإجمالية للموقع */}
      <div className="absolute top-[-5%] right-[-5%] w-[550px] h-[550px] bg-blue-500/30 rounded-full blur-[90px] animate-neon-1 transform-gpu pointer-events-none -z-10"></div>
      <div className="absolute bottom-[5%] left-[-5%] w-[500px] h-[500px] bg-indigo-500/30 rounded-full blur-[80px] animate-neon-2 transform-gpu pointer-events-none -z-10"></div>

      {/* 🔹 الهيدر الزجاجي التفاعلي - يتفاعل ويمتزج مع حركة النيون التي تحته */}
      <header className="w-full bg-white/60 backdrop-blur-lg border-b border-gray-300/40 sticky top-0 z-50 shadow-sm transition-all duration-300 hover:bg-white/80">
        <div className="w-full px-6 md:px-12 h-16 flex justify-between items-center">
          
          {/* اسم الموقع */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="bg-blue-600 p-2.5 rounded-xl text-white shadow-md shadow-blue-500/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
              <CreditCard size={20} />
            </div>
            <span className="text-xl font-black text-gray-800 tracking-tight group-hover:text-blue-600 transition-colors duration-200">
              مُتتبع <span className="text-blue-600">الاشتراكات</span>
            </span>
          </div>

          {/* الأزرار العلوية */}
          <div className="flex items-center gap-4">
            <a href="/login" className="text-sm font-bold text-gray-600 hover:text-blue-600 hover:scale-105 transition-all duration-200">
              تسجيل الدخول
            </a>
            <a href="/login" className="text-sm font-bold bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 shadow-md shadow-blue-600/10 hover:shadow-blue-600/20 hover:scale-105 active:scale-95 transition-all duration-200">
              ابدأ مجاناً
            </a>
          </div>

        </div>
      </header>

      {/* 🔹 المحتوى الرئيسي الشامل لكل أقسام الصفحة */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-6xl mx-auto w-full py-12 md:py-16 relative z-20">
        
        {/* الشارة الترحيبية الثابتة */}
        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 px-4 py-1.5 rounded-full text-xs font-bold mb-6 shadow-sm">
          <TrendingDown size={14} /> التحديث الجديد متاح الآن مجاناً
        </div>

        {/* العنوان الكبير والمنسق بالمسافة المطلوبة */}
        <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight leading-snug md:leading-tight">
          وفّر فلوسك وتتبع <br />
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent drop-shadow-sm">اشتراكاتك الرقمية</span> بذكاء
        </h1>
        
        <p className="text-gray-600 text-lg md:text-xl max-w-2xl mb-8 leading-relaxed">
          منصة واحدة ذكية تمكنك من متابعة وإدارة كافة مصاريفك، تجديداتك، واشتراكاتك الشهرية والسنوية بكل خصوصية وبدون ربط بنكي معقد.
        </p>
        
        {/* زر رئيسي نابض بالحياة والتفاعل */}
        <a href="/login" className="group flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-blue-600/20 hover:bg-blue-700 hover:shadow-blue-600/30 hover:scale-105 active:scale-95 transition-all duration-300 text-lg">
          ابدأ رحلة التوفير الآن 
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-200" />
        </a>

        {/* 📊 معاينة سريعة تفاعلية (Dashboard Mockup) مدمج بها تأثير زجاجي ناعم يبرز حركة النيون من خلفها */}
        <div className="w-full max-w-2xl bg-white/70 backdrop-blur-md border border-white p-4 rounded-2xl shadow-xl mt-16 text-right flex flex-col gap-3 transform hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300">
          <div className="flex justify-between items-center border-b pb-2 border-gray-200/50">
            <span className="text-xs text-gray-400 font-bold">معاينة لوحة التحكم الخاصة بك</span>
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-400 block"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-400 block"></span>
              <span className="w-3 h-3 rounded-full bg-green-400 block"></span>
            </div>
          </div>
          <div className="flex justify-between items-center bg-gradient-to-l from-blue-600 to-blue-700 text-white p-4 rounded-xl shadow-md">
            <div>
              <p className="text-[10px] text-blue-200 font-bold">المجموع الشهري التقريبي</p>
              <h4 className="text-2xl font-black">$39.47</h4>
            </div>
            <div className="bg-blue-500/30 px-3 py-1 rounded-lg text-xs font-bold border border-blue-400/20">
              3 اشتراكات نشطة
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center bg-white/40 p-2.5 rounded-xl border border-gray-200/100">
              <span className="font-bold text-sm text-gray-700">Netflix</span>
              <span className="font-black text-sm text-blue-600">$15.49</span>
            </div>
            <div className="flex justify-between items-center bg-white/40 p-2.5 rounded-xl border border-gray-200/100">
              <span className="font-bold text-sm text-gray-700">Spotify</span>
              <span className="font-black text-sm text-blue-600">$10.99</span>
            </div>
            <div className="flex justify-between items-center bg-white/40 p-2.5 rounded-xl border border-gray-200/100">
              <span className="font-bold text-sm text-gray-700">GYM </span>
              <span className="font-black text-sm text-blue-600">$12.99</span>
            </div>
          </div>
        </div>

        {/* 🔹 بطاقات المميزات التفاعلية تطفو بشكل جمالي فوق نيون الخلفية الكلية */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 w-full">
          
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-md border border-gray-200/30 flex flex-col items-center text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
              <CreditCard className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl text-gray-800 mb-2">إدارة مريحة</h3>
            <p className="text-gray-500 text-sm leading-relaxed">أضف وعدِّل وتتبع اشتراكاتك يدوياً في ثوانٍ معدودة وبكل مرونة وحرية تامة.</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-md border border-gray-200/30 flex flex-col items-center text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer">
            <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
              <Bell className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl text-gray-800 mb-2">تنبيهات ذكية</h3>
            <p className="text-gray-500 text-sm leading-relaxed">احصل على إشعارات دورية منبثقة قبل مواعيد سحب وتجديد المبالغ المالية.</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-md border border-gray-200/30 flex flex-col items-center text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl text-gray-800 mb-2">سرية مطلقة</h3>
            <p className="text-gray-500 text-sm leading-relaxed">بيانات مصاريفك مشفرة محلياً؛ لا نطلب أي ربط مباشر أو حساس ببطاقاتك البنكية.</p>
          </div>

        </div>
      </main>

      <footer className="text-center py-6 border-t border-slate-900 text-xs text-slate-600">
        © SubTracker. جميع الحقوق محفوظة.
      </footer>
    </div>
  );
}
