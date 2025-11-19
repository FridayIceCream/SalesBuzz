import React, { useState } from 'react';
import { Target, CheckCircle2, AlertCircle } from 'lucide-react';

const LeadQualification: React.FC = () => {
  const [formData, setFormData] = useState({
    budget: '',
    urgency: '',
    authority: '',
    need: '',
    engagement: '',
  });
  const [qualification, setQualification] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const scores = {
      budget: parseInt(formData.budget) || 0,
      urgency: parseInt(formData.urgency) || 0,
      authority: parseInt(formData.authority) || 0,
      need: parseInt(formData.need) || 0,
      engagement: parseInt(formData.engagement) || 0,
    };

    const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
    const percentage = (totalScore / 50) * 100;

    let quality = 'منخفض';
    let color = 'red';
    let recommendation = 'يحتاج إلى مزيد من التأهيل والمتابعة قبل عرض المنتج';

    if (percentage >= 80) {
      quality = 'ممتاز';
      color = 'green';
      recommendation = 'عميل محتمل قوي - تواصل فوراً مع عرض مباشر';
    } else if (percentage >= 60) {
      quality = 'جيد';
      color = 'blue';
      recommendation = 'عميل واعد - حدد موعد عرض تقديمي خلال 48 ساعة';
    } else if (percentage >= 40) {
      quality = 'متوسط';
      color = 'orange';
      recommendation = 'يحتاج لمزيد من التأهيل - أرسل محتوى تعليمي وتابع أسبوعياً';
    }

    setQualification({
      scores,
      totalScore,
      percentage: percentage.toFixed(1),
      quality,
      color,
      recommendation,
      criteria: [
        { name: 'الميزانية', score: scores.budget, max: 10, status: scores.budget >= 7 ? 'مناسب' : 'يحتاج تقييم' },
        { name: 'الاستعجال', score: scores.urgency, max: 10, status: scores.urgency >= 7 ? 'عالي' : 'منخفض' },
        { name: 'صلاحية القرار', score: scores.authority, max: 10, status: scores.authority >= 7 ? 'متوفرة' : 'محدودة' },
        { name: 'الحاجة', score: scores.need, max: 10, status: scores.need >= 7 ? 'واضحة' : 'غير واضحة' },
        { name: 'التفاعل', score: scores.engagement, max: 10, status: scores.engagement >= 7 ? 'ممتاز' : 'ضعيف' },
      ],
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">تأهيل العملاء المحتملين</h2>
        <p className="text-gray-600 mb-6">قيّم العميل المحتمل باستخدام معايير BANT لتحديد احتمالية الشراء</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                الميزانية (Budget) - هل لديه ميزانية كافية؟
              </label>
              <select
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">اختر التقييم</option>
                <option value="10">ممتاز - ميزانية كافية ومؤكدة</option>
                <option value="8">جيد جداً - ميزانية متاحة</option>
                <option value="6">جيد - ميزانية محتملة</option>
                <option value="4">متوسط - ميزانية محدودة</option>
                <option value="2">ضعيف - لا توجد ميزانية واضحة</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                الاستعجال (Urgency) - متى يحتاج الحل؟
              </label>
              <select
                value={formData.urgency}
                onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">اختر التقييم</option>
                <option value="10">فوري - يحتاج الحل الآن</option>
                <option value="8">عاجل - خلال أسبوع</option>
                <option value="6">قريب - خلال شهر</option>
                <option value="4">متوسط - خلال 3 أشهر</option>
                <option value="2">غير محدد - لا يوجد جدول زمني</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                صلاحية القرار (Authority) - هل هو صاحب القرار؟
              </label>
              <select
                value={formData.authority}
                onChange={(e) => setFormData({ ...formData, authority: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">اختر التقييم</option>
                <option value="10">نعم - صاحب القرار الوحيد</option>
                <option value="8">مؤثر رئيسي في القرار</option>
                <option value="6">أحد أصحاب القرار</option>
                <option value="4">مؤثر جزئي</option>
                <option value="2">لا - يحتاج موافقة آخرين</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                الحاجة (Need) - مدى وضوح الحاجة للمنتج/الخدمة
              </label>
              <select
                value={formData.need}
                onChange={(e) => setFormData({ ...formData, need: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">اختر التقييم</option>
                <option value="10">حاجة ملحة وواضحة جداً</option>
                <option value="8">حاجة واضحة</option>
                <option value="6">حاجة متوسطة</option>
                <option value="4">حاجة غير واضحة</option>
                <option value="2">لا توجد حاجة واضحة</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                التفاعل (Engagement) - مستوى التفاعل والاهتمام
              </label>
              <select
                value={formData.engagement}
                onChange={(e) => setFormData({ ...formData, engagement: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">اختر التقييم</option>
                <option value="10">متفاعل جداً ويرد بسرعة</option>
                <option value="8">متفاعل بشكل جيد</option>
                <option value="6">تفاعل متوسط</option>
                <option value="4">تفاعل ضعيف</option>
                <option value="2">لا يوجد تفاعل واضح</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <Target className="w-5 h-5" />
            تقييم العميل
          </button>
        </form>
      </div>

      {qualification && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="text-center mb-6">
              <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full bg-${qualification.color}-100 mb-4`}>
                <span className={`text-4xl font-bold text-${qualification.color}-600`}>
                  {qualification.percentage}%
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">احتمالية الشراء: {qualification.quality}</h3>
              <p className="text-gray-600">النقاط الإجمالية: {qualification.totalScore} / 50</p>
            </div>

            <div className={`p-4 bg-${qualification.color}-50 border-r-4 border-${qualification.color}-600 rounded-lg mb-6`}>
              <p className={`text-${qualification.color}-900 font-semibold flex items-start gap-2`}>
                {qualification.percentage >= 60 ? (
                  <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                )}
                <span>{qualification.recommendation}</span>
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-gray-800">تفصيل المعايير:</h4>
              {qualification.criteria.map((criterion: any, idx: number) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gray-800">{criterion.name}</span>
                      <span className="text-sm text-gray-600">
                        {criterion.score} / {criterion.max}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          criterion.score >= 7
                            ? 'bg-green-600'
                            : criterion.score >= 5
                            ? 'bg-blue-600'
                            : criterion.score >= 3
                            ? 'bg-orange-600'
                            : 'bg-red-600'
                        }`}
                        style={{ width: `${(criterion.score / criterion.max) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="mr-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        criterion.score >= 7
                          ? 'bg-green-100 text-green-800'
                          : criterion.score >= 5
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-orange-100 text-orange-800'
                      }`}
                    >
                      {criterion.status}
                    </span>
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

export default LeadQualification;
