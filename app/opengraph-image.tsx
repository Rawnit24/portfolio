import { ImageResponse } from 'next/og'

export const alt = 'Ronit Das | Portfolio Preview'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(to bottom right, #000000, #121214)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '80px',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        {/* Subtle decorative glow overlay in top right */}
        <div
          style={{
            position: 'absolute',
            top: '-20%',
            right: '-10%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'rgba(10, 132, 255, 0.08)',
            filter: 'blur(100px)',
          }}
        />

        {/* Brand Initial Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '80px',
            height: '80px',
            background: 'rgba(255, 255, 255, 0.04)',
            border: '2px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            marginBottom: '40px',
          }}
        >
          <span
            style={{
              fontSize: '36px',
              fontWeight: 'bold',
              color: '#ffffff',
            }}
          >
            RD
          </span>
        </div>

        {/* Heading Name */}
        <h1
          style={{
            fontSize: '76px',
            fontWeight: 800,
            color: '#ffffff',
            margin: '0 0 16px 0',
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
          }}
        >
          Ronit Das
        </h1>

        {/* Sub-header description */}
        <p
          style={{
            fontSize: '28px',
            fontWeight: 500,
            color: '#a1a1aa',
            margin: '0 0 40px 0',
            lineHeight: 1.4,
          }}
        >
          Graphics Programming • AI Systems • Interactive Software
        </p>

        {/* Horizontal Divider Line */}
        <div
          style={{
            width: '100%',
            height: '1px',
            background: 'rgba(255, 255, 255, 0.1)',
            marginBottom: '32px',
          }}
        />

        {/* Footer Meta Details */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <span
            style={{
              fontSize: '18px',
              fontWeight: 600,
              color: '#0a84ff',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
            }}
          >
            SRM University • Gaming Technology
          </span>
          <span
            style={{
              fontSize: '18px',
              fontWeight: 500,
              color: '#71717a',
            }}
          >
            ronitdas.dev
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
