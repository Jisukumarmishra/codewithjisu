// Shared by the projects list and detail pages. Next.js does not allow extra exports from page files.
export const FALLBACK_PROJECTS = [
  {
    _id: "p1",
    title: "DevTinder – Developer Networking Platform",
    description:
      "A full-stack application for developers to connect, network, and match based on tech stacks and interests.",
    imageUrl: "/projects/DevTinder.png",
    technologies: ["MongoDB", "Express", "React", "Node.js"],
    status: "Live",
    githubUrl: "https://github.com/Jisukumarmishra/DevTinder-Web",
    liveUrl: "https://devtinder.jisukumar.in",
    accentColor: "#ec4899",
  },
  {
    _id: "p2",
    title: "Memories – Social Media Events Platform",
    description:
      "A full-stack social platform allowing users to create, like, edit, and share beautiful life events and memories.",
    imageUrl: "/projects/memories.png",
    technologies: ["MongoDB", "Express", "React", "Node.js"],
    status: "Live",
    githubUrl: "https://github.com/Jisukumarmishra/Memories",
    liveUrl: null,
    accentColor: "#0ea5e9",
  },
  {
    _id: "p3",
    title: "NetflixGPT – AI-Powered Recommendation App",
    description:
      "An AI-integrated content recommendation platform built with React and Redux for robust state management.",
    imageUrl: "/projects/NetFlixGpt.png",
    technologies: ["React", "Redux", "Tailwind CSS", "AI/ML APIs"],
    status: "Live",
    githubUrl: "https://github.com/Jisukumarmishra/Netflix-Gpt",
    liveUrl: "https://netflixgpt.jisukumar.in/",
    accentColor: "#e50914",
  },
];
