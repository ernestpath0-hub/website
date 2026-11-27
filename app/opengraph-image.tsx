import { ImageResponse } from 'next/og';

// Default 1200×630 share image for every page that doesn't define its own.
export const alt = 'ErnestPath — marketing that fills batches for coaching institutes';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#10110f',
          color: '#f3f0e8',
          padding: '72px 80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 30, fontWeight: 700 }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: '#c9ff3d' }} />
          ErnestPath
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 30, letterSpacing: 4, textTransform: 'uppercase', color: 'rgba(243,240,232,.6)' }}>
            Coaching institute marketing
          </div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2 }}>
            Websites, SEO &amp; Ads that turn search into admission enquiries
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28, color: 'rgba(243,240,232,.7)' }}>
          <span>Hyderabad · Chennai · across India</span>
          <span style={{ color: '#c9ff3d' }}>Free Admission Score →</span>
        </div>
      </div>
    ),
    size,
  );
}
