"use client";
import Typewriter from "typewriter-effect";

export default function AboutPage() {
  const technicalSkills = [
    "Java",
    "JavaScript",
    "TypeScript",
    "Python",
    "HTML5",
    "CSS3",
    "React.js",
    "Next.js",
    "Redux",
    "Tailwind CSS",
    "Material-UI",
    "Node.js",
    "Express.js",
    "CS-fundamental",
    "System Design",
    "MongoDB",
    "MySQL",
    "PostgreSQL",
    "Firebase",
    "REST APIs",
    "API Integration",
    "Git",
    "GitHub",
    "Postman",
    "Visual Studio Code",
    "AWS",
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "DBMS Fundamentals",
    "Authentication & Authorization",
    "Problem Solving",
    "Responsive Web Development",
    "MERN Stack",
  ];

  return (
    <section
      id="about"
      className="contribution-section"
      style={{ marginTop: "-1rem", paddingTop: "1rem" }}
    >
      <div className="section-inner">
        <div className="section-heading fade-in-up">
          <h2 className="section-title">About Me</h2>
        </div>

        <div
          className="contribution-content fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          {/* Main About Card - Accent Bar + Square Photo */}
          <div
            className="contribution-card"
            style={{
              display: "flex",
              flexWrap: "wrap-reverse",
              gap: "3rem",
              alignItems: "center",
              background:
                "linear-gradient(145deg, rgba(30, 41, 59, 0.4) 0%, rgba(15, 23, 42, 0.4) 100%)",
              border: "1px solid rgba(255, 255, 255, 0.07)",
              borderRadius: "20px",
              padding: "2.5rem",
              backdropFilter: "blur(12px)",
            }}
          >
            <div
              style={{
                flex: "1 1 460px",
                borderLeft: "3px solid #3b82f6",
                paddingLeft: "1.75rem",
              }}
            >
              <span
                style={{
                  fontSize: "0.82rem",
                  fontWeight: "600",
                  letterSpacing: "0.14em",
                  color: "#60a5fa",
                  textTransform: "uppercase",
                }}
              >
                Jisu Kumar
              </span>

              <h3
                style={{
                  fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                  fontWeight: "700",
                  color: "#ffffff",
                  lineHeight: "1.3",
                  margin: "0.6rem 0 1.2rem",
                }}
              >
                I build backends that
                <span
                  style={{
                    color: "#3b82f6",
                    display: "block",
                    minHeight: "1.35em",
                  }}
                >
                  <Typewriter
                    options={{
                      strings: [
                        "survive the load.",
                        "scale when needed.",
                        "keep state consistent.",
                      ],
                      autoStart: true,
                      loop: true,
                      delay: 75,
                      deleteSpeed: 45,
                      pauseFor: 1800,
                    }}
                  />
                </span>
              </h3>

              <p
                className="hero-desc"
                style={{
                  fontSize: "1.1rem",
                  lineHeight: "1.8",
                  color: "rgba(255, 255, 255, 0.72)",
                  margin: 0,
                }}
              >
                Full-stack developer and open-source contributor focused on
                real-world problems, clean code, and building products people
                can rely on.
              </p>
            </div>

            <div
              style={{
                flex: "0 0 auto",
                maxWidth: "100%",
                margin: "0 auto",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: -12,
                  background:
                    "linear-gradient(135deg, rgba(59,130,246,0.35), rgba(139,92,246,0.25))",
                  filter: "blur(28px)",
                  borderRadius: "28px",
                  zIndex: 0,
                }}
              />
              <img
                src="https://res.cloudinary.com/dgy7w5mo5/image/upload/v1787813652/WhatsApp_Image_20212.56.35_AM_sjlp4x.jpg"
                alt="Jisu Kumar"
                style={{
                  position: "relative",
                  zIndex: 1,
                  width: "260px",
                  height: "280px",
                  borderRadius: "22px",
                  objectFit: "cover",
                  border: "1px solid rgba(255, 255, 255, 0.16)",
                }}
              />
            </div>
          </div>

          {/* Technical Skills Section */}
          <div style={{ marginTop: "4.5rem", paddingBottom: "2rem" }}>
            <h2
              className="section-title"
              style={{
                fontSize: "2rem",
                textAlign: "left",
                marginBottom: "2.5rem",
              }}
            >
              Technical Skills
            </h2>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.85rem",
                justifyContent: "center",
                maxWidth: "900px",
                margin: "0 auto",
              }}
            >
              {technicalSkills.map((skill, index) => (
                <div
                  key={index}
                  className="floating-skill-pill"
                  style={{
                    padding: "0.65rem 1.4rem",
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    borderRadius: "50px",
                    color: "rgba(255, 255, 255, 0.85)",
                    fontSize: "0.95rem",
                    fontWeight: "500",
                    transition:
                      "background 0.3s ease, border-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease",
                    cursor: "default",
                    animation: `autoFloat ${2.5 + (index % 4) * 0.5}s ease-in-out infinite`,
                    animationDelay: `${(index % 5) * 0.3}s`,
                  }}
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes autoFloat {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
          100% { transform: translateY(0px); }
        }
        .floating-skill-pill:hover {
          background: rgba(59, 130, 246, 0.15) !important;
          color: #ffffff !important;
          border-color: rgba(59, 130, 246, 0.5) !important;
          box-shadow: 0 6px 15px rgba(59, 130, 246, 0.3) !important;
        }
      `}</style>
    </section>
  );
}
