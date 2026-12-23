import { ImageResponse } from 'next/og'

export const alt = 'Padlan Alqinsi | Senior Full-Stack AI Engineer'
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
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#f0f9ff',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
          borderBottom: '16px solid #0ea5e9',
        }}
      >
        {/* Top Row: Tactile Logo + Role Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              borderRadius: '18px',
              overflow: 'hidden',
              border: '3px solid #0284c7',
              boxShadow: '0 6px 0 #0369a1',
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            <div
              style={{
                backgroundColor: '#0ea5e9',
                color: '#ffffff',
                padding: '10px 18px',
              }}
            >
              alqinsi
            </div>
            <div
              style={{
                backgroundColor: '#fde047',
                color: '#1f2937',
                padding: '10px 16px',
              }}
            >
              dev
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#e0f2fe',
              color: '#0369a1',
              padding: '10px 22px',
              borderRadius: '999px',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            Senior Full-Stack AI Engineer
          </div>
        </div>

        {/* Center Hero Typography */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            maxWidth: '960px',
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              color: '#111827',
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
            }}
          >
            Padlan Alqinsi
          </div>
          <div
            style={{
              marginTop: '20px',
              fontSize: 30,
              fontWeight: 500,
              color: '#4b5563',
              lineHeight: 1.4,
            }}
          >
            Building LLM and RAG workflows, Go &amp; Python backends, and
            Next.js web apps.
          </div>
        </div>

        {/* Bottom Proof Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            border: '2px solid #bae6fd',
            boxShadow: '0 6px 0 #7dd3fc',
            padding: '24px 36px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '48px' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{ fontSize: 32, fontWeight: 800, color: '#0284c7' }}
              >
                600K+
              </span>
              <span style={{ fontSize: 16, fontWeight: 700, color: '#4b5563' }}>
                Daily CDC Events
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{ fontSize: 32, fontWeight: 800, color: '#0284c7' }}
              >
                2M+
              </span>
              <span style={{ fontSize: 16, fontWeight: 700, color: '#4b5563' }}>
                Users Served
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{ fontSize: 32, fontWeight: 800, color: '#0284c7' }}
              >
                17K
              </span>
              <span style={{ fontSize: 16, fontWeight: 700, color: '#4b5563' }}>
                Req / Min Peak
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#facc15',
              color: '#1f2937',
              padding: '12px 24px',
              borderRadius: '16px',
              border: '2px solid #eab308',
              boxShadow: '0 4px 0 #ca8a04',
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            alqinsidev.net
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
