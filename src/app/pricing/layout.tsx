import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Transparent Pricing & Engagement Packages (ERP, BI, AI & Web)',
  description:
    'Milestone-gated pricing and monthly SLA retainers for Custom ERP Systems, Industrial PLC Telemetry, Power BI Dashboards, AI Automation, and Next.js Web Platforms. أسعار شفافة وباقات تنفيذ بضمان العائد.',
  alternates: { canonical: '/pricing' },
  openGraph: {
    title: 'Pricing & Engagement Packages | Islam Samy',
    description:
      'Compare milestone-gated engineering packages and 1-on-1 architecture advisory sessions with clear deliverables and guaranteed ROI.',
    url: '/pricing',
  },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
