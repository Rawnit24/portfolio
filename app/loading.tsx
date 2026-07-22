'use client'

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black text-foreground select-none relative overflow-hidden">
      {/* Dynamic Keyframes Injection */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes loading-slide {
              0% { transform: translateX(-100%); }
              50% { transform: translateX(50%); }
              100% { transform: translateX(200%); }
            }
          `,
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Pulsing branding initials */}
        <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-display font-bold text-white text-base tracking-wide animate-pulse">
          RD
        </div>
        
        {/* Horizontal linear progress line */}
        <div className="w-32 h-[1px] bg-white/10 rounded-full overflow-hidden relative">
          <div
            className="absolute top-0 bottom-0 left-0 w-1/3 bg-accent rounded-full"
            style={{
              animation: 'loading-slide 1.8s infinite ease-in-out',
            }}
          />
        </div>
      </div>
    </div>
  )
}
