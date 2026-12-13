export interface PricingPackage {
  id: string;
  name: string;
  name_ar?: string;
  badge: string;
  badge_ar?: string;
  headline: string;
  headline_ar?: string;
  price: string;
  frequency: string;
  frequency_ar?: string;
  duration: string;
  duration_ar?: string;
  deliverables: string[];
  deliverables_ar?: string[];
  idealFor?: string;
  idealFor_ar?: string;
  targetAudience?: string;
  targetAudience_ar?: string;
  detailedDescription?: string;
  detailedDescription_ar?: string;
  businessRoi?: string;
  businessRoi_ar?: string;
  roiMetric?: string;
  roiMetric_ar?: string;
  isPopular?: boolean;
}

export function localizePackage(pkg: PricingPackage, lang: 'en' | 'ar' | boolean): PricingPackage {
  const isAr = lang === 'ar' || lang === true;
  return {
    ...pkg,
    name: isAr && pkg.name_ar ? pkg.name_ar : pkg.name,
    badge: isAr && pkg.badge_ar ? pkg.badge_ar : pkg.badge,
    headline: isAr && pkg.headline_ar ? pkg.headline_ar : pkg.headline,
    frequency: isAr && pkg.frequency_ar ? pkg.frequency_ar : pkg.frequency,
    duration: isAr && pkg.duration_ar ? pkg.duration_ar : pkg.duration,
    deliverables: isAr && pkg.deliverables_ar?.length ? pkg.deliverables_ar : pkg.deliverables,
    idealFor: isAr && pkg.idealFor_ar ? pkg.idealFor_ar : pkg.idealFor,
    targetAudience: isAr && pkg.targetAudience_ar ? pkg.targetAudience_ar : pkg.targetAudience,
    detailedDescription: isAr && pkg.detailedDescription_ar ? pkg.detailedDescription_ar : pkg.detailedDescription,
    businessRoi: isAr && pkg.businessRoi_ar ? pkg.businessRoi_ar : pkg.businessRoi,
    roiMetric: isAr && pkg.roiMetric_ar ? pkg.roiMetric_ar : pkg.roiMetric,
  };
}

export interface ConsultationRates {
  hourlyRate: string;
  session30Min: string;
  session60Min: string;
  availableDays: string[];
  availableSlots: string[];
  availableTimezones: string[];
}

export interface ServiceRateRow {
  service: string;
  serviceAr: string;
  basic: string;
  standard: string;
  premium: string;
  note: string;
  noteAr: string;
}

export interface RetainerPlan {
  id: string;
  name: string;
  nameAr: string;
  price: string;
  includes: string;
  includesAr: string;
}

export const SERVICE_RATE_CARD: ServiceRateRow[] = [
  {
    service: 'ERP / Inventory System',
    serviceAr: 'نظام ERP وإدارة المخازن',
    basic: '$600',
    standard: '$1,800',
    premium: '$4,500',
    note: 'Discovery call required first — scoped by modules',
    noteAr: 'يتطلب جلسة اكتشاف أولاً لتحديد النطاق والموديولات',
  },
  {
    service: 'AI Agent / Automation Build',
    serviceAr: 'وكيل ذكاء اصطناعي وأتمتة',
    basic: '$150',
    standard: '$450',
    premium: '$1,200',
    note: 'Premium includes custom tools & full documentation',
    noteAr: 'باقة Premium تشمل أدوات مخصصة وتوثيقاً كاملاً',
  },
  {
    service: 'RAG Assistant / Chatbot',
    serviceAr: 'مساعد ذكي (RAG) / شات بوت',
    basic: '$250',
    standard: '$700',
    premium: '$1,800',
    note: 'Answers 80%+ routine queries; client pays model usage',
    noteAr: 'يجيب عن +80% من الاستفسارات الروتينية (استهلاك API على العميل)',
  },
  {
    service: 'Next.js Website / Web App',
    serviceAr: 'موقع أو تطبيق ويب Next.js',
    basic: '$300',
    standard: '$800',
    premium: '$2,000',
    note: 'Full interactive web application at Premium tier',
    noteAr: 'تطبيق ويب متكامل مع لوحة تحكم في باقة Premium',
  },
  {
    service: 'n8n Workflow Automation',
    serviceAr: 'أتمتة مسارات العمل (n8n)',
    basic: '$100',
    standard: '$300',
    premium: '$750',
    note: 'Includes self-hosted n8n setup at Premium tier',
    noteAr: 'تشمل إعداد استضافة ذاتية (Self-hosted) في باقة Premium',
  },
  {
    service: 'Power BI Executive Dashboard',
    serviceAr: 'لوحة تحكم تنفيذية Power BI',
    basic: '$120',
    standard: '$350',
    premium: '$800',
    note: 'Includes team training session at Premium tier',
    noteAr: 'تشمل جلسة تدريب للفريق في باقة Premium',
  },
  {
    service: 'Shopify / WooCommerce Store',
    serviceAr: 'متجر إلكتروني Shopify / WooCommerce',
    basic: '$250',
    standard: '$650',
    premium: '$1,500',
    note: 'Includes full data & catalog migration at Premium',
    noteAr: 'تشمل نقل البيانات والمنتجات بالكامل في باقة Premium',
  },
  {
    service: 'Python / SQL Data Analysis',
    serviceAr: 'تحليل بيانات Python وSQL',
    basic: '$80',
    standard: '$220',
    premium: '$550',
    note: 'Includes automated scheduled refresh at Premium',
    noteAr: 'تشمل تحديثاً تلقائياً مجدولاً في باقة Premium',
  },
];

export const MONTHLY_RETAINERS: RetainerPlan[] = [
  {
    id: 'ret-automation',
    name: 'Automation Care',
    nameAr: 'رعاية الأتمتة (n8n)',
    price: '$150 / mo',
    includes: '2 live workflows monitored, bug fixes, error recovery & small monthly adjustments.',
    includesAr: 'مراقبة مساري عمل (2 Workflows)، إصلاح الأعطال، والتعديلات الدورية البسيطة.',
  },
  {
    id: 'ret-bi',
    name: 'BI Reporting Care',
    nameAr: 'رعاية تقارير Power BI',
    price: '$200 / mo',
    includes: 'Scheduled dashboard refresh checks, data validation & 1 new analytical view per month.',
    includesAr: 'فحص التحديث التلقائي للوحات التحكم، تدقيق البيانات، وإضافة شاشة تحليلية جديدة شهرياً.',
  },
  {
    id: 'ret-assistant',
    name: 'AI Assistant Care',
    nameAr: 'رعاية المساعد الذكي (AI)',
    price: '$250 / mo',
    includes: 'Chatbot monitoring, prompt & accuracy tuning, plus monthly knowledge-base updates.',
    includesAr: 'مراقبة أداء المساعد الذكي، تحسين دقة الردود، وتحديث قاعدة المعرفة شهرياً.',
  },
];

export const initialPackages: PricingPackage[] = [
  {
    id: 'pkg-automation-bi',
    name: 'BI Dashboard & Workflow Automation',
    badge: 'Basic • Fast Win',
    headline: 'Eliminate manual reporting and repetitive tasks with an executive Power BI cockpit or automated n8n workflow.',
    price: '$350',
    frequency: '/ project',
    duration: '1 Week Sprint',
    deliverables: [
      'Executive Power BI dashboard OR multi-step n8n automation workflow',
      'Clean SQL / Python data transformation & validation pipeline',
      'Full documentation & handover walkthrough',
      '2 stated revision rounds included (fixed scope, no hidden fees)'
    ],
    isPopular: false
  },
  {
    id: 'pkg-ai-web-standard',
    name: 'AI Assistant, Agents & Next.js Platform',
    badge: 'Standard • Most Popular',
    headline: 'Deploy a production RAG assistant that answers 80%+ of routine queries or a high-speed Next.js web platform.',
    price: '$800',
    frequency: '/ project',
    duration: '2–3 Weeks Build',
    deliverables: [
      'Custom RAG AI assistant / multi-agent workflow OR Next.js web application',
      'Direct integration with your databases, CRM, or APIs (client owns API keys)',
      'Production deployment, security hardening & performance tuning',
      '2 stated revision rounds + 14-day post-launch support'
    ],
    isPopular: true
  },
  {
    id: 'pkg-erp-operations',
    name: 'Custom ERP & Operations Research System',
    badge: 'Premium • Discovery First',
    headline: 'Tailored ERP, inventory, and Operations Research costing platform engineered for factories & institutions.',
    price: '$1,800',
    frequency: '/ starting (up to $4,500)',
    duration: '3–4 Weeks Build',
    deliverables: [
      'Mandatory discovery call & 48-hour operational diagnostic baseline first',
      'Custom ERP modules (Inventory, Costing, Orders, PLC/Data ingestion)',
      '5-tier Role-Based Access Control (RBAC), Audit Log & executive exports',
      '3 stated revision rounds + 30-day warranty & optional monthly care retainer'
    ],
    isPopular: false
  }
];

export const initialConsultationRates: ConsultationRates = {
  hourlyRate: '$45',
  session30Min: '$25',
  session60Min: '$45',
  availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Saturday'],
  availableSlots: ['09:00 AM', '11:00 AM', '02:00 PM', '04:30 PM', '07:00 PM'],
  availableTimezones: ['Cairo EET (UTC+2)', 'London GMT (UTC+0)', 'New York EST (UTC-5)', 'Dubai GST (UTC+4)']
};
