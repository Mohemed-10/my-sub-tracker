/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // 🌟 تم تسجيل الحركات رسمياً لتنبض وتطفو في الخلفية الكلية
      animation: {
        'neon-1': 'pulseGlow 8s ease-in-out infinite',
        'neon-2': 'floatGlow 10s ease-in-out infinite',
      },
      // 🛠️ تم إصلاح قيم الـ transform ووضعها داخل علامات تنصيص لتعمل بدون أي أخطاء
      keyframes: {
        pulseGlow: {
          '0%, 100%': { transform: 'scale(1) translate(0px, 0px)', opacity: '0.2' },
          '50%': { transform: 'scale(1.1) translate(10px, -15px)', opacity: '0.45' },
        },
        floatGlow: {
          '0%, 100%': { transform: 'scale(1) translate(0px, 0px)', opacity: '0.2' },
          '50%': { transform: 'scale(1.15) translate(-15px, 20px)', opacity: '0.45' },
        },
      },
    },
  },
  plugins: [],
};
