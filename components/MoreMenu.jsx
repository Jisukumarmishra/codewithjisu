"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";

export default function MoreMenu() {
  const [open, setOpen] = useState(false);
  const [isLight, setIsLight] = useState(false);
  const menuRef = useRef(null);

  // Load saved theme
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light") {
      setIsLight(true);
      document.documentElement.classList.add("light-mode");
    }
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function toggleTheme() {
    const next = !isLight;
    setIsLight(next);
    if (next) {
      document.documentElement.classList.add("light-mode");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light-mode");
      localStorage.setItem("theme", "dark");
    }
  }

  return (
    <div ref={menuRef} className="floating-menu-wrap my-2 -mx-20">
      {/* Top-Right Chevron Trigger Button */}
      <button
        cla
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`floating-trigger ${open ? "is-open" : ""}`}
        aria-label="Open quick menu"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {/* Dropdown Options (Opens Downward) */}
      {open && (
        <div className="floating-popup">
          <Link
            href="/beliefs"
            className="popup-item"
            onClick={() => setOpen(false)}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span>Things I Believe</span>
          </Link>

          <Link
            href="/writing"
            className="popup-item"
            onClick={() => setOpen(false)}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            <span>Writing</span>
          </Link>

          <div className="popup-divider" />

          <button type="button" onClick={toggleTheme} className="popup-item">
            {isLight ? (
              <>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
                <span>Dark Mode</span>
              </>
            ) : (
              <>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
                <span>Light Mode</span>
              </>
            )}
          </button>
        </div>
      )}

      <style jsx>{`
        .floating-menu-wrap {
          position: fixed;
          top: 1.15rem;
          right: 10.5rem;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.65rem;
        }

        @media (min-width: 769px) and (max-width: 1024px),
          (min-width: 769px) and (pointer: coarse) {
          .floating-menu-wrap {
            /* Keep the trigger in the gutter outside the 72rem navbar. */
            margin-right: 0;
            right: clamp(0.75rem, 50vw - 39.5rem, 5.5rem);
          }
        }

        .floating-trigger {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          background: rgba(20, 24, 34, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.14);
          backdrop-filter: blur(12px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .floating-trigger:hover {
          border-color: rgba(96, 165, 250, 0.6);
          color: #60a5fa;
          transform: translateY(1px);
        }

        .floating-trigger svg {
          transition: transform 0.25s ease;
        }

        .floating-trigger.is-open svg {
          transform: rotate(180deg);
        }

        .floating-popup {
          min-width: 215px;
          padding: 0.5rem;
          border-radius: 16px;
          background: rgba(18, 22, 32, 0.94);
          border: 1px solid rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(16px);
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.55);
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          animation: popDown 0.18s ease-out;
        }

        .floating-popup :global(.popup-item) {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.65rem 0.9rem;
          border-radius: 10px;
          font-size: 0.94rem;
          font-weight: 500;
          color: #e4e4e7;
          background: transparent;
          border: none;
          text-decoration: none;
          white-space: nowrap;
          cursor: pointer;
          text-align: left;
          box-sizing: border-box;
          transition: all 0.18s ease;
        }

        .floating-popup :global(.popup-item svg) {
          flex-shrink: 0;
        }

        .floating-popup :global(.popup-item:hover) {
          background: rgba(59, 130, 246, 0.16);
          color: #60a5fa;
        }

        .popup-divider {
          height: 1px;
          margin: 0.3rem 0.45rem;
          background: rgba(255, 255, 255, 0.08);
        }

        @keyframes popDown {
          from {
            opacity: 0;
            transform: translateY(-8px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}
