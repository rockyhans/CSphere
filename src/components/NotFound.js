// import React from "react";
// import { Link } from "react-router-dom";

// const NotFound = () => {
//   return (
//     <div className="notFound">
//       <div className="not-found-container">
//         <h1 className="not-found-title">Page Not Found.....!</h1>
//         <p className="not-found-text">
//           This page is temporary unavailable, <br />
//           Please check back later.{" "}
//           <Link to="/" style={{ color: "grey" }}>
//             <i>Go to Home</i>.....
//           </Link>
//         </p>
//         <div className="gear-animation">
//           <div className="gear"></div>
//           <div className="gear"></div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NotFound;
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#001d24] overflow-hidden relative px-6">
      {/* Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="grid-overlay" />
      </div>

      {/* Particles */}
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
        className={`relative z-10 text-center max-w-md w-full card-enter ${
          mounted ? "card-entered" : ""
        }`}
      >
        <div className="glass-card rounded-3xl p-10 relative overflow-hidden">
          <div className="card-shimmer" />
          <div className="corner corner-tl" />
          <div className="corner corner-br" />
          <div className="corner corner-tr" />
          <div className="corner corner-bl" />

          {/* 404 Display */}
          <div className="flex justify-center mb-6">
            <div className="icon-wrapper relative">
              <div className="ring ring-outer" />
              <div className="ring ring-inner" />
              <div className="icon-glow" />
              <div className="icon-float relative z-10 flex items-center justify-center w-24 h-24">
                <span className="glitch-text" data-text="404">
                  404
                </span>
              </div>
            </div>
          </div>

          {/* Gears */}
          <div className="flex justify-center items-center gap-2 mb-6">
            <div className="gear-wrap gear-wrap-left">
              <svg
                className="gear gear-lg"
                viewBox="0 0 100 100"
                width="52"
                height="52"
              >
                <defs>
                  <linearGradient
                    id="gearGrad1"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#818cf8" />
                  </linearGradient>
                </defs>
                <path
                  fill="url(#gearGrad1)"
                  fillOpacity="0.85"
                  d="M50 30a20 20 0 1 0 0 40 20 20 0 0 0 0-40zm0 8a12 12 0 1 1 0 24 12 12 0 0 1 0-24z"
                />
                <path
                  fill="url(#gearGrad1)"
                  fillOpacity="0.85"
                  d="M46 10h8l2 8a26 26 0 0 1 6.5 2.7l7-4 5.6 5.6-4 7A26 26 0 0 1 74 36l8 2v8l-8 2a26 26 0 0 1-2.7 6.5l4 7-5.6 5.6-7-4A26 26 0 0 1 56 64l-2 8h-8l-2-8a26 26 0 0 1-6.5-2.7l-7 4-5.6-5.6 4-7A26 26 0 0 1 26 46l-8-2v-8l8-2a26 26 0 0 1 2.7-6.5l-4-7 5.6-5.6 7 4A26 26 0 0 1 44 16z"
                />
              </svg>
            </div>

            <div
              className="gear-wrap gear-wrap-right"
              style={{ marginTop: "16px" }}
            >
              <svg
                className="gear gear-sm"
                viewBox="0 0 100 100"
                width="36"
                height="36"
              >
                <defs>
                  <linearGradient
                    id="gearGrad2"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#818cf8" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
                <path
                  fill="url(#gearGrad2)"
                  fillOpacity="0.85"
                  d="M50 30a20 20 0 1 0 0 40 20 20 0 0 0 0-40zm0 8a12 12 0 1 1 0 24 12 12 0 0 1 0-24z"
                />
                <path
                  fill="url(#gearGrad2)"
                  fillOpacity="0.85"
                  d="M46 10h8l2 8a26 26 0 0 1 6.5 2.7l7-4 5.6 5.6-4 7A26 26 0 0 1 74 36l8 2v8l-8 2a26 26 0 0 1-2.7 6.5l4 7-5.6 5.6-7-4A26 26 0 0 1 56 64l-2 8h-8l-2-8a26 26 0 0 1-6.5-2.7l-7 4-5.6-5.6 4-7A26 26 0 0 1 26 46l-8-2v-8l8-2a26 26 0 0 1 2.7-6.5l-4-7 5.6-5.6 7 4A26 26 0 0 1 44 16z"
                />
              </svg>
            </div>
          </div>

          {/* Title */}
          {/* <h1 className="page-title text-cyan-300 text-xl font-bold tracking-widest uppercase mb-3">
            Page Not Found
          </h1> */}

          {/* Message */}
          {/* <p className="message-text text-cyan-400 text-sm leading-relaxed tracking-wide mb-6 font-medium opacity-80">
            This page is temporarily unavailable.
            <br />
            Please check back later.
          </p> */}

          {/* Home Link */}
          <div className="flex justify-center mb-6">
            <Link
              to="/"
              className="home-link group relative inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold tracking-wider uppercase overflow-hidden"
            >
              <span className="btn-bg" />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 relative z-10"
                fill="none"
                viewBox="0 0 24 24"
                stroke="url(#homeGrad)"
                strokeWidth={2}
              >
                <defs>
                  <linearGradient
                    id="homeGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#818cf8" />
                  </linearGradient>
                </defs>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 12l2-2m0 0l7-7 7 7m-9 2v6m-4 0h8"
                />
              </svg>
              <span className="relative z-10 gradient-text">Go to Home</span>
            </Link>
          </div>

          {/* Divider */}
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
        .corner-tr { top: 12px; right: 12px; border-top: 2px solid #818cf8; border-right: 2px solid #818cf8; border-radius: 0 4px 0 0; animation: cornerPulse 3s ease-in-out infinite 0.75s; }
        .corner-bl { bottom: 12px; left: 12px; border-bottom: 2px solid #22d3ee; border-left: 2px solid #22d3ee; border-radius: 0 0 0 4px; animation: cornerPulse 3s ease-in-out infinite 2.25s; }
        @keyframes cornerPulse {
          0%,100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        /* Glitch 404 */
        .glitch-text {
          font-size: 2.8rem;
          font-weight: 900;
          font-family: monospace;
          letter-spacing: 0.1em;
          background: linear-gradient(135deg, #22d3ee 0%, #818cf8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          position: relative;
          animation: glitch 3s infinite;
        }
        .glitch-text::before,
        .glitch-text::after {
          content: attr(data-text);
          position: absolute;
          top: 0; left: 0;
          background: linear-gradient(135deg, #22d3ee 0%, #818cf8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .glitch-text::before {
          animation: glitchTop 3s infinite;
          clip-path: polygon(0 0, 100% 0, 100% 40%, 0 40%);
          transform: translateX(-2px);
        }
        .glitch-text::after {
          animation: glitchBottom 3s infinite;
          clip-path: polygon(0 60%, 100% 60%, 100% 100%, 0 100%);
          transform: translateX(2px);
        }
        @keyframes glitch {
          0%,90%,100% { transform: none; }
          92% { transform: skewX(-2deg); }
          94% { transform: skewX(2deg); }
          96% { transform: skewX(-1deg); }
        }
        @keyframes glitchTop {
          0%,90%,100% { opacity: 0; transform: translateX(-2px); }
          91% { opacity: 0.8; transform: translateX(4px); filter: hue-rotate(90deg); }
          93% { opacity: 0.8; transform: translateX(-4px); }
          95% { opacity: 0; }
        }
        @keyframes glitchBottom {
          0%,90%,100% { opacity: 0; transform: translateX(2px); }
          92% { opacity: 0.8; transform: translateX(-4px); filter: hue-rotate(-90deg); }
          94% { opacity: 0.8; transform: translateX(4px); }
          96% { opacity: 0; }
        }

        .icon-wrapper { position: relative; width: 96px; height: 96px; display: flex; align-items: center; justify-content: center; }
        .ring {
          position: absolute; border-radius: 50%;
          border: 1px solid rgba(34,211,238,0.3);
          animation: spinRing linear infinite;
        }
        .ring-outer { width: 110px; height: 110px; animation-duration: 8s; border-color: rgba(34,211,238,0.2); border-style: dashed; }
        .ring-inner { width: 84px; height: 84px; animation-duration: 5s; animation-direction: reverse; border-color: rgba(129,140,248,0.3); }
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

        /* Gears */
        .gear-wrap { display: inline-flex; }
        .gear-lg { animation: spinGearCW 4s linear infinite; transform-origin: center; }
        .gear-sm { animation: spinGearCCW 3s linear infinite; transform-origin: center; }
        @keyframes spinGearCW { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes spinGearCCW { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }

        /* Title */
        .page-title {
          animation: fadeSlideUp 0.8s ease 0.4s both;
          text-shadow: 0 0 20px rgba(34,211,238,0.4);
        }

        .message-text { animation: fadeSlideUp 0.8s ease 0.6s both; }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Home button */
        .home-link {
          text-decoration: none;
          animation: fadeSlideUp 0.8s ease 0.8s both;
        }
        .btn-bg {
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(34,211,238,0.12), rgba(129,140,248,0.12));
          border: 1px solid rgba(34,211,238,0.3);
          border-radius: inherit;
          transition: all 0.3s ease;
        }
        .home-link:hover .btn-bg {
          background: linear-gradient(135deg, rgba(34,211,238,0.22), rgba(129,140,248,0.22));
          box-shadow: 0 0 20px rgba(34,211,238,0.25);
        }
        .gradient-text {
          background: linear-gradient(135deg, #22d3ee 0%, #818cf8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .divider-wrapper { animation: fadeSlideUp 0.8s ease 1s both; }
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

export default NotFound;
