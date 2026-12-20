"use client";
import Link from "next/link";
import { WRITINGS } from "@/data/writings";

export default function WritingPage() {
  return (
    <section
      className="contribution-section"
      style={{
        marginTop: "-1rem",
        paddingTop: "1.5rem",
        paddingBottom: "4rem",
      }}
    >
      <div
        className="section-inner"
        style={{ maxWidth: "860px", margin: "0 auto" }}
      >
        <div
          className="section-heading fade-in-up"
          style={{ marginBottom: "2.5rem" }}
        >
          <h1 className="section-title">Writing</h1>
          <p
            style={{
              color: "rgba(255, 255, 255, 0.65)",
              fontSize: "1.05rem",
              marginTop: "0.6rem",
              lineHeight: "1.7",
            }}
          >
            Things I&apos;ve learned, engineering deep dives, and notes from my
            college journey.
          </p>
        </div>

        <div
          className="fade-in-up"
          style={{
            animationDelay: "0.1s",
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
          }}
        >
          {WRITINGS.map((post) => (
            <Link
              key={post.slug}
              href={`/writing/${post.slug}`}
              className="writing-card"
            >
              <div className="writing-meta">
                <span className="writing-tag">{post.category}</span>
                <span className="writing-dot">&bull;</span>
                <span>{post.date}</span>
                <span className="writing-dot">&bull;</span>
                <span>{post.readTime}</span>
              </div>

              <h2 className="writing-heading">{post.title}</h2>
              <p className="writing-summary">{post.summary}</p>

              <span className="writing-read">Read article &rarr;</span>
            </Link>
          ))}
        </div>
      </div>

      <style jsx>{`
        .section-inner :global(.writing-card) {
          display: block;
          padding: 1.75rem 2rem;
          border-radius: 18px;
          text-decoration: none;
          background: linear-gradient(
            145deg,
            rgba(30, 41, 59, 0.42) 0%,
            rgba(15, 23, 42, 0.42) 100%
          );
          border: 1px solid rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(12px);
          transition: all 0.25s ease;
        }

        .section-inner :global(.writing-card:hover) {
          border-color: rgba(96, 165, 250, 0.45);
          background: linear-gradient(
            145deg,
            rgba(30, 41, 59, 0.62) 0%,
            rgba(15, 23, 42, 0.55) 100%
          );
          transform: translateY(-3px);
          box-shadow: 0 14px 32px rgba(0, 0, 0, 0.4);
        }

        .writing-meta {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.55rem;
          font-size: 0.85rem;
          color: #a1a1aa;
          margin-bottom: 0.75rem;
        }

        .writing-tag {
          color: #60a5fa;
          font-weight: 600;
          padding: 0.2rem 0.65rem;
          border-radius: 999px;
          background: rgba(59, 130, 246, 0.12);
          border: 1px solid rgba(59, 130, 246, 0.25);
        }

        .writing-dot {
          opacity: 0.45;
        }

        .writing-heading {
          font-size: clamp(1.25rem, 2.4vw, 1.55rem);
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 0.65rem;
          line-height: 1.3;
        }

        .writing-summary {
          font-size: 1rem;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.7);
          margin: 0 0 1rem;
        }

        .writing-read {
          font-size: 0.92rem;
          font-weight: 600;
          color: #60a5fa;
        }
      `}</style>
    </section>
  );
}
