export const email = "tomarsaahil@gmail.com";
export const github = "https://github.com/SAAHIL-5";
export const linkedin = "https://www.linkedin.com/in/sahil-kumar-1a1a5332b/";
export const resume = "/Sahil_Kumar_Resume.pdf";
export const skills = [
  ["Languages", "JavaScript, TypeScript, Java, C++, SQL, HTML, CSS"],
  ["Frontend", "React, Next.js, Redux Toolkit, Angular, Tailwind CSS"],
  [
    "Backend & data",
    "Node.js, Express.js, REST APIs, WebSockets, PostgreSQL, MongoDB, Prisma",
  ],
  [
    "Tools & testing",
    "Git, GitHub, Postman, Jest, Supertest, Clerk, Inngest, Vercel, Railway",
  ],
];
export const projects = [
  {
    id: "task",
    title: "Team Task Manager",
    summary:
      "A shared workspace for assigning tasks, tracking priorities and discussing projects.",
    stack: ["React", "Redux Toolkit", "Express", "PostgreSQL", "Prisma"],
    demo: "https://team-task-manager-nine-lyart.vercel.app/",
    repo: github + "/Team-Task-Manager",
    detail: [
      "I designed the PostgreSQL schema around workspaces and member roles. Each project groups its tasks, and comments keep discussions attached to the work they concern.",
      "Redux Toolkit keeps changes to task status and priority consistent across views. Inngest processes Clerk events to sync accounts and workspaces. I deployed the React frontend on Vercel and the Express API on Railway.",
    ],
  },
  {
    id: "craft",
    title: "CraftIQ",
    summary:
      "Six AI tools for writing articles, generating images, editing photos and reviewing resumes.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Clerk"],
    demo: "https://craft-iq-delta.vercel.app/",
    repo: github + "/AI-SAAS-APP",
    detail: [
      "I built tools for writing articles, suggesting blog titles, generating images, removing backgrounds and objects, and reviewing resumes. Each tool is accessible from a single account.",
      "I integrated Clerk for sign-in and subscription billing. The Express backend tracks usage in PostgreSQL, limits free accounts to 10 uses and checks subscription access for premium tools.",
    ],
  },
  {
    id: "konnect",
    title: "Konnect",
    summary:
      "A social platform for sharing stories, connecting with friends and chatting in real time.",
    stack: ["React", "Node.js", "Express", "MongoDB", "ImageKit"],
    demo: "https://konnect-silk.vercel.app/",
    repo: github + "/Social-Media-App",
    detail: [
      "I built the React feed and Express APIs for posts, comments, stories and connection requests. People can follow one another and exchange messages in real time.",
      "I used MongoDB for social data and ImageKit for media uploads and delivery. Clerk handles authentication, and Inngest runs background tasks.",
    ],
  },
] as const;
export type Project = (typeof projects)[number];
