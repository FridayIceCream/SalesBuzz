import React, { useState } from 'react';
import { TrendingUp, Target, Zap } from 'lucide-react';

const MarketingStrategies: React.FC = () => {
  const [formData, setFormData] = useState({
    businessType: '',
    budget: '',
    targetAudience: '',
    goal: '',
  });
  const [strategies, setStrategies] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const budget = parseFloat(formData.budget) || 0;

    const strategiesData = {
      digital: [
        {
          channel: 'إعلانات جوجل (Google Ads)',
          budget: (budget * 0.3).toFixed(2),
          expectedROI: '350%',
          timeline: '2-3 أشهر',
          priority: 'عالي',
        },
        {
          channel: 'إعلانات فيسبوك وإنستقرام',
          budget: (budget * 0.25).toFixed(2),
          expectedROI: '280%',
          timeline: '1-2 شهر',
          priority: 'عالي',
        },
        {
          channel: 'التسويق بالمحتوى (Content Marketing)',
          budget: (budget * 0.2).toFixed(2),
          expectedROI: '420%',
          timeline: '3-6 أشهر',
          priority: 'متوسط',
        },
        {
          channel: 'التسويق عبر البريد الإلكتروني',
          budget: (budget * 0.15).toFixed(2),
          expectedROI: '380%',
          timeline: '1 شهر',
          priority: 'متوسط',
        },
        {
          channel: 'تحسين محركات البحث (SEO)',
          budget: (budget * 0.1).toFixed(2),
          expectedROI: '550%',
          timeline: '6-12 شهر',
          priority: 'عالي',
        },
      ],
      traditional: [
        { method: 'المعارض والفعاليات', effectiveness: 'عالية', cost: 'مرتفع' },
        { method: 'الإعلانات المطبوعة', effectiveness: 'متوسطة', cost: 'متوسط' },
        { method: 'الشراكات الاستراتيجية', effectiveness: 'عالية جداً', cost: 'منخفض' },
      ],
      innovative: [
        {
          strategy: 'التسويق بالمؤثرين (Influencer Marketing)',
          desc: 'التعاون مع مؤثرين في المجال للوصول لجمهور أوسع',
          potential: 'عالي جداً',
        },
        {
          strategy: 'التسويق بالإحالة (Referral Marketing)',
          desc: 'برنامج مكافآت لتشجيع العملاء على إحالة عملاء جدد',
          potential: 'عالي',
        },
        {
          strategy: 'Webinars وورش العمل الرقمية',
          desc: 'بناء سلطة في المجال وجذب عملاء مهتمين',
          potential: 'عالي',
        },
        {
          strategy: 'التسويق التفاعلي (Interactive Marketing)',
          desc: 'استخدام الاختبارات والأدوات التفاعلية لجذب العملاء',
          potential: 'متوسط-عالي',
        },
      ],
      actionPlan: [
        { week: '1-2', action: 'إعداد الحملات الرقمية وإنشاء المحتوى', owner: 'فريق التسويق' },
        { week: '3-4', action: 'إطلاق إعلانات جوجل ووسائل التواصل', owner: 'مدير الحملات' },
        { week: '5-8', action: 'تحسين الحملات بناءً على النتائج', owner: 'محلل البيانات' },
        { week: '9-12', action: 'توسيع القنوات الناجحة وتجربة قنوات جديدة', owner: 'مدير التسويق' },
      ],
    };

    setStrategies(strategiesData);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">استراتيجيات التسويق المخصصة</h2>
        <p className="text-gray-600 mb-6">احصل على خطة تسويقية متكاملة بناءً على نشاطك وأهدافك</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">نوع النشاط التجاري</label>
              <select
                value={formData.businessType}
                onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">اختر النوع</option>
                <option value="saas">برمجيات كخدمة (SaaS)</option>
                <option value="ecommerce">تجارة إلكترونية</option>
                <option value="services">خدمات احترافية</option>
                <option value="education">تعليم وتدريب</option>
                <option value="healthcare">صحة ورعاية</option>
                <option value="retail">بيع بالتجزئة</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">ميزانية التسويق الشهرية (ر.س)</label>
              <input
                type="number"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="20000"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">الجمهور المستهدف</label>
              <input
                type="text"
                value={formData.targetAudience}
                onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="رواد أعمال، مسوقون، مدراء"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">الهدف الرئيسي</label>
              <select
                value={formData.goal}
                onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">اختر الهدف</option>
                <option value="awareness">زيادة الوعي بالعلامة التجارية</option>
                <option value="leads">جذب عملاء محتملين</option>
                <option value="sales">زيادة المبيعات المباشرة</option>
                <option value="retention">الاحتفاظ بالعملاء الحاليين</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <TrendingUp className="w-5 h-5" />
            إنشاء الاستراتيجية
          </button>
        </form>
      </div>

      {strategies && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Target className="w-6 h-6 text-blue-600" />
              القنوات التسويقية الرقمية
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">القناة</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">الميزانية المخصصة</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">عائد الاستثمار المتوقع</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">الإطار الزمني</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">الأولوية</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {strategies.digital.map((channel: any, idx: number) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-medium text-gray-800">{channel.channel}</td>
                      <td className="px-4 py-3 text-green-600 font-semibold">{channel.budget} ر.س</td>
                      <td className="px-4 py-3 text-blue-600 font-semibold">{channel.expectedROI}</td>
                      <td className="px-4 py-3 text-gray-600">{channel.timeline}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            channel.priority === 'عالي'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {channel.priority}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-4">القنوات التقليدية</h3>
              <div className="space-y-3">
                {strategies.traditional.map((method: any, idx: number) => (
                  <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-gray-800">{method.method}</h4>
                      <span className="text-xs text-gray-600">التكلفة: {method.cost}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">الفعالية:</span>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          method.effectiveness === 'عالية جداً'
                            ? 'bg-green-100 text-green-800'
                            : method.effectiveness === 'عالية'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {method.effectiveness}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Zap className="w-6 h-6 text-yellow-600" />
                استراتيجيات مبتكرة
              </h3>
              <div className="space-y-3">
                {strategies.innovative.map((item: any, idx: number) => (
                  <div key={idx} className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-gray-800">{item.strategy}</h4>
                      <span className="px-2 py-1 bg-yellow-600 text-white text-xs rounded-full">
                        {item.potential}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4">خطة العمل (12 أسبوع)</h3>
            <div className="space-y-3">
              {strategies.actionPlan.map((item: any, idx: number) => (
                <div key={idx} className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-blue-600 text-white rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-xs">أسبوع</div>
                        <div className="text-lg font-bold">{item.week}</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800 mb-1">{item.action}</h4>
                    <p className="text-sm text-gray-600">المسؤول: {item.owner}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 border border-green-200">
            <h3 className="text-xl font-bold text-gray-800 mb-3">💡 نصيحة ذهبية</h3>
            <p className="text-gray-700 leading-relaxed">
              ركز على 2-3 قنوات في البداية وأتقنها قبل التوسع. قم بقياس النتائج أسبوعياً وعدّل الاستراتيجية بناءً على البيانات.
              تذكر أن التسويق الفعال يحتاج إلى اختبار مستمر وتحسين دائم.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketingStrategies;
