
import { SubscriptionPlan } from './types';

export const POINT_COSTS = {
  SHORT_SUMMARY: 50,
  LONG_SUMMARY: 150,
  QUESTION: 5,
  KEY_POINTS: 150,
  RESEARCH_5_PAGES: 200,
  RESEARCH_10_PAGES: 600,
  RESEARCH_20_PAGES: 800,
};

export const PLANS = [
  {
    id: SubscriptionPlan.STARTER,
    name: 'باقة الباحث المستجد',
    price: 19,
    yearlyPrice: 190,
    points: 3000,
    features: [
      'تلخيص 10 ملفات PDF شهرياً',
      'إنشاء بحوث حتى 5 صفحات',
      'دعم كامل للغة العربية والانجليزية',
      'حفظ المشاريع لمدة 30 يوم'
    ],
    color: 'bg-blue-600',
    tag: 'للطلاب'
  },
  {
    id: SubscriptionPlan.PRO,
    name: 'باقة الخريجين (الأكثر طلباً)',
    price: 39,
    yearlyPrice: 390,
    points: 8000,
    features: [
      'تحليل ملفات PDF غير محدود',
      'إنشاء بحوث حتى 15 صفحة',
      'توليد صور غلاف احترافية',
      'تصدير مباشر بصيغة Word و PDF',
      'تخزين سحابي دائم للمشاريع'
    ],
    color: 'bg-indigo-600',
    tag: 'الأكثر شيوعاً',
    popular: true
  },
  {
    id: SubscriptionPlan.PREMIUM,
    name: 'باقة الدراسات العليا',
    price: 69,
    yearlyPrice: 690,
    points: 20000,
    features: [
      'إنشاء بحوث ومشاريع تخرج (40+ صفحة)',
      'تنسيق تلقائي بمناهج APA و MLA',
      'أولوية الوصول لموديلات Gemini 3',
      'تحليل مراجع ضخمة (حتى 2000 صفحة)',
      'دعم فني مباشر عبر الواتساب'
    ],
    color: 'bg-amber-500',
    tag: 'للباحثين'
  },
];
