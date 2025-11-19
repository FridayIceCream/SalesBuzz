import React, { useState } from 'react';
import { Mail, MessageCircle, Copy, Check } from 'lucide-react';

const MessageComposer: React.FC = () => {
  const [formData, setFormData] = useState({
    messageType: 'whatsapp',
    funnelStage: '',
    customerName: '',
    productName: '',
  });
  const [message, setMessage] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const whatsappMessages = {
      awareness: `مرحباً ${formData.customerName}! 👋

لاحظنا اهتمامك بـ ${formData.productName}. هل تعلم أنه يمكنك الحصول على [فائدة رئيسية] بسهولة؟

📱 يمكنني مساعدتك في:
• فهم كيف يعمل المنتج
• معرفة الأسعار والباقات
• الإجابة على أي أسئلة

متى يناسبك الحديث؟ 😊`,

      consideration: `مرحباً ${formData.customerName}! 🌟

شكراً لاهتمامك بـ ${formData.productName}

🎯 لماذا عملاؤنا يحبوننا:
✅ [ميزة 1]
✅ [ميزة 2]
✅ [ميزة 3]

📊 عرض خاص لك:
[تفاصيل العرض]

هل أرسل لك مزيداً من التفاصيل؟`,

      decision: `${formData.customerName}، جاهز للبدء؟ 🚀

${formData.productName} في انتظارك!

🎁 عرض محدود:
• خصم [نسبة]% للأسبوع القادم فقط
• [ميزة إضافية مجانية]
• دعم فني مجاني لمدة [مدة]

⏰ العرض ينتهي خلال 48 ساعة

هل أساعدك في إتمام الطلب الآن؟`,

      retention: `مرحباً ${formData.customerName}! 💙

شكراً لثقتك في ${formData.productName}

🎉 عرض حصري للعملاء المميزين:
[تفاصيل عرض الـ Upsell]

+ هدية مفاجأة عند الطلب اليوم! 🎁

هل أنت مهتم؟`,
    };

    const emailMessages = {
      awareness: {
        subject: `اكتشف كيف يمكن لـ ${formData.productName} أن يغير [المجال]`,
        body: `عزيزي/عزيزتي ${formData.customerName}،

نشكرك على اهتمامك بـ ${formData.productName}.

ما يجعلنا مختلفين:
━━━━━━━━━━━━━━━━━
✓ [ميزة تنافسية 1]
✓ [ميزة تنافسية 2]
✓ [ميزة تنافسية 3]

📚 موارد مفيدة لك:
• [مقال/فيديو تعليمي]
• [دراسة حالة]
• [دليل مجاني]

هل لديك أسئلة؟ نحن هنا للمساعدة!

مع التحية،
[اسمك]
[معلومات التواصل]`,
      },

      consideration: {
        subject: `${formData.customerName}، إليك ما يجعل ${formData.productName} الخيار الأمثل`,
        body: `مرحباً ${formData.customerName}،

بعد بحث معمق، نعتقد أن ${formData.productName} هو الحل المثالي لك.

📊 مقارنة سريعة:
━━━━━━━━━━━━━━━━━
${formData.productName} vs المنافسون

[جدول مقارنة]

💰 عائد الاستثمار:
• توفير [مبلغ/نسبة] شهرياً
• زيادة الإنتاجية بـ [نسبة]%
• استرجاع التكلفة خلال [مدة]

🎁 عرض خاص ينتهي قريباً!

احجز عرضك التوضيحي المجاني:
[رابط الحجز]

نتطلع للحديث معك!`,
      },

      decision: {
        subject: `${formData.customerName}، جاهز للبدء مع ${formData.productName}؟`,
        body: `عزيزي ${formData.customerName}،

لاحظنا اهتمامك الكبير، وقررنا تقديم عرض خاص لك!

🎯 باقتك المخصصة:
━━━━━━━━━━━━━━━━━
✅ ${formData.productName} - [الباقة]
✅ [ميزة إضافية 1]
✅ [ميزة إضافية 2]

💎 سعر خاص: [السعر الأصلي] [السعر بعد الخصم] (وفر [مبلغ]!)

⏰ العرض صالح حتى: [التاريخ]

[زر CTA: ابدأ الآن]

ضمان استرجاع المال خلال [مدة] أيام!

للبدء فوراً، رد على هذا البريد أو اتصل بنا.

بانتظارك،
[اسمك ومنصبك]`,
      },

      retention: {
        subject: `${formData.customerName}، عرض حصري لك! 🎁`,
        body: `عزيزنا ${formData.customerName}،

شكراً لكونك عميلاً مميزاً!

🌟 عرض Upsell خاص:
━━━━━━━━━━━━━━━━━
احصل على [المنتج/الخدمة الإضافية] بخصم [نسبة]%!

📈 فوائد الترقية:
• [فائدة 1]
• [فائدة 2]
• [فائدة 3]

💝 + هدية مجانية: [تفاصيل الهدية]

[زر CTA: ترقية حسابي الآن]

هذا العرض حصري لك فقط!

دمت بود،
[اسمك]`,
      },
    };

    let generatedMessage: any;

    if (formData.messageType === 'whatsapp') {
      generatedMessage = {
        type: 'واتساب',
        content: whatsappMessages[formData.funnelStage as keyof typeof whatsappMessages],
        tips: [
          'أضف emoji مناسبة لجذب الانتباه',
          'اجعل الرسالة قصيرة ومباشرة',
          'استخدم أسلوب ودي وغير رسمي',
          'أضف call-to-action واضح',
        ],
      };
    } else {
      const emailData = emailMessages[formData.funnelStage as keyof typeof emailMessages];
      generatedMessage = {
        type: 'بريد إلكتروني',
        subject: emailData.subject,
        content: emailData.body,
        tips: [
          'اختبر موضوع البريد (A/B Testing)',
          'استخدم تصميم احترافي مع HTML',
          'أضف توقيع بريد احترافي',
          'تتبع معدل الفتح والنقر',
        ],
      };
    }

    setMessage(generatedMessage);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const funnelStages = [
    { value: 'awareness', label: 'التوعية (Awareness)', desc: 'العميل يتعرف على المنتج' },
    { value: 'consideration', label: 'التفكير (Consideration)', desc: 'العميل يقارن الخيارات' },
    { value: 'decision', label: 'القرار (Decision)', desc: 'العميل جاهز للشراء' },
    { value: 'retention', label: 'الاحتفاظ (Retention)', desc: 'عميل حالي - Upsell/Cross-sell' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">مولد الرسائل التسويقية</h2>
        <p className="text-gray-600 mb-6">أنشئ رسائل واتساب وبريد إلكتروني احترافية حسب مرحلة العميل</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">نوع الرسالة</label>
              <div className="grid grid-cols-2 gap-3">
                <label
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    formData.messageType === 'whatsapp'
                      ? 'border-green-600 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="messageType"
                    value="whatsapp"
                    checked={formData.messageType === 'whatsapp'}
                    onChange={(e) => setFormData({ ...formData, messageType: e.target.value })}
                    className="sr-only"
                  />
                  <div className="flex items-center justify-center gap-2">
                    <MessageCircle className="w-5 h-5 text-green-600" />
                    <span className="font-semibold">واتساب</span>
                  </div>
                </label>

                <label
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    formData.messageType === 'email'
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="messageType"
                    value="email"
                    checked={formData.messageType === 'email'}
                    onChange={(e) => setFormData({ ...formData, messageType: e.target.value })}
                    className="sr-only"
                  />
                  <div className="flex items-center justify-center gap-2">
                    <Mail className="w-5 h-5 text-blue-600" />
                    <span className="font-semibold">بريد</span>
                  </div>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">اسم المنتج/الخدمة</label>
              <input
                type="text"
                value={formData.productName}
                onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="برنامج إدارة المشاريع"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">اسم العميل</label>
              <input
                type="text"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="أحمد"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">مرحلة العميل في قمع المبيعات</label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {funnelStages.map((stage) => (
                <label
                  key={stage.value}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    formData.funnelStage === stage.value
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="funnelStage"
                    value={stage.value}
                    checked={formData.funnelStage === stage.value}
                    onChange={(e) => setFormData({ ...formData, funnelStage: e.target.value })}
                    className="sr-only"
                  />
                  <div className="font-semibold text-gray-800 mb-1 text-sm">{stage.label}</div>
                  <div className="text-xs text-gray-600">{stage.desc}</div>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            {formData.messageType === 'whatsapp' ? (
              <MessageCircle className="w-5 h-5" />
            ) : (
              <Mail className="w-5 h-5" />
            )}
            إنشاء الرسالة
          </button>
        </form>
      </div>

      {message && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">رسالة {message.type}</h3>
              <button
                onClick={() => copyToClipboard(message.subject ? `${message.subject}\n\n${message.content}` : message.content)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors"
              >
                {copied ? (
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

            {message.subject && (
              <div className="mb-4">
                <p className="text-sm font-semibold text-gray-600 mb-2">الموضوع:</p>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="font-semibold text-gray-800">{message.subject}</p>
                </div>
              </div>
            )}

            <div className="p-4 bg-gray-50 rounded-lg whitespace-pre-line text-gray-700 leading-relaxed">
              {message.content}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4">نصائح لتحسين النتائج</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {message.tips.map((tip: string, idx: number) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                  <span className="text-purple-600 font-bold mt-0.5">{idx + 1}</span>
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

export default MessageComposer;
