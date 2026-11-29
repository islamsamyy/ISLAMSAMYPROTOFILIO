import { ImageResponse } from 'next/og';
import { initialProjects } from '@/data/seedProjects';

export const alt = 'Islam Samy — Enterprise Project Case Study';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = initialProjects.find((p) => p.id === id);

  const title = project?.title || 'Enterprise Engineering Case Study';
  const client = project?.client || 'Islam Samy Portfolio';
  const category = project?.category || 'Enterprise Architecture';
  const impact = project?.impactMetric || 'Production Verified';
  const stack = (project?.techStack || ['Next.js', 'Supabase', 'Power BI', 'AI']).slice(0, 5);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px',
          background: 'linear-gradient(135deg, #070912 0%, #12172e 55%, #0c1f1c 100%)',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              padding: '10px 20px',
              borderRadius: '999px',
              background: 'rgba(160, 120, 255, 0.18)',
              border: '1px solid rgba(160, 120, 255, 0.45)',
              color: '#d8b4fe',
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '0.05em',
            }}
          >
            {category.toUpperCase()}
          </div>
          <div
            style={{
              padding: '10px 20px',
              borderRadius: '999px',
              background: 'rgba(16, 185, 129, 0.16)',
              border: '1px solid rgba(16, 185, 129, 0.45)',
              color: '#6ee7b7',
              fontSize: '20px',
              fontWeight: 700,
            }}
          >
            {impact}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '1040px' }}>
          <div style={{ fontSize: '22px', color: '#94a3b8', fontWeight: 600 }}>
            {client}
          </div>
          <div style={{ fontSize: '50px', fontWeight: 800, lineHeight: 1.14, letterSpacing: '-0.02em' }}>
            {title}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {stack.map((tech) => (
              <div
                key={tech}
                style={{
                  padding: '8px 16px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#e2e8f0',
                }}
              >
                {tech}
              </div>
            ))}
          </div>
          <div style={{ fontSize: '22px', fontWeight: 700, color: '#7dd3fc' }}>
            Islam Samy
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
