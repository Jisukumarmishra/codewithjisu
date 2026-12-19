"use client";
import { use } from "react";
import Link from "next/link";
import { WRITINGS } from "@/data/writings";

export default function WritingDetailPage({ params }) {
  const { slug } = params;
  const post = WRITINGS.find((item) => item.slug === slug);

  if (!post) {
    return (
      <section style={{ padding: "5rem 1.5rem", textAlign: "center" }}>
        <h2 style={{ color: "#fff", fontSize: "1.6rem" }}>Article not found</h2>
        <Link
          href="/writing"
          style={{
            color: "#60a5fa",
            marginTop: "1rem",
            display: "inline-block",
          }}
        >
          &larr; Back to Writing
        </Link>
      </section>
    );
  }

  return (
    <article
      className="contribution-section fade-in-up"
      style={{
        marginTop: "-1rem",
        paddingTop: "1.5rem",
        paddingBottom: "5rem",
      }}
    >
      <div
        style={{ maxWidth: "780px", margin: "0 auto", padding: "0 1.25rem" }}
      >
        <Link href="/writing" className="back-link">
          &larr; Back to Writing
        </Link>

        <div className="article-meta">
          <span className="article-tag">{post.category}</span>
          <span>&bull;</span>
          <span>{post.date}</span>
          <span>&bull;</span>
          <span>{post.readTime}</span>
        </div>

        <h1 className="article-title">{post.title}</h1>
        <p className="article-lead">{post.summary}</p>

        <div className="article-divider" />

        <div className="article-body">
          {post.sections.map((sec, idx) => (
            <section key={idx} className="article-section">
              <h2 className="article-h2">{sec.heading}</h2>
              {sec.body && <p className="article-p">{sec.body}</p>}
              {sec.points && (
                <ul className="article-list">
                  {sec.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>

      <style jsx>{`
        div :global(.back-link) {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #93c5fd;
          text-decoration: none;
          font-size: 0.94rem;
          font-weight: 500;
          margin-bottom: 1.75rem;
          transition: color 0.2s ease;
        }
        div :global(.back-link:hover) {
          color: #60a5fa;
        }

        .article-meta {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.6rem;
          font-size: 0.88rem;
          color: #a1a1aa;
          margin-bottom: 1rem;
        }

        .article-tag {
          color: #60a5fa;
          font-weight: 600;
          padding: 0.22rem 0.7rem;
          border-radius: 999px;
          background: rgba(59, 130, 246, 0.12);
          border: 1px solid rgba(59, 130, 246, 0.25);
        }

        .article-title {
          font-size: clamp(1.85rem, 4vw, 2.65rem);
          font-weight: 700;
          line-height: 1.2;
          color: #ffffff;
          margin: 0 0 1rem;
          letter-spacing: -0.02em;
        }

        .article-lead {
          font-size: 1.12rem;
          line-height: 1.75;
          color: rgba(255, 255, 255, 0.72);
          margin: 0;
        }

        .article-divider {
          height: 1px;
          margin: 2rem 0 2.25rem;
          background: linear-gradient(
            90deg,
            rgba(59, 130, 246, 0.45),
            rgba(255, 255, 255, 0.08),
            transparent
          );
        }

        .article-body {
          display: flex;
          flex-direction: column;
          gap: 2.25rem;
        }

        .article-h2 {
          font-size: 1.38rem;
          font-weight: 600;
          color: #ffffff;
          margin: 0 0 0.85rem;
        }

        .article-p {
          font-size: 1.06rem;
          line-height: 1.85;
          color: rgba(255, 255, 255, 0.78);
          margin: 0;
        }

        .article-list {
          margin: 1rem 0 0;
          padding-left: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
          color: rgba(255, 255, 255, 0.8);
          font-size: 1.03rem;
          line-height: 1.75;
        }

        .article-list li::marker {
          color: #3b82f6;
        }
      `}</style>
    </article>
  );
}
