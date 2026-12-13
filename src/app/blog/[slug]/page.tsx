import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/navigation/SiteHeader';
import { SiteFooter } from '@/components/navigation/SiteFooter';
import { initialArticles } from '@/data/seedArticles';
import { supabase } from '@/lib/supabase/client';
import { BlogPostClient } from '@/components/blog/BlogPostClient';

export const revalidate = 60;
export const dynamicParams = true;

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.islamsamy.com').replace(/\/$/, '');

/**
 * Ensures meta descriptions stay within 140–155 chars without cutting mid-word.
 */
function buildSafeMetaDescription(raw: string, maxLen = 155): string {
  const clean = (raw || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = lastSpace > 100 ? sliced.slice(0, lastSpace) : sliced;
  return `${trimmed.replace(/[.,;:\-–—]+$/, '')}.`;
}

async function getArticleBySlug(rawSlug: string) {
  const decodedSlug = decodeURIComponent(rawSlug);
  let article: any = null;

  try {
    const { data: bySlug } = await (supabase.from('articles') as any)
      .select('*')
      .eq('slug', decodedSlug)
      .maybeSingle();

    const row =
      bySlug ||
      (
        await (supabase.from('articles') as any)
          .select('*')
          .eq('id', decodedSlug)
          .maybeSingle()
      ).data;

    if (row) {
      article = {
        id: row.id,
        slug: row.slug || decodedSlug,
        title: row.title || '',
        title_ar: row.title_ar || '',
        category: row.category || 'Architecture',
        readTime: row.read_time || '6 min read',
        date: row.date || '',
        author: row.author || 'Islam Samy',
        excerpt: row.excerpt || '',
        excerpt_ar: row.excerpt_ar || '',
        content: row.content || '',
        content_ar: row.content_ar || '',
        tags: Array.isArray(row.tags) ? row.tags : [],
        featured: Boolean(row.featured),
      };
    }
  } catch {
    // Fallback to seed below
  }

  const seed = initialArticles.find((a) => a.slug === decodedSlug || a.id === decodedSlug);
  if (!article && seed) {
    article = seed;
  } else if (article && seed) {
    article.title_ar = article.title_ar || seed.title_ar;
    article.excerpt_ar = article.excerpt_ar || seed.excerpt_ar;
    article.content_ar = article.content_ar || seed.content_ar;
  }

  return article;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) {
    return {
      title: 'Engineering Article & Proposal',
      description: 'Technical blueprint and Operations Research guide by Islam Samy for factories and enterprises.',
    };
  }
  const title = article.title;
  const description = buildSafeMetaDescription(article.excerpt, 155);
  const canonicalUrl = `${SITE_URL}/blog/${article.slug}`;

  return {
    title,
    description,
    keywords: [...(Array.isArray(article.tags) ? article.tags : []), article.category, 'Islam Samy', 'Operations Research', 'ERP'],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | Islam Samy`,
      description,
      url: canonicalUrl,
      type: 'article',
      authors: [article.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Islam Samy`,
      description,
    },
  };
}

export async function generateStaticParams() {
  return initialArticles.map((a) => ({
    slug: a.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const canonicalUrl = `${SITE_URL}/blog/${article.slug}`;
  const safeDescription = buildSafeMetaDescription(article.excerpt, 155);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${canonicalUrl}#article`,
        headline: article.title,
        description: safeDescription,
        url: canonicalUrl,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        articleSection: article.category,
        keywords: Array.isArray(article.tags) ? article.tags.join(', ') : '',
        inLanguage: ['en', 'ar'],
        author: {
          '@id': `${SITE_URL}/#person`,
        },
        publisher: {
          '@id': `${SITE_URL}/#person`,
        },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Islam Samy',
        url: SITE_URL,
        jobTitle: 'Data Engineer & ERP Systems Architect for Factories & Institutions',
        sameAs: [
          'https://www.linkedin.com/in/islam-samy-3b72061a9/',
          'https://github.com/islamsamyy',
        ],
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: `${SITE_URL}/blog`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.title,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: `How does this ${article.category} architecture deliver measurable ROI?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `${safeDescription} Every deployment begins with a 48-hour operational diagnostic to establish a verified baseline before full rollout.`,
            },
          },
          {
            '@type': 'Question',
            name: 'Are the benchmarks in this article reference models or audited client metrics?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Reference architectures and ROI ranges are transparently labeled as modeled benchmarks based on standard industrial and enterprise workloads, and are calibrated to each organization’s actual operational logs during discovery.',
            },
          },
          {
            '@type': 'Question',
            name: 'How can my factory or enterprise implement this architecture with Islam Samy?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `You can book a 1-on-1 architecture review or request a 48-hour diagnostic at ${SITE_URL}/book.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="bg-transparent font-body-md text-on-surface antialiased min-h-screen flex flex-col relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />

      <main className="w-full pt-28 pb-24 flex-1 relative z-10">
        <BlogPostClient article={article} />
      </main>

      <SiteFooter />
    </div>
  );
}
