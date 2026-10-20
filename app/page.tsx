import React from 'react';

export default function Home() {
  return (
    <div
      className="min-h-screen bg-white text-gray-900"
      style={{
        fontFamily: '"EB Garamond", Garamond, Georgia, serif',
        WebkitFontSmoothing: 'antialiased'
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..700;1,400..700&display=swap"
        rel="stylesheet"
      />

      <style>{`
        /* THE VEXIA — Strong editorial image colors */

        .vexia-image {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background: #e5e5e5;
        }

        .vexia-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 500ms ease;
        }

        .vexia-image::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          opacity: 0.88;
          transition: opacity 400ms ease;
        }

        /* 1 — STRONG BLUE */
        .vexia-blue::after {
          background: linear-gradient(
            135deg,
            rgba(0, 75, 255, 0.88) 0%,
            rgba(25, 115, 255, 0.68) 48%,
            rgba(0, 210, 255, 0.58) 100%
          );
          mix-blend-mode: color;
        }

        /* 2 — STRONG PURPLE */
        .vexia-purple::after {
          background: linear-gradient(
            135deg,
            rgba(105, 0, 255, 0.90) 0%,
            rgba(155, 35, 255, 0.72) 48%,
            rgba(235, 65, 220, 0.62) 100%
          );
          mix-blend-mode: color;
        }

        /* 3 — STRONG RED */
        .vexia-red::after {
          background: linear-gradient(
            135deg,
            rgba(255, 0, 40, 0.88) 0%,
            rgba(235, 25, 65, 0.72) 48%,
            rgba(255, 105, 35, 0.62) 100%
          );
          mix-blend-mode: color;
        }

        /* 4 — STRONG YELLOW */
        .vexia-yellow::after {
          background: linear-gradient(
            135deg,
            rgba(255, 205, 0, 0.92) 0%,
            rgba(255, 225, 40, 0.76) 48%,
            rgba(255, 150, 0, 0.68) 100%
          );
          mix-blend-mode: color;
        }

        /* 5 — STRONG GREEN */
        .vexia-green::after {
          background: linear-gradient(
            135deg,
            rgba(0, 200, 80, 0.90) 0%,
            rgba(35, 220, 120, 0.72) 48%,
            rgba(0, 160, 100, 0.62) 100%
          );
          mix-blend-mode: color;
        }

        /* 6 — STRONG ORANGE */
        .vexia-orange::after {
          background: linear-gradient(
            135deg,
            rgba(255, 100, 0, 0.90) 0%,
            rgba(255, 140, 30, 0.72) 48%,
            rgba(235, 70, 0, 0.62) 100%
          );
          mix-blend-mode: color;
        }

        /* 7 — STRONG PINK */
        .vexia-pink::after {
          background: linear-gradient(
            135deg,
            rgba(255, 20, 140, 0.90) 0%,
            rgba(255, 80, 180, 0.72) 48%,
            rgba(200, 0, 120, 0.62) 100%
          );
          mix-blend-mode: color;
        }

        /* 8 — STRONG CYAN */
        .vexia-cyan::after {
          background: linear-gradient(
            135deg,
            rgba(0, 210, 220, 0.90) 0%,
            rgba(30, 230, 255, 0.72) 48%,
            rgba(0, 150, 200, 0.62) 100%
          );
          mix-blend-mode: color;
        }

        .vexia-image:hover::after {
          opacity: 1;
        }

        .vexia-image:hover img {
          transform: scale(1.045);
        }

        @media (prefers-reduced-motion: reduce) {
          .vexia-image img,
          .vexia-image::after {
            transition: none;
          }
        }
      `}</style>

      {/* HEADER */}
      <header className="w-full bg-white pt-6 pb-12">
        <div className="w-full px-4 sm:px-8 relative">
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-0 pointer-events-none border-t border-gray-300" />

          <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-3 items-center min-h-[140px]">
            <div className="flex items-center justify-start">
              <div className="flex items-center space-x-6 bg-white pr-6 py-2 font-sans -translate-y-12">
                <button type="button" aria-label="Menu" className="text-gray-800 hover:text-black focus:outline-none">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>

                <button type="button" aria-label="Search" className="text-gray-800 hover:text-black
