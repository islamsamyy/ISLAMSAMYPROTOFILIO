import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Islam Samy — Custom ERP, Data Engineering, Power BI & AI Systems';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #070912 0%, #11162b 55%, #0c1f1c 100%)',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px 20px',
              borderRadius: '999px',
              background: 'rgba(160, 120, 255, 0.16)',
              border: '1px solid rgba(160, 120, 255, 0.45)',
              color: '#d8b4fe',
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '0.06em',
            }}
          >
            ISLAM SAMY • ENTERPRISE SOLUTIONS ARCHITECT
          </div>
          <div
            style={{
              padding: '10px 18px',
              borderRadius: '999px',
              background: 'rgba(16, 185, 129, 0.16)',
              border: '1px solid rgba(16, 185, 129, 0.4)',
              color: '#6ee7b7',
              fontSize: '18px',
              fontWeight: 700,
            }}
          >
            5.0 ★ VERIFIED DELIVERY
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '980px' }}>
          <div style={{ fontSize: '58px', fontWeight: 800, lineHeight: 1.12, letterSpacing: '-0.02em' }}>
            Custom ERP, Data Engineering, Power BI &amp; AI Agents
          </div>
          <div style={{ fontSize: '26px', color: '#cbd5e1', lineHeight: 1.4 }}>
            Milestone-gated production systems built for factories, hospitality, telecom &amp; B2B enterprises — with measurable ROI and 100% IP ownership.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '14px' }}>
            {['Custom ERP', 'Power BI & DAX', 'AI & n8n Agents', 'Next.js & Supabase'].map((pill) => (
              <div
                key={pill}
                style={{
                  padding: '10px 18px',
                  borderRadius: '14px',
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#e2e8f0',
                }}
              >
                {pill}
              </div>
            ))}
          </div>
          <div style={{ fontSize: '22px', fontWeight: 700, color: '#7dd3fc' }}>
            iislamsamy.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
