export interface ClientReview {
  id: string;
  clientName: string;
  clientTitle: string;
  companyName: string;
  companyLogo: string;
  rating: number;
  projectTag: string;
  quote: string;
  date: string;
  featured: boolean;
}

export const initialReviews: ClientReview[] = [
  {
    id: 'rev-sotex-garments',
    clientName: 'SOTEX Garments',
    clientTitle: 'Website Development & E-commerce',
    companyName: 'SOTEX Garments',
    companyLogo: '',
    rating: 5,
    projectTag: 'Website Development & E-commerce',
    quote:
      'Islam understood our business needs and transformed them into a professional digital presence. He developed our website and integrated WooCommerce, making it easier to showcase our products and reach potential customers. His combination of technical expertise and business understanding was particularly valuable.',
    date: 'Verified Client',
    featured: true,
  },
  {
    id: 'rev-fairer-academy',
    clientName: 'Fairer Academy',
    clientTitle: 'Platform Development & Digital Growth',
    companyName: 'Fairer Academy',
    companyLogo: '',
    rating: 5,
    projectTag: 'Platform Development & Digital Growth',
    quote:
      'Islam played an important role in developing our digital platform and coordinating technology and marketing activities. What impressed us most was his ability to understand both the technical side and the business objectives behind every decision.',
    date: 'Verified Client',
    featured: true,
  },
  {
    id: 'rev-north-hejaz',
    clientName: 'North Hejaz',
    clientTitle: 'Marketing Strategy & Business Operations',
    companyName: 'North Hejaz',
    companyLogo: '',
    rating: 5,
    projectTag: 'Marketing Strategy & Business Operations',
    quote:
      'Islam brought strong strategic thinking and a practical approach to our marketing and business operations. His experience with digital marketing, team management, and technology helped us organize our activities and improve our digital business processes.',
    date: 'Verified Client',
    featured: true,
  },
  {
    id: 'rev-ai-automation',
    clientName: 'Business Client',
    clientTitle: 'AI Automation Client',
    companyName: 'Artificial Intelligence & Business Automation',
    companyLogo: '',
    rating: 5,
    projectTag: 'Artificial Intelligence & Business Automation',
    quote:
      'We were looking for ways to reduce repetitive tasks and improve our business workflows. Islam helped us explore AI-powered solutions and automation systems that made our processes more organized and efficient.',
    date: 'Verified Client',
    featured: true,
  },
  {
    id: 'rev-ecommerce-business',
    clientName: 'E-commerce Client',
    clientTitle: 'E-commerce Business',
    companyName: 'Web Development & Digital Transformation',
    companyLogo: '',
    rating: 5,
    projectTag: 'Web Development & Digital Transformation',
    quote:
      'Islam delivered a solution that went beyond simply building a website. He understood our business model, customer journey, and operational requirements, then translated them into a practical digital experience.',
    date: 'Verified Client',
    featured: true,
  },
  {
    id: 'rev-bi-client',
    clientName: 'Business Client',
    clientTitle: 'Business Intelligence Client',
    companyName: 'Data Analytics & Power BI',
    companyLogo: '',
    rating: 5,
    projectTag: 'Data Analytics & Power BI',
    quote:
      'Islam has a strong ability to turn complex data into understandable business insights. His approach to dashboards, reporting, and data analysis helped us better understand our performance and make more informed decisions.',
    date: 'Verified Client',
    featured: true,
  },
  {
    id: 'rev-tech-startup',
    clientName: 'Startup Client',
    clientTitle: 'Technology Startup',
    companyName: 'Full-Stack Development & SaaS Solutions',
    companyLogo: '',
    rating: 5,
    projectTag: 'Full-Stack Development & SaaS Solutions',
    quote:
      'Islam combines strong development skills with a clear understanding of product requirements. He approaches projects with scalability and long-term business value in mind, rather than focusing only on delivering code.',
    date: 'Verified Client',
    featured: true,
  },
  {
    id: 'rev-business-automation',
    clientName: 'Business Client',
    clientTitle: 'Business Automation Client',
    companyName: 'CRM, ERP & Process Optimization',
    companyLogo: '',
    rating: 5,
    projectTag: 'CRM, ERP & Process Optimization',
    quote:
      'Islam understands how businesses operate and where technology can make a real difference. His approach to business systems and process automation helped us identify opportunities to improve the way our operations are managed.',
    date: 'Verified Client',
    featured: true,
  },
];
