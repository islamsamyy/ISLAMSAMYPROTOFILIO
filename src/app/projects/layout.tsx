import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Enterprise Case Studies & Production Projects',
  description:
    'Explore production case studies across Custom ERP Systems, Real-Time Lakehouses, Power BI Analytics, AI RAG Agents, n8n Automation, and E-Commerce platforms. استعرض مشاريع فعلية في بيئة الإنتاج.',
  alternates: { canonical: '/projects' },
  openGraph: {
    title: 'Production Case Studies & Portfolio | Islam Samy',
    description:
      'Real-world ERP, Data Engineering, Power BI, and AI/ML architectures delivered for manufacturing, hospitality, telecom, and B2B enterprises.',
    url: '/projects',
  },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
