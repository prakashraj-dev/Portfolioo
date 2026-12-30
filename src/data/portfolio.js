export const profile = {
  name: "Prakash Raj",
  email: "pr712906@gmail.com",
  github: "https://github.com/prakashraj-dev",
  linkedin: "https://www.linkedin.com/in/prakash-raj-695081282/",
  availability: "",
  about: "I'm a full stack developer with an MCA and a year of experience building telemedicine and HR software. I'm looking for full stack developer roles.",
  joining: "", // e.g. "Available to join immediately, based in Bengaluru"
};

export const projects = [
  { name: "NeuralVDB", link: "https://github.com/prakashraj-dev/NeuralVDB", demo: "",
    tags: ["C++17", "HNSW", "KD-Tree", "Ollama", "RAG", "REST API"],
    text: "A vector database built from scratch, with three search methods and a local LLM RAG pipeline.",
    highlight: "768-dimensional embeddings stored in HNSW, answered by a local model with no API keys." },
  { name: "Collaborative Code Editor", link: "https://github.com/prakashraj-dev/docker-aws", demo: "",
    tags: ["React", "Node.js", "Socket.IO", "Yjs", "Docker", "AWS EC2"],
    text: "Real-time multi-user editing with CRDT sync and Monaco Editor.",
    highlight: "A multi-stage Docker build packs the frontend and backend into one image." },
  { name: "Authentication System", link: "https://github.com/prakashraj-dev/yt-auth", demo: "",
    tags: ["Node.js", "Express", "MongoDB", "JWT", "OAuth2"],
    text: "Rate limiting, Google login and email OTP verification.",
    highlight: "Access and refresh token rotation with cookie-based tokens and SHA-256 hashing." },
];

export const experience = {
  company: "Factotum Global, Bengaluru",
  role: "Associate Software Engineer",
  work: [
    { name: "FactoHealth", tags: ["Flutter", "Agora", "Firebase", "REST API"],
      text: "A telemedicine platform for remote doctor-patient consultations.",
      details: [
        ["Mobile app", "Contributed to the FactoDoctor Flutter app, building patient management and appointment flows and connecting them to REST APIs."],
        ["Integrations", "Integrated Agora SDK for real-time video consultations, and Firebase for authentication, live data sync and secure storage of health records."],
      ] },
    { name: "FactoAtlas HRMS", tags: ["React", "Node.js", "PostgreSQL", "JWT", "AWS EC2", "S3", "Tailwind"],
      text: "An internal HR system for onboarding, attendance, leave management and role-based access control.",
      details: [
        ["Frontend", "Led the Employee Module with React, Vite and Tailwind CSS, covering employee profiles, job details, department hierarchy and document management."],
        ["Backend", "Built REST APIs with Node.js, Express and PostgreSQL, with JWT authentication and protected routes. Deployed on AWS EC2 with S3 for file storage."],
      ] },
  ],
};

export const skills = {
  Languages: ["JavaScript", "C++", "SQL", "Java (basics)", "Python (basics)"],
  Frontend: ["React", "Vite", "Tailwind CSS", "HTML", "CSS"],
  Backend: ["Node.js", "Express", "REST APIs", "JWT", "OAuth2", "Socket.IO"],
  Databases: ["PostgreSQL", "MongoDB", "MySQL"],
  Mobile: ["Flutter", "Dart", "Riverpod", "BLoC", "Provider", "Firebase"],
  "AI and tools": ["RAG", "Ollama", "Vector search", "Git", "Docker", "AWS", "Postman"],
};

export const education = "MCA, ABES Engineering College (AKTU), 2023–2025, 8.21 CGPA";