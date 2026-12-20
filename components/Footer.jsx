"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .footer-content {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            gap: 1.5rem !important;
          }
          .footer-left {
            align-items: center !important;
          }
          .footer-right {
            align-items: center !important;
          }
        }
      `}</style>
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-content">
            {/* Left — logo + email */}
            <div className="footer-left">
              <Link href="/" className="logo-container">
                <span className="logo-text" style={{ fontSize: "1.8rem" }}>
                  Jisu
                  <svg
                    className="logo-underline"
                    viewBox="0 0 200 10"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M 0 5 Q 25 0, 50 5 T 100 5 T 150 5 T 200 5"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                    />
                  </svg>
                </span>
              </Link>

              <p className="footer-role">Full Stack Developer</p>
            </div>

            {/* Right — role + copyright */}

            <div className="footer-right self-end md:translate-x-[65px]">
              <a href="mailto:jisukumar.dev@gmail.com" className="footer-email">
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M22 4L12 13 2 4" />
                </svg>
                jisukumar.dev@gmail.com
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
