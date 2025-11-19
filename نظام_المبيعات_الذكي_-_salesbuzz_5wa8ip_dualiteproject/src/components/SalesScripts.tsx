import React, { useState } from 'react';
import { MessageSquare, Copy, Check } from 'lucide-react';

const SalesScripts: React.FC = () => {
  const [formData, setFormData] = useState({
    product: '',
    customerType: '',
    scriptStyle: '',
  });
  const [scripts, setScripts] = useState<any>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const scriptTemplates = {
      soft: `مرحباً [اسم العميل] 🌟

أتمنى أن تكون بخير! أردت التواصل معك لأنني لاحظت اهتمامك بـ ${formData.product}.

لدينا حل رائع قد يناسب احتياجاتك تماماً. هل لديك بضع دقائق نتحدث فيها عن كيف يمكننا مساعدتك؟

أعدك أن الأمر سيكون مفيداً لك 😊`,

      direct: `مرحباً [اسم العميل]،

أنا [اسمك] من [الشركة]. لدينا ${formData.product} الذي يحل مشكلة [المشكلة الرئيسية].

النتائج:
✓ [فائدة 1]
✓ [فائدة 2]
✓ [فائدة 3]

هل أنت مستعد لتحسين [الهدف]؟ يمكننا البدء خلال 24 ساعة.`,

      professional: `السيد/السيدة [اسم العميل] المحترم/ة،

تحية طيبة وبعد،

يسعدني التواصل معكم نيابة عن [اسم الشركة]. بعد دراسة احتياجاتكم، وجدنا أن ${formData.product} يقدم حلولاً مثالية لتحقيق أهدافكم.

نقدم لكم:
• [ميزة احترافية 1]
• [ميزة احترافية 2]
• [ميزة احترافية 3]

نود ترتيب اجتماع لمناقشة التفاصيل. ما هو الوقت المناسب لكم؟

مع خالص التقدير،
[اسمك ومنصبك]`,

      short: `مرحباً 👋

${formData.product} - الحل الأمثل لـ [المشكلة]

🎯 نتائج سريعة
💰 أسعار تنافسية
✅ ضمان الجودة

هل نتحدث؟`,

      long: `عزيزي/عزيزتي [اسم العميل]،

أتمنى أن يجدك هذا الرسالة في أتم الصحة والعافية.

📌 من نحن:
نحن في [اسم الشركة] نتخصص في تقديم ${formData.product} الذي ساعد أكثر من [عدد] عميل على تحقيق أهدافهم.

🎯 لماذا نحن مختلفون:
١. [ميزة تنافسية 1 بالتفصيل]
٢. [ميزة تنافسية 2 بالتفصيل]
٣. [ميزة تنافسية 3 بالتفصيل]

💡 كيف نساعدك:
بناءً على تحليل احتياجاتك، نستطيع:
• تحسين [نقطة 1] بنسبة [نسبة]%
• تقليل [نقطة 2] بمعدل [معدل]
• زيادة [نقطة 3] خلال [مدة]

📊 دراسات حالة:
عميلنا [اسم العميل السابق] حقق نتائج مذهلة خلال [مدة]:
- [إنجاز 1]
- [إنجاز 2]
- [إنجاز 3]

🤝 الخطوات التالية:
١. مكالمة تعريفية (15 دقيقة)
٢. تحليل مخصص لاحتياجاتك
٣. عرض تقديمي شامل
٤. البدء في التنفيذ

📅 هل أنت متاح يوم [تاريخ مقترح] الساعة [وقت مقترح]؟

في انتظار ردكم الكريم،
[اسمك الكامل]
[منصبك]
[معلومات التواصل]`,
    };

    const selectedScript = scriptTemplates[formData.scriptStyle as keyof typeof scriptTemplates] || scriptTemplates.soft;

    setScripts({
      main: selectedScript,
      variations: [
        selectedScript.replace('مرحباً', 'أهلاً وسهلاً'),
        selectedScript.replace('يسعدني', 'يشرفني'),
      ],
      tips: [
        'استخدم اسم العميل لإضفاء طابع شخصي',
        'ركز على الفوائد وليس المميزات فقط',
        'أضف call-to-action واضح في النهاية',
        'استخدم الأرقام والإحصائيات لزيادة المصداقية',
        'اختبر أكثر من نسخة لمعرفة الأفضل',
      ],
    });
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const scriptStyles = [
    { value: 'soft', label: 'ناعم ومريح', desc: 'أسلوب ودود وغير ضاغط' },
    { value: 'direct', label: 'مباشر', desc: 'واضح ومحدد للنقطة' },
    { value: 'professional', label: 'احترافي', desc: 'رسمي ومهني للشركات' },
    { value: 'short', label: 'مختصر', desc: 'سريع ومركز' },
    { value: 'long', label: 'مفصل', desc: 'شامل وتفصيلي' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">مولد سيناريوهات المبيعات</h2>
        <p className="text-gray-600 mb-6">أنشئ نصوص محادثات مبيعات احترافية بأساليب مختلفة</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">المنتج/الخدمة</label>
            <input
              type="text"
              value={formData.product}
              onChange={(e) => setFormData({ ...formData, product: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="مثال: برنامج محاسبة سحابي"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">نوع العميل</label>
            <select
              value={formData.customerType}
              onChange={(e) => setFormData({ ...formData, customerType: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">اختر نوع العميل</option>
              <option value="b2b">أعمال (B2B)</option>
              <option value="b2c">أفراد (B2C)</option>
              <option value="enterprise">شركات كبرى</option>
              <option value="startup">شركات ناشئة</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">أسلوب السيناريو</label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {scriptStyles.map((style) => (
                <label
                  key={style.value}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    formData.scriptStyle === style.value
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="scriptStyle"
                    value={style.value}
                    checked={formData.scriptStyle === style.value}
                    onChange={(e) => setFormData({ ...formData, scriptStyle: e.target.value })}
                    className="sr-only"
                  />
                  <div className="font-semibold text-gray-800 mb-1">{style.label}</div>
                  <div className="text-sm text-gray-600">{style.desc}</div>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-5 h-5" />
            إنشاء السيناريو
          </button>
        </form>
      </div>

      {scripts && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">السيناريو الأساسي</h3>
              <button
                onClick={() => copyToClipboard(scripts.main, 0)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors"
              >
                {copiedIndex === 0 ? (
                  <>
                    <Check className="w-4 h-4" />
                    تم النسخ
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    نسخ
                  </>
                )}
              </button>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg whitespace-pre-line text-gray-700 leading-relaxed">
              {scripts.main}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4">نصائح للاستخدام الأمثل</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {scripts.tips.map((tip: string, idx: number) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                  <span className="text-blue-600 font-bold mt-0.5">{idx + 1}</span>
                  <span className="text-gray-700 text-sm">{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SalesScripts;
