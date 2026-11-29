import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Verified Client Reviews & Executive Endorsements',
  description:
    '5.0-rated testimonials from CIOs, factory owners, and engineering leaders who partnered with Islam Samy on ERP, Data Lakehouse, Power BI, and AI systems. تقييمات وشهادات العملاء الموثقة.',
  alternates: { canonical: '/reviews' },
  openGraph: {
    title: 'Client Reviews & Endorsements | Islam Samy',
    description:
      'Verified 5.0/5.0 executive reviews on milestone-gated delivery, ERP architecture, and measurable business ROI.',
    url: '/reviews',
  },
};

export default function ReviewsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
