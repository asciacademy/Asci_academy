import fs from 'node:fs'
import path from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'ASCI Academy — Learn. Build. Become.'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

function getLogoDataUri(): string | null {
  try {
    const filePath = path.join(process.cwd(), 'public', 'images', 'asci-logo.png')
    const data = fs.readFileSync(filePath)
    return `data:image/png;base64,${data.toString('base64')}`
  } catch {
    return null
  }
}

export default function OpenGraphImage() {
  const logoSrc = getLogoDataUri()

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FFFFFF',
          color: '#1D1D1F',
          padding: '64px 72px',
          borderTop: '10px solid #0259FB',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          {logoSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoSrc}
              alt="ASCI Academy"
              width={64}
              height={64}
              style={{ objectFit: 'contain' }}
            />
          ) : (
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '14px',
                backgroundColor: '#0259FB',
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
          )}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '-0.025em', color: '#063992' }}>
              ASCI Academy
            </span>
            <span style={{ fontSize: '16px', color: '#6E6E73' }}>
              Academy of Software Craft &amp; Intelligence
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '78px',
              fontWeight: 700,
              letterSpacing: '-0.035em',
              lineHeight: 1.04,
              color: '#063992',
            }}
          >
            Learn. Build. Become.
          </div>
          <div
            style={{
              fontSize: '27px',
              lineHeight: 1.38,
              color: '#515154',
              maxWidth: '880px',
            }}
          >
            Structured Computer Science courses, free language tutorials, browser coding labs, guided projects, and verified certificates.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #E5E5EA',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#6E6E73',
          }}
        >
          <span>Learn · Practice · Build · Career</span>
          <span
            style={{
              backgroundColor: '#0259FB',
              color: '#FFFFFF',
              fontWeight: 600,
              padding: '10px 22px',
              borderRadius: '9999px',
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
