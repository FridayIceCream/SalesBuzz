import React, { useState } from 'react';
import { FileText, DollarSign, TrendingUp } from 'lucide-react';

const SalesPlan: React.FC = () => {
  const [formData, setFormData] = useState({
    productName: '',
    targetMarket: '',
    competitorPrice: '',
    monthlyGoal: '',
  });
  const [plan, setPlan] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const competitorPrice = parseFloat(formData.competitorPrice) || 0;
    const monthlyGoal = parseInt(formData.monthlyGoal) || 0;

    const planData = {
      pricing: {
        basic: (competitorPrice * 0.8).toFixed(2),
        standard: competitorPrice.toFixed(2),
        premium: (competitorPrice * 1.3).toFixed(2),
      },
      offers: [
        { name: 'عرض الإطلاق', desc: 'خصم 30% للـ 50 عميل الأوائل', duration: 'محدود' },
        { name: 'الباقة السنوية', desc: 'وفر شهرين مجاناً عند الاشتراك السنوي', duration: 'دائم' },
        { name: 'برنامج الإحالة', desc: 'خصم 20% لكل عميل جديد تحيله', duration: 'دائم' },
        { name: 'عرض الموسم', desc: 'هدايا قيمة + استشارة مجانية', duration: '30 يوم' },
      ],
      upsell: [
        { strategy: 'تدريب متقدم', price: (competitorPrice * 0.3).toFixed(2), roi: '250%' },
        { strategy: 'دعم VIP', price: (competitorPrice * 0.4).toFixed(2), roi: '180%' },
        { strategy: 'تخصيص كامل', price: (competitorPrice * 0.6).toFixed(2), roi: '320%' },
      ],
      crossSell: [
        { product: 'منتج مكمل 1', synergy: 'عالية', expectedConversion: '40%' },
        { product: 'خدمة إضافية', synergy: 'متوسطة', expectedConversion: '25%' },
        { product: 'حزمة متكاملة', synergy: 'عالية جداً', expectedConversion: '55%' },
      ],
      timeline: [
        { phase: 'التحضير والإطلاق', duration: 'الشهر 1', goal: Math.floor(monthlyGoal * 0.3) },
        { phase: 'النمو السريع', duration: 'الشهر 2-3', goal: Math.floor(monthlyGoal * 0.7) },
        { phase: 'الاستقرار والتوسع', duration: 'الشهر 4-6', goal: monthlyGoal },
        { phase: 'التحسين والتطوير', duration: 'الشهر 7-12', goal: Math.floor(monthlyGoal * 1.5) },
      ],
    };

    setPlan(planData);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">خطة المبيعات الشاملة</h2>
        <p className="text-gray-600 mb-6">أنشئ استراتيجية مبيعات متكاملة مع التسعير والعروض</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">اسم المنتج/الخدمة</label>
              <input
                type="text"
                value={formData.productName}
                onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="برنامج CRM سحابي"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">السوق المستهدف</label>
              <select
                value={formData.targetMarket}
                onChange={(e) => setFormData({ ...formData, targetMarket: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">اختر السوق</option>
                <option value="b2b">شركات (B2B)</option>
                <option value="b2c">أفراد (B2C)</option>
                <option value="enterprise">شركات كبرى</option>
                <option value="sme">شركات صغيرة ومتوسطة</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">سعر المنافسين (ر.س)</label>
              <input
                type="number"
                value={formData.competitorPrice}
                onChange={(e) => setFormData({ ...formData, competitorPrice: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="5000"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">هدف المبيعات الشهري</label>
              <input
                type="number"
                value={formData.monthlyGoal}
                onChange={(e) => setFormData({ ...formData, monthlyGoal: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="100"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <FileText className="w-5 h-5" />
            إنشاء الخطة
          </button>
        </form>
      </div>

      {plan && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <DollarSign className="w-6 h-6 text-green-600" />
              استراتيجية التسعير
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-6 border-2 border-gray-200 rounded-lg hover:border-blue-600 hover:shadow-lg transition-all">
                <div className="text-center mb-4">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold">
                    أساسي
                  </span>
                </div>
                <div className="text-center mb-4">
                  <span className="text-4xl font-bold text-gray-800">{plan.pricing.basic}</span>
                  <span className="text-gray-600 mr-1">ر.س</span>
                </div>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-green-600">✓</span> المميزات الأساسية
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-600">✓</span> دعم بريد إلكتروني
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-600">✓</span> تحديثات مجانية
                  </li>
                </ul>
              </div>

              <div className="p-6 border-2 border-blue-600 rounded-lg shadow-lg relative">
                <div className="absolute -top-3 right-1/2 transform translate-x-1/2">
                  <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-semibold">
                    الأكثر شعبية
                  </span>
                </div>
                <div className="text-center mb-4 mt-2">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                    قياسي
                  </span>
                </div>
                <div className="text-center mb-4">
                  <span className="text-4xl font-bold text-blue-600">{plan.pricing.standard}</span>
                  <span className="text-gray-600 mr-1">ر.س</span>
                </div>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-green-600">✓</span> كل مميزات الأساسي
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-600">✓</span> مميزات متقدمة
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-600">✓</span> دعم أولوية
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-600">✓</span> تقارير مخصصة
                  </li>
                </ul>
              </div>

              <div className="p-6 border-2 border-gray-200 rounded-lg hover:border-purple-600 hover:shadow-lg transition-all">
                <div className="text-center mb-4">
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
                    متميز
                  </span>
                </div>
                <div className="text-center mb-4">
                  <span className="text-4xl font-bold text-purple-600">{plan.pricing.premium}</span>
                  <span className="text-gray-600 mr-1">ر.س</span>
                </div>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-green-600">✓</span> كل مميزات القياسي
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-600">✓</span> دعم VIP 24/7
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-600">✓</span> تخصيص كامل
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-600">✓</span> مدير حساب مخصص
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-600">✓</span> تدريب شامل
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-4">العروض الترويجية المقترحة</h3>
              <div className="space-y-3">
                {plan.offers.map((offer: any, idx: number) => (
                  <div key={idx} className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-bold text-gray-800">{offer.name}</h4>
                      <span className="px-2 py-1 bg-blue-600 text-white text-xs rounded-full">
                        {offer.duration}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{offer.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-4">فرص Upsell</h3>
              <div className="space-y-3">
                {plan.upsell.map((item: any, idx: number) => (
                  <div key={idx} className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-gray-800">{item.strategy}</h4>
                      <span className="px-3 py-1 bg-green-600 text-white text-sm rounded-full">
                        ROI {item.roi}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">سعر إضافي: {item.price} ر.س شهرياً</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-purple-600" />
              فرص Cross-Sell
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">المنتج/الخدمة</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">التكامل</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">معدل التحويل المتوقع</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {plan.crossSell.map((item: any, idx: number) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-medium text-gray-800">{item.product}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            item.synergy === 'عالية جداً'
                              ? 'bg-green-100 text-green-800'
                              : item.synergy === 'عالية'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {item.synergy}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-700 font-semibold">{item.expectedConversion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4">الجدول الزمني للتنفيذ</h3>
            <div className="space-y-3">
              {plan.timeline.map((phase: any, idx: number) => (
                <div key={idx} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800">{phase.phase}</h4>
                    <p className="text-sm text-gray-600">{phase.duration}</p>
                  </div>
                  <div className="text-left">
                    <p className="text-2xl font-bold text-blue-600">{phase.goal}</p>
                    <p className="text-xs text-gray-500">عملية بيع</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SalesPlan;
