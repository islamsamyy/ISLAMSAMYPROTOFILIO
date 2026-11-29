import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book an Engineering Package or 1-on-1 Architecture Call',
  description:
    'Schedule a kickoff discovery meeting or book a milestone-gated ERP, Data Engineering, Power BI, AI Agent, or Web Development package with Islam Samy. احجز باقة تنفيذ هندسي أو جلسة استشارية فردية مباشرة.',
  alternates: { canonical: '/book' },
  openGraph: {
    title: 'Book a Meeting or Engineering Package | Islam Samy',
    description:
      'Instant kickoff meeting scheduling (Google Meet or WhatsApp) for Custom ERP, Power BI, Data Engineering, AI Agents & Full-Stack Web platforms.',
    url: '/book',
  },
};

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return children;
}
