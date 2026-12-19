import { ImageResponse } from 'next/og'

export const alt = 'ASCI Academy — Learn. Build. Become.'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FBF9F8',
          color: '#0F172A',
          padding: '64px 72px',
          borderTop: '14px solid #1C49C2',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <div
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '12px',
              backgroundColor: '#1C49C2',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '28px',
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span style={{ fontSize: '26px', fontWeight: 700, letterSpacing: '-0.02em' }}>
              ASCI Academy
            </span>
            <span style={{ fontSize: '16px', color: '#475569' }}>
              Academy of Software Craft &amp; Intelligence
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '76px',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: '#0F172A',
            }}
          >
            Learn. Build. Become.
          </div>
          <div
            style={{
              fontSize: '28px',
              lineHeight: 1.35,
              color: '#334155',
              maxWidth: '880px',
            }}
          >
            Programming tutorials, structured courses, browser coding practice, projects, and live engineering opportunities.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '2px solid #E2E8F0',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#475569',
          }}
        >
          <span>Learn · Practice · Build · Career</span>
          <span
            style={{
              backgroundColor: '#F59E0B',
              color: '#0F172A',
              fontWeight: 700,
              padding: '8px 18px',
              borderRadius: '8px',
              fontSize: '18px',
            }}
          >
            Run code in your browser
          </span>
        </div>
      </div>
    ),
    { ...size }
  )
}
