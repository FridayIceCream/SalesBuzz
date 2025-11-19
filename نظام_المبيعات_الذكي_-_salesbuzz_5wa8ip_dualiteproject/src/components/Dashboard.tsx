import React from 'react';
import { TrendingUp, Users, Target, DollarSign } from 'lucide-react';

const Dashboard: React.FC = () => {
  const stats = [
    { label: 'إجمالي العملاء', value: '1,234', change: '+12%', icon: Users, color: 'blue' },
    { label: 'معدل التحويل', value: '68%', change: '+5%', icon: Target, color: 'green' },
    { label: 'المبيعات الشهرية', value: '450,000 ر.س', change: '+18%', icon: DollarSign, color: 'purple' },
    { label: 'النمو السنوي', value: '145%', change: '+22%', icon: TrendingUp, color: 'orange' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">مرحباً بك في SalesBuzz AI</h2>
        <p className="text-gray-600 mt-2">نظامك الذكي المتكامل لإدارة وتحليل المبيعات</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'bg-blue-100 text-blue-600',
            green: 'bg-green-100 text-green-600',
            purple: 'bg-purple-100 text-purple-600',
            orange: 'bg-orange-100 text-orange-600',
          }[stat.color];

          return (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${colorClasses}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-green-600 text-sm font-semibold">{stat.change}</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</h3>
              <p className="text-gray-600 text-sm">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-3">ابدأ الآن مع الذكاء الاصطناعي</h3>
        <p className="text-blue-100 mb-6">
          اختر أحد الأقسام من القائمة الجانبية لبدء تحليل بيانات العملاء، إنشاء سيناريوهات المبيعات، أو الحصول على تقارير مفصلة
        </p>
        <div className="flex flex-wrap gap-3">
          <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
            تحليل عميل جديد
          </button>
          <button className="px-6 py-3 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition-colors">
            عرض التقارير
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-4">آخر العملاء المؤهلين</h3>
          <div className="space-y-3">
            {['أحمد محمد', 'سارة علي', 'محمد عبدالله'].map((name, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{name}</p>
                    <p className="text-sm text-gray-500">احتمالية الشراء: {85 - idx * 10}%</p>
                  </div>
                </div>
                <span className="text-green-600 font-semibold">عالي</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-4">نصائح سريعة</h3>
          <div className="space-y-3">
            <div className="p-4 bg-blue-50 border-r-4 border-blue-600 rounded-lg">
              <p className="text-sm font-semibold text-blue-900">استخدم التحليل الذكي</p>
              <p className="text-sm text-blue-700 mt-1">احصل على رؤى عميقة حول سلوك عملائك</p>
            </div>
            <div className="p-4 bg-purple-50 border-r-4 border-purple-600 rounded-lg">
              <p className="text-sm font-semibold text-purple-900">سيناريوهات متعددة</p>
              <p className="text-sm text-purple-700 mt-1">جرب أساليب مبيعات مختلفة لكل عميل</p>
            </div>
            <div className="p-4 bg-green-50 border-r-4 border-green-600 rounded-lg">
              <p className="text-sm font-semibold text-green-900">تتبع الأداء</p>
              <p className="text-sm text-green-700 mt-1">راقب معدلات التحويل والنتائج باستمرار</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
