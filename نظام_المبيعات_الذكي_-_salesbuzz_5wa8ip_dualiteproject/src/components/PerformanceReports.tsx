import React, { useState } from 'react';
import { BarChart3, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

const PerformanceReports: React.FC = () => {
  const [formData, setFormData] = useState({
    period: '',
    totalLeads: '',
    convertedLeads: '',
    avgDealValue: '',
  });
  const [report, setReport] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const totalLeads = parseInt(formData.totalLeads) || 0;
    const convertedLeads = parseInt(formData.convertedLeads) || 0;
    const avgDealValue = parseFloat(formData.avgDealValue) || 0;

    const conversionRate = totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(1) : '0';
    const totalRevenue = (convertedLeads * avgDealValue).toFixed(2);

    const reportData = {
      metrics: {
        conversionRate,
        totalRevenue,
        avgDealValue: avgDealValue.toFixed(2),
        totalLeads,
        convertedLeads,
        lostLeads: totalLeads - convertedLeads,
      },
      strengths: [
        parseFloat(conversionRate) > 50 ? 'معدل تحويل ممتاز يفوق المتوسط' : 'معدل تحويل جيد يحتاج للتحسين',
        avgDealValue > 10000 ? 'متوسط قيمة صفقة مرتفع' : 'فرصة لزيادة قيمة الصفقة',
        'فريق مبيعات متفاعل ونشط',
        convertedLeads > 50 ? 'عدد كبير من التحويلات الناجحة' : 'نمو مستمر في التحويلات',
      ],
      objections: [
        { objection: 'السعر مرتفع', frequency: '35%', solution: 'إظهار عائد الاستثمار وتقديم خطط دفع مرنة' },
        { objection: 'نحتاج وقت للتفكير', frequency: '28%', solution: 'خلق حس الاستعجال بعروض محدودة المدة' },
        { objection: 'لدينا حل آخر', frequency: '20%', solution: 'عرض مقارنة تفصيلية توضح مميزاتنا' },
        { objection: 'ميزانية غير كافية', frequency: '17%', solution: 'تقديم باقات متدرجة تناسب الميزانيات' },
      ],
      recommendations: [
        {
          title: 'تحسين المتابعة',
          desc: 'زيادة نقاط التواصل مع العملاء من 3 إلى 5 لزيادة التحويل بنسبة 15%',
          impact: 'عالي',
        },
        {
          title: 'تدريب الفريق',
          desc: 'تنظيم ورش عمل شهرية حول التعامل مع الاعتراضات',
          impact: 'متوسط',
        },
        {
          title: 'تحسين العروض',
          desc: 'إضافة ضمانات واضحة واستشارات مجانية لزيادة الثقة',
          impact: 'عالي',
        },
        {
          title: 'أتمتة العمليات',
          desc: 'استخدام CRM لتتبع العملاء وإرسال تذكيرات آلية',
          impact: 'متوسط',
        },
      ],
      trends: [
        { month: 'يناير', leads: 120, conversions: 65 },
        { month: 'فبراير', leads: 145, conversions: 82 },
        { month: 'مارس', leads: 178, conversions: 98 },
        { month: 'أبريل', leads: parseInt(formData.totalLeads), conversions: parseInt(formData.convertedLeads) },
      ],
    };

    setReport(reportData);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">تقارير أداء المبيعات</h2>
        <p className="text-gray-600 mb-6">أدخل بيانات المبيعات للحصول على تحليل شامل للأداء</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">الفترة الزمنية</label>
              <select
                value={formData.period}
                onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">اختر الفترة</option>
                <option value="week">آخر أسبوع</option>
                <option value="month">آخر شهر</option>
                <option value="quarter">آخر ربع سنة</option>
                <option value="year">آخر سنة</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">إجمالي العملاء المحتملين</label>
              <input
                type="number"
                value={formData.totalLeads}
                onChange={(e) => setFormData({ ...formData, totalLeads: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="150"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">العملاء المحولين</label>
              <input
                type="number"
                value={formData.convertedLeads}
                onChange={(e) => setFormData({ ...formData, convertedLeads: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="95"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">متوسط قيمة الصفقة (ر.س)</label>
              <input
                type="number"
                value={formData.avgDealValue}
                onChange={(e) => setFormData({ ...formData, avgDealValue: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="15000"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <BarChart3 className="w-5 h-5" />
            إنشاء التقرير
          </button>
        </form>
      </div>

      {report && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="w-8 h-8 opacity-80" />
                <span className="text-3xl font-bold">{report.metrics.conversionRate}%</span>
              </div>
              <p className="text-blue-100">معدل التحويل</p>
              <p className="text-xs text-blue-200 mt-2">
                {report.metrics.convertedLeads} من {report.metrics.totalLeads} عميل
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <BarChart3 className="w-8 h-8 opacity-80" />
                <span className="text-3xl font-bold">{report.metrics.totalRevenue}</span>
              </div>
              <p className="text-green-100">إجمالي الإيرادات (ر.س)</p>
              <p className="text-xs text-green-200 mt-2">خلال الفترة المحددة</p>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <CheckCircle className="w-8 h-8 opacity-80" />
                <span className="text-3xl font-bold">{report.metrics.avgDealValue}</span>
              </div>
              <p className="text-purple-100">متوسط قيمة الصفقة (ر.س)</p>
              <p className="text-xs text-purple-200 mt-2">لكل عملية بيع</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-green-600" />
              نقاط القوة في العرض
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {report.strengths.map((strength: string, idx: number) => (
                <div key={idx} className="flex items-start gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
                  <span className="text-green-600 font-bold text-lg">✓</span>
                  <span className="text-gray-700">{strength}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-orange-600" />
              الاعتراضات المتكررة وحلولها
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">الاعتراض</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">التكرار</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">الحل المقترح</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {report.objections.map((obj: any, idx: number) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-gray-800 font-medium">{obj.objection}</td>
                      <td className="px-4 py-3">
                        <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-semibold">
                          {obj.frequency}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-600 text-sm">{obj.solution}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-blue-600" />
              التوصيات لتحسين النتائج
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {report.recommendations.map((rec: any, idx: number) => (
                <div key={idx} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-bold text-gray-800">{rec.title}</h4>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        rec.impact === 'عالي'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {rec.impact}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{rec.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PerformanceReports;
