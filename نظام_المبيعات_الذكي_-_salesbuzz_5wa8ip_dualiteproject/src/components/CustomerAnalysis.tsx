import React, { useState } from 'react';
import { Search, TrendingUp, DollarSign, Heart, MapPin } from 'lucide-react';

const CustomerAnalysis: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    interests: '',
    budget: '',
    behavior: '',
    source: '',
  });
  const [analysis, setAnalysis] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const budgetNum = parseInt(formData.budget) || 0;
    const analysisResult = {
      customerProfile: {
        segment: budgetNum > 50000 ? 'VIP' : budgetNum > 20000 ? 'متميز' : 'عادي',
        buyingPower: budgetNum > 50000 ? 'عالية جداً' : budgetNum > 20000 ? 'عالية' : 'متوسطة',
        loyaltyPotential: formData.behavior.includes('متكرر') ? 'مرتفع' : 'متوسط',
      },
      insights: [
        `العميل ${formData.name} يظهر اهتماماً واضحاً في ${formData.interests}`,
        `الميزانية المتاحة (${formData.budget} ر.س) تشير إلى قدرة شرائية ${budgetNum > 30000 ? 'ممتازة' : 'جيدة'}`,
        `مصدر العميل (${formData.source}) يعد من القنوات ${formData.source.includes('مباشر') ? 'الأكثر موثوقية' : 'الفعالة'}`,
        `السلوك الشرائي (${formData.behavior}) يوحي بـ ${formData.behavior.includes('سريع') ? 'قرار شراء سريع' : 'حاجة للمتابعة'}`,
      ],
      recommendations: [
        budgetNum > 40000 ? 'تقديم منتجات وخدمات متميزة' : 'عرض باقات متنوعة بأسعار تنافسية',
        'المتابعة خلال 24-48 ساعة لضمان عدم فقدان الفرصة',
        formData.interests.includes('تقنية') ? 'التركيز على الابتكار والتقنيات الحديثة' : 'التركيز على الجودة والقيمة',
        'إنشاء عرض مخصص بناءً على الاهتمامات المحددة',
      ],
      nextSteps: [
        'إعداد عرض تقديمي مخصص',
        'جدولة مكالمة تعريفية',
        'إرسال مواد تسويقية ذات صلة',
        'تفعيل نظام المتابعة الآلي',
      ],
    };

    setAnalysis(analysisResult);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">تحليل بيانات العميل</h2>
        <p className="text-gray-600 mb-6">أدخل بيانات العميل للحصول على تحليل شامل باستخدام الذكاء الاصطناعي</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">اسم العميل</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="أحمد محمد"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">الميزانية (ر.س)</label>
              <input
                type="number"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="25000"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">الاهتمامات</label>
              <input
                type="text"
                value={formData.interests}
                onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="تقنية، تصميم، تسويق"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">مصدر العميل</label>
              <select
                value={formData.source}
                onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">اختر المصدر</option>
                <option value="موقع إلكتروني">موقع إلكتروني</option>
                <option value="وسائل التواصل">وسائل التواصل الاجتماعي</option>
                <option value="إحالة مباشرة">إحالة مباشرة</option>
                <option value="إعلان مدفوع">إعلان مدفوع</option>
                <option value="معرض">معرض أو فعالية</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">السلوك الشرائي</label>
              <textarea
                value={formData.behavior}
                onChange={(e) => setFormData({ ...formData, behavior: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
                placeholder="مثال: عميل متكرر، يبحث عن الجودة، سريع في اتخاذ القرار"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <Search className="w-5 h-5" />
            تحليل البيانات
          </button>
        </form>
      </div>

      {analysis && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-blue-600" />
              الملف الشخصي للعميل
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-700 font-semibold">الشريحة</p>
                <p className="text-2xl font-bold text-blue-900 mt-1">{analysis.customerProfile.segment}</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-sm text-purple-700 font-semibold">القدرة الشرائية</p>
                <p className="text-2xl font-bold text-purple-900 mt-1">{analysis.customerProfile.buyingPower}</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-green-700 font-semibold">احتمالية الولاء</p>
                <p className="text-2xl font-bold text-green-900 mt-1">{analysis.customerProfile.loyaltyPotential}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Heart className="w-6 h-6 text-purple-600" />
              رؤى تحليلية
            </h3>
            <div className="space-y-3">
              {analysis.insights.map((insight: string, idx: number) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <p className="text-gray-700">{insight}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <DollarSign className="w-6 h-6 text-green-600" />
                التوصيات
              </h3>
              <ul className="space-y-2">
                {analysis.recommendations.map((rec: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">✓</span>
                    <span className="text-gray-700">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-orange-600" />
                الخطوات التالية
              </h3>
              <ul className="space-y-2">
                {analysis.nextSteps.map((step: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-orange-600 font-bold mt-1">{idx + 1}.</span>
                    <span className="text-gray-700">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerAnalysis;
