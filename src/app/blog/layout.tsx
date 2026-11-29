import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Engineering Blog & Architecture Insights',
  description:
    'Deep-dive technical articles on Operations Research, Industrial ERP, ClickHouse, Apache Kafka CDC, Power BI DAX, and AI Agents. مقالات تقنية متخصصة في هندسة البيانات والأنظمة.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Engineering Blog & Insights | Islam Samy',
    description:
      'Production architecture breakdowns covering ERP systems, real-time data engineering, BI telemetry, and AI automation.',
    url: '/blog',
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
