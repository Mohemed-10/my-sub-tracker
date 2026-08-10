import './globals.css'; // هذا السطر يربط التصميم بكافة صفحات الموقع

export const metadata = {
  title: 'مُتتبع الاشتراكات الذكي',
  description: 'منصة مجانية لإدارة وتتبع اشتراكاتك الشهرية والسنوية بسهولة',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-gray-50 text-gray-900 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
