'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Calculator, ArrowRight, CheckCircle2, Clock, TrendingUp } from 'lucide-react';
import { track } from '@vercel/analytics';
import { useLanguage } from '@/context/LanguageContext';

type SystemKey = 'erp' | 'bi' | 'ai' | 'web' | 'ecommerce';
type ScaleKey = 'startup' | 'growth' | 'enterprise';

const SYSTEM_OPTIONS: {
  id: SystemKey;
  pkgId: string;
  en: string;
  ar: string;
  basePrice: number;
  baseWeeks: string;
  roiEn: string;
  roiAr: string;
}[] = [
  {
    id: 'erp',
    pkgId: 'pkg-custom-erp-core',
    en: 'Custom ERP & Operations',
    ar: 'نظام ERP مخصص وإدارة مصانع',
    basePrice: 3500,
    baseWeeks: '4–6 Weeks',
    roiEn: '25–40% faster operations & zero manual reconciliation',
    roiAr: 'تسريع التشغيل بنسبة 25–40% وتقليل الهدر اليدوي بالكامل',
  },
  {
    id: 'bi',
    pkgId: 'pkg-data-bi-suite',
    en: 'Power BI & Data Pipeline',
    ar: 'Power BI وهندسة البيانات',
    basePrice: 1200,
    baseWeeks: '2–3 Weeks',
    roiEn: 'Real-time executive KPIs & 15+ hrs/week saved on reporting',
    roiAr: 'مؤشرات تنفيذية لحظية وتوفير +15 ساعة أسبوعياً في التقارير',
  },
  {
    id: 'ai',
    pkgId: 'pkg-ai-operational-excellence',
    en: 'AI Agents & n8n Automation',
    ar: 'وكلاء الذكاء الاصطناعي وأتمتة n8n',
    basePrice: 2200,
    baseWeeks: '2–4 Weeks',
    roiEn: '10x lead & workflow throughput with 24/7 autonomous agents',
    roiAr: 'مضاعفة سرعة المبيعات والأتمتة 10x عبر وكلاء ذكاء اصطناعي 24/7',
  },
  {
    id: 'web',
    pkgId: 'pkg-custom-web',
    en: 'Custom Web Platform',
    ar: 'منصة ويب وموقع احترافي',
    basePrice: 800,
    baseWeeks: '2–3 Weeks',
    roiEn: '3x higher B2B lead trust & instant booking conversion',
    roiAr: 'مضاعفة ثقة العملاء وتحويل الزوار إلى اجتماعات 3x',
  },
  {
    id: 'ecommerce',
    pkgId: 'pkg-ecommerce-engine',
    en: 'Full-Scale E-Commerce',
    ar: 'متجر إلكتروني متكامل',
    basePrice: 1800,
    baseWeeks: '3–4 Weeks',
    roiEn: '24/7 automated checkout, payments & real-time inventory sync',
    roiAr: 'مبيعات آلية 24/7 مع ربط بوابات الدفع والمخزون لحظياً',
  },
];

const SCALE_OPTIONS: {
  id: ScaleKey;
  en: string;
  ar: string;
  multiplier: number;
  descEn: string;
  descAr: string;
}[] = [
  { id: 'startup', en: 'Focused MVP', ar: 'نسخة أولية سريعة', multiplier: 1.0, descEn: '1 branch / core team', descAr: 'فرع واحد / فريق أساسي' },
  { id: 'growth', en: 'Multi-Team Growth', ar: 'توسع متعدد الأقسام', multiplier: 1.35, descEn: '2–5 departments / integrations', descAr: '2–5 أقسام وتكاملات' },
  { id: 'enterprise', en: 'Enterprise / Factory', ar: 'مؤسسة كبرى / مصنع', multiplier: 1.85, descEn: 'Multi-branch / PLC / high SLA', descAr: 'فروع متعددة / ماكينات / SLA' },
];

export function ProjectEstimatorSection() {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [system, setSystem] = useState<SystemKey>('erp');
  const [scale, setScale] = useState<ScaleKey>('growth');
  const [includeAiAddon, setIncludeAiAddon] = useState(true);

  const estimate = useMemo(() => {
    const sys = SYSTEM_OPTIONS.find((s) => s.id === system) || SYSTEM_OPTIONS[0];
    const sc = SCALE_OPTIONS.find((s) => s.id === scale) || SCALE_OPTIONS[0];
    const addonCost = includeAiAddon ? 450 : 0;
    const min = Math.round((sys.basePrice * sc.multiplier + addonCost) / 50) * 50;
    const max = Math.round((min * 1.25) / 50) * 50;
    return {
      sys,
      sc,
      min: `$${min.toLocaleString()}`,
      max: `$${max.toLocaleString()}`,
    };
  }, [system, scale, includeAiAddon]);

  return (
    <section
      aria-labelledby="estimator-heading"
      className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="p-6 sm:p-10 rounded-3xl bg-surface-container-low/90 dark:bg-surface-container-low/50 backdrop-blur-2xl border border-primary/25 shadow-[0_12px_40px_rgba(0,0,0,0.2)] flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface-container-high/60 pb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-secondary font-bold">
              <Calculator className="w-4 h-4" aria-hidden="true" />
              <span>{isAr ? 'حاسبة نطاق المشروع والعائد الفوري' : 'Interactive Scope & ROI Estimator'}</span>
            </span>
            <h2 id="estimator-heading" className="font-nexa text-2xl sm:text-3xl font-extrabold text-on-surface mt-1">
              {isAr ? 'احسب تكلفة وموعد تسليم نظامك في 10 ثوانٍ' : 'Estimate Your System Budget & Timeline in 10 Seconds'}
            </h2>
          </div>
          <span className="text-xs font-mono text-on-surface-variant">
            {isAr ? 'تسعير شفاف مرتبط بالمراحل • بدون التزام' : 'Milestone-gated • Zero obligation'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-bold text-on-surface">
                {isAr ? '١. ما نوع النظام الذي تحتاجه؟' : '1. What are you looking to build?'}
              </span>
              <div
                role="radiogroup"
                aria-label={isAr ? 'نوع النظام' : 'System Type'}
                className="flex flex-wrap gap-2"
              >
                {SYSTEM_OPTIONS.map((opt) => {
                  const active = system === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => {
                        setSystem(opt.id);
                        track('estimator_system_selected', { system: opt.id });
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        active
                          ? 'bg-primary text-on-primary border-primary shadow-sm'
                          : 'bg-surface-container-lowest/80 text-on-surface border-outline-variant/35 hover:border-primary/50'
                      }`}
                    >
                      {isAr ? opt.ar : opt.en}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-bold text-on-surface">
                {isAr ? '٢. حجم الفريق أو المؤسسة؟' : '2. Organization scale & complexity?'}
              </span>
              <div
                role="radiogroup"
                aria-label={isAr ? 'حجم المؤسسة' : 'Organization Scale'}
                className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
              >
                {SCALE_OPTIONS.map((opt) => {
                  const active = scale === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setScale(opt.id)}
                      className={`p-3 rounded-xl text-start border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        active
                          ? 'bg-secondary/15 border-secondary text-on-surface'
                          : 'bg-surface-container-lowest/80 border-outline-variant/30 text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      <div className="text-xs font-bold text-on-surface">{isAr ? opt.ar : opt.en}</div>
                      <div className="text-[11px] opacity-80 mt-0.5">{isAr ? opt.descAr : opt.descEn}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="inline-flex items-center gap-2.5 cursor-pointer text-xs text-on-surface">
              <input
                type="checkbox"
                checked={includeAiAddon}
                onChange={(e) => setIncludeAiAddon(e.target.checked)}
                className="w-4 h-4 rounded text-primary focus:ring-primary"
              />
              <span>
                {isAr
                  ? 'إضافة أتمتة واتساب / n8n وتقارير ذكية تلقائية (+$450)'
                  : 'Include WhatsApp / n8n automation & executive KPI alerts (+$450)'}
              </span>
            </label>
          </div>

          {/* Live Output Card */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-surface-container-lowest/90 border border-primary/30 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase text-secondary font-bold">
                {isAr ? 'التقدير المقترح' : 'Recommended Estimate'}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-on-surface-variant">
                <Clock className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                <span>{estimate.sys.baseWeeks}</span>
              </span>
            </div>

            <div className="flex items-baseline gap-2" dir="ltr">
              <span className="font-nexa text-3xl sm:text-4xl font-extrabold text-primary">
                {estimate.min} – {estimate.max}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-start gap-2 text-xs text-on-surface">
              <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{isAr ? estimate.sys.roiAr : estimate.sys.roiEn}</span>
            </div>

            <ul className="space-y-1.5 text-xs text-on-surface-variant">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
                <span>{isAr ? 'ملكية فكرية 100% + كود مصدري كامل' : '100% source code & IP ownership'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
                <span>{isAr ? 'ضمان تشغيل 30 يوماً بعد الإطلاق' : '30-day post-launch warranty & SLA'}</span>
              </li>
            </ul>

            <Link
              href={`/book?package=${estimate.sys.pkgId}`}
              onClick={() => track('estimator_book_clicked', { package: estimate.sys.pkgId, scale })}
              className="w-full py-3.5 px-5 rounded-xl bg-primary text-on-primary font-nexa text-xs font-bold uppercase tracking-wider hover:bg-primary/90 shadow-sm transition-all flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>{isAr ? 'احجز اجتماع البداية لهذا النطاق' : 'Book Kickoff Call for This Scope'}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
