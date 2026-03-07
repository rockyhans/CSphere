import React, { useEffect, useState } from "react";

const InfoComponent = ({
  message = "CSphere is best experienced on desktop devices.",
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#001d24] overflow-hidden relative px-6">
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="grid-overlay" />
      </div>

      <div className="absolute inset-0 pointer-events-none">
        {[...Array(18)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${4 + Math.random() * 5}s`,
              width: `${1 + Math.random() * 2.5}px`,
              height: `${1 + Math.random() * 2.5}px`,
              opacity: 0.2 + Math.random() * 0.5,
            }}
          />
        ))}
      </div>

      <div
        className={`relative z-10 text-center max-w-sm w-full card-enter ${
          mounted ? "card-entered" : ""
        }`}
      >
        <div className="glass-card rounded-3xl p-10 relative overflow-hidden">
          <div className="card-shimmer" />
          <div className="corner corner-tl" />
          <div className="corner corner-br" />

          <div className="flex justify-center mb-8">
            <div className="icon-wrapper relative">
              <div className="ring ring-outer" />
              <div className="ring ring-inner" />
              <div className="icon-glow" />

              <div className="icon-float relative z-10 flex items-center justify-center w-20 h-20">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-10 h-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="url(#iconGrad)"
                  strokeWidth={1.5}
                >
                  <defs>
                    <linearGradient
                      id="iconGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="100%" stopColor="#818cf8" />
                    </linearGradient>
                  </defs>
                  <rect
                    x="7"
                    y="2"
                    width="10"
                    height="20"
                    rx="2"
                    stroke="url(#iconGrad)"
                  />
                  <circle cx="12" cy="18" r="1" fill="#22d3ee" />
                  <line
                    x1="9"
                    y1="6"
                    x2="15"
                    y2="6"
                    stroke="url(#iconGrad)"
                    strokeWidth="1"
                  />
                </svg>

                <div className="x-mark">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="url(#iconGrad)"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <p className="message-text text-cyan-300 text-sm leading-relaxed tracking-wide mb-8 font-medium">
            {message}
          </p>

          <div className="divider-wrapper flex items-center justify-center gap-3">
            <div className="divider-dot" style={{ animationDelay: "0s" }} />
            <div className="divider-line" />
            <div className="divider-dot" style={{ animationDelay: "0.3s" }} />
            <div className="divider-line" />
            <div className="divider-dot" style={{ animationDelay: "0.6s" }} />
          </div>

          <div className="scan-line" />
        </div>

        <div className="bottom-glow" />
      </div>

      <style>{`
        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }
        .orb-1 {
          width: 340px; height: 340px;
          background: radial-gradient(circle, rgba(34,211,238,0.18) 0%, transparent 70%);
          top: -80px; left: -80px;
          animation: driftOrb 10s ease-in-out infinite alternate;
        }
        .orb-2 {
          width: 280px; height: 280px;
          background: radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%);
          bottom: -60px; right: -60px;
          animation: driftOrb 13s ease-in-out infinite alternate-reverse;
        }
        .orb-3 {
          width: 200px; height: 200px;
          background: radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 70%);
          top: 50%; left: 50%; transform: translate(-50%,-50%);
          animation: pulseOrb 6s ease-in-out infinite;
        }
        @keyframes driftOrb {
          from { transform: translate(0,0); }
          to { transform: translate(40px, 30px); }
        }
        @keyframes pulseOrb {
          0%,100% { opacity: 0.4; transform: translate(-50%,-50%) scale(1); }
          50% { opacity: 1; transform: translate(-50%,-50%) scale(1.3); }
        }

        .grid-overlay {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(34,211,238,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34,211,238,0.04) 1px, transparent 1px);
          background-size: 40px 40px;
        }

        .particle {
          position: absolute;
          border-radius: 50%;
          background: #22d3ee;
          animation: floatParticle linear infinite;
        }
        @keyframes floatParticle {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(-120px) scale(0.4); opacity: 0; }
        }

        .card-enter { opacity: 0; transform: translateY(30px) scale(0.96); transition: opacity 0.9s ease, transform 0.9s cubic-bezier(0.34,1.56,0.64,1); }
        .card-entered { opacity: 1; transform: translateY(0) scale(1); }

        .glass-card {
          background: rgba(0, 45, 58, 0.55);
          backdrop-filter: blur(24px);
          border: 1px solid rgba(34,211,238,0.18);
          box-shadow:
            0 0 0 1px rgba(34,211,238,0.06) inset,
            0 32px 80px rgba(0,0,0,0.5),
            0 0 60px rgba(34,211,238,0.06);
        }

        .card-shimmer {
          position: absolute; inset: 0;
          background: linear-gradient(135deg, transparent 40%, rgba(34,211,238,0.04) 50%, transparent 60%);
          background-size: 200% 200%;
          animation: shimmer 4s linear infinite;
          border-radius: inherit;
          pointer-events: none;
        }
        @keyframes shimmer {
          0% { background-position: -200% -200%; }
          100% { background-position: 200% 200%; }
        }

        .corner {
          position: absolute; width: 18px; height: 18px;
        }
        .corner-tl { top: 12px; left: 12px; border-top: 2px solid #22d3ee; border-left: 2px solid #22d3ee; border-radius: 4px 0 0 0; animation: cornerPulse 3s ease-in-out infinite; }
        .corner-br { bottom: 12px; right: 12px; border-bottom: 2px solid #818cf8; border-right: 2px solid #818cf8; border-radius: 0 0 4px 0; animation: cornerPulse 3s ease-in-out infinite 1.5s; }
        @keyframes cornerPulse {
          0%,100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        .icon-wrapper { position: relative; width: 80px; height: 80px; display: flex; align-items: center; justify-content: center; }
        .ring {
          position: absolute; border-radius: 50%;
          border: 1px solid rgba(34,211,238,0.3);
          animation: spinRing linear infinite;
        }
        .ring-outer { width: 90px; height: 90px; animation-duration: 8s; border-color: rgba(34,211,238,0.2); border-style: dashed; }
        .ring-inner { width: 68px; height: 68px; animation-duration: 5s; animation-direction: reverse; border-color: rgba(129,140,248,0.3); }
        @keyframes spinRing { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        .icon-glow {
          position: absolute; inset: 0; border-radius: 50%;
          background: radial-gradient(circle, rgba(34,211,238,0.2) 0%, transparent 70%);
          animation: glowPulse 2.5s ease-in-out infinite;
        }
        @keyframes glowPulse {
          0%,100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }

        .icon-float { animation: floatIcon 3.5s ease-in-out infinite; }
        @keyframes floatIcon {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .x-mark {
          position: absolute; top: -6px; right: -6px;
          background: rgba(0,29,36,0.95);
          border: 1px solid rgba(34,211,238,0.4);
          border-radius: 50%;
          padding: 2px;
          animation: xPop 0.6s cubic-bezier(0.34,1.56,0.64,1) 1s both, xPulse 2s ease-in-out 1.6s infinite;
        }
        @keyframes xPop {
          from { opacity: 0; transform: scale(0) rotate(-90deg); }
          to { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        @keyframes xPulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(34,211,238,0.4); }
          50% { box-shadow: 0 0 0 6px rgba(34,211,238,0); }
        }

        .message-text { animation: fadeSlideUp 0.8s ease 0.6s both; }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .divider-wrapper { animation: fadeSlideUp 0.8s ease 0.9s both; }
        .divider-line {
          height: 1px; width: 40px;
          background: linear-gradient(90deg, transparent, rgba(34,211,238,0.4), transparent);
        }
        .divider-dot {
          width: 4px; height: 4px; border-radius: 50%;
          background: #22d3ee;
          animation: dotPulse 2s ease-in-out infinite;
        }
        @keyframes dotPulse {
          0%,100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.5); }
        }

        .scan-line {
          position: absolute; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(34,211,238,0.6), transparent);
          animation: scan 3s linear infinite;
          pointer-events: none;
        }
        @keyframes scan {
          0% { top: 0; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }

        .bottom-glow {
          position: absolute; left: 50%; transform: translateX(-50%);
          bottom: -20px; width: 60%; height: 40px;
          background: radial-gradient(ellipse, rgba(34,211,238,0.3) 0%, transparent 70%);
          filter: blur(10px);
          animation: glowPulse 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default InfoComponent;
