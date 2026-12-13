"use client";
import Typewriter from "typewriter-effect";

export const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/Jisukumarmishra",
    icon: (
      <svg viewBox="0 0 24 24" className="social-icon" fill="currentColor">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12.026 2c-5.509 0-9.974 4.465-9.974 9.974 0 4.406 2.857 8.145 6.821 9.465.499.09.679-.217.679-.481 0-.237-.008-.865-.011-1.696-2.775.602-3.361-1.338-3.361-1.338-.452-1.152-1.107-1.459-1.107-1.459-.905-.619.069-.605.069-.605 1.002.07 1.527 1.028 1.527 1.028.89 1.524 2.336 1.084 2.902.829.091-.645.351-1.085.635-1.334-2.214-.251-4.542-1.107-4.542-4.930 0-1.087.389-1.979 1.024-2.675-.101-.253-.446-1.268.099-2.640 0 0 .837-.269 2.742 1.021a9.582 9.582 0 0 1 2.496-.336 9.554 9.554 0 0 1 2.496.336c1.906-1.291 2.742-1.021 2.742-1.021.545 1.372.203 2.387.099 2.640.64.696 1.024 1.587 1.024 2.675 0 3.833-2.330 4.675-4.552 4.922.355.308.675.916.675 1.846 0 1.334-.012 2.410-.012 2.737 0 .267.178.577.687.479C19.146 20.115 22 16.379 22 11.974 22 6.465 17.535 2 12.026 2z"
        />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jisu-kumar",
    icon: (
      <svg viewBox="0 0 24 24" className="social-icon" fill="currentColor">
        <path d="M20 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1zM8.339 18.337H5.667v-8.59h2.672v8.59zM7.003 8.574a1.548 1.548 0 1 1 0-3.096 1.548 1.548 0 0 1 0 3.096zm11.335 9.763h-2.669V14.16c0-.996-.018-2.277-1.388-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248h-2.667v-8.59h2.56v1.174h.037c.355-.675 1.227-1.387 2.524-1.387 2.704 0 3.203 1.778 3.203 4.092v4.71z" />
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "https://x.com/JisuMishra45048",
    icon: (
      <svg viewBox="0 0 24 24" className="social-icon" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "DSA Profiles",
    href: "/dsa",
    icon: (
      <svg viewBox="0 0 24 24" className="social-icon" fill="currentColor">
        <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
      </svg>
    ),
  },
];

export default function HeroLeft() {
  return (
    <section className="hero-left hero-centered">
      <div
        className="hero-name-block fade-in-up"
        style={{ animationDelay: "0.05s" }}
      >
        <h1 className="hero-name hero-title">
          <span className="name-white">Hello, my name is </span>
          <span className="name-white">Jisu </span>
          <span className="name-blue">Kumar</span>
        </h1>
        <div className="hero-tagline hero-sub">
          I&apos;m a{" "}
          <span className="color-cycle" style={{ display: "inline-block" }}>
            <Typewriter
              options={{
                strings: [
                  "Full Stack Developer",
                  "MERN Developer",
                  "Problem Solver",
                  "AI/ML Enthusiast",
                  "Open Source Contributor",
                ],
                autoStart: true,
                loop: true,
                deleteSpeed: 50,
                delay: 60,
                component: "span",
              }}
            />
          </span>
        </div>
      </div>

      <p
        className="hero-desc hero-text fade-in-up"
        style={{ animationDelay: "0.12s" }}
      >
        A passionate Open Source Contributor and Web Developer focused on
        building clean, engaging, and reliable applications, backed by strong
        DSA and problem-solving skills.
      </p>

      <ul
        className="social-links hero-socials fade-in-up"
        style={{ animationDelay: "0.2s" }}
      >
        {SOCIAL_LINKS.map(({ label, href, icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link hero-social"
              aria-label={label}
            >
              {icon}
              {label}
            </a>
          </li>
        ))}
      </ul>

      <div className="fade-in-up" style={{ animationDelay: "0.28s" }}>
        <a
          href="/Jisu_Resume.pdf"
          download="Jisu_Resume.pdf"
          className="hero-btn"
        >
          <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
            <path d="M12 16l-5-5h3V4h4v7h3l-5 5zm-7 2h14v2H5v-2z" />
          </svg>
          Download Resume
        </a>
      </div>

      <style jsx>{`
        .hero-centered {
          position: relative;
          isolation: isolate;
          width: 100%;
          max-width: 860px;
          margin: -3rem auto; /* <-- CONTROL 1: Upar-Neeche ka outer margin (my) */
          min-height: calc(100vh - 100px);
          min-height: calc(100svh - 100px);
          padding: 3rem 1.5rem 5rem; /* <-- CONTROL 2: 3rem top, 5rem bottom (bottom badhaoge toh content upar jayega) */
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .hero-title {
          font-size: clamp(2.2rem, 5.2vw, 3.4rem) !important;
          line-height: 1.12;
          letter-spacing: -0.02em;
          margin: 0 0 1rem !important;
        }

        .hero-sub {
          font-size: clamp(1.2rem, 2.6vw, 1.75rem) !important;
          font-weight: 600;
          min-height: 1.5em;
        }

        .hero-text {
          max-width: 660px;
          font-size: clamp(1.05rem, 1.6vw, 1.2rem) !important;
          line-height: 1.8 !important;
          margin: 1.5rem auto 0 !important; /* <-- CONTROL 3: Heading aur Paragraph ke beech ka gap */
          color: #a1a1aa;
        }

        .hero-socials {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.75rem;
          list-style: none;
          padding: 0;
          margin: 1.75rem 0 0 !important; /* <-- CONTROL 4: Paragraph aur Social Links ke beech ka gap */
        }

        .hero-social {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 0.55rem 1.1rem;
          border-radius: 999px;
          font-size: 0.95rem;
          color: #d4d4d8;
          text-decoration: none;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: all 0.25s ease;
        }

        .hero-social:hover {
          color: #60a5fa;
          border-color: rgba(96, 165, 250, 0.45);
          background: rgba(59, 130, 246, 0.08);
          transform: translateY(-2px);
        }

        .hero-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-top: 2rem; /* <-- CONTROL 5: Social Links aur Button ke beech ka gap */
          padding: 0.9rem 2rem;
          border-radius: 999px;
          font-size: 1.05rem;
          font-weight: 600;
          color: #fff;
          text-decoration: none;
          background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
          box-shadow:
            0 8px 28px rgba(59, 130, 246, 0.38),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .hero-btn:hover {
          transform: translateY(-3px);
          box-shadow:
            0 14px 40px rgba(59, 130, 246, 0.55),
            inset 0 1px 0 rgba(255, 255, 255, 0.25);
        }

        @media (max-width: 640px) {
          .hero-centered {
            min-height: calc(100svh - 80px);
            padding: 2rem 1rem 3.5rem;
          }
          .hero-social {
            padding: 0.45rem 0.9rem;
            font-size: 0.85rem;
          }
        }
      `}</style>
    </section>
  );
}
