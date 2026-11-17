import type { Certification, LinkItem, Project, TimelineItem } from "@/types/profile";

export const profile = {
  name: "Harshit Mishra",
  role: "MERN Stack Developer",
  headline: "BCA Student passionate about building full-stack web apps with MongoDB, Express, React & Node.js.",
  location: "Lucknow, Uttar Pradesh, India",
  email: "harshitmis9091@gmail.com",
  linkedin: "https://www.linkedin.com/in/harshit-mishra-a9a8b6364/",
  github: "https://github.com/Harshitbro-ctrlv",
  leetcode: "https://leetcode.com/u/mish123_harshit/",
  resume: "/resume.pdf",
  avatar: "/profile.jpeg",
  about:
    "I'm a BCA student at National PG College, Lucknow, learning MERN Stack development and building real-world full-stack web applications. I enjoy combining frontend polish with solid backend logic — crafting apps that are fast, responsive, and clean.",
  college: "National PG College, Lucknow",
  degree: "Bachelor of Computer Applications (BCA)",
  note: ""
};

export const socialLinks: LinkItem[] = [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
  { label: "LeetCode", href: profile.leetcode }
];

export const experience: TimelineItem[] = [
  {
    title: "Web Development Intern",
    organization: "Kodbud",
    period: "2025 - 2025",
    description:
      "Working as a web development intern, building and maintaining web applications using JavaScript and modern frontend technologies. Collaborating with the team to deliver clean, responsive UI components.",
    tags: ["JavaScript", "React", "Frontend Development"]
  },
  {
    title: "MERN Stack Learner",
    organization: "Self-Directed / Personal Projects",
    period: "2024 - Present",
    description:
      "Actively learning and building MERN stack applications — from REST API design with Express and MongoDB, to building full React frontends with state management and authentication flows.",
    tags: ["MongoDB", "Express.js", "React", "Node.js"]
  }
];

export const education: TimelineItem[] = [
  {
    title: "Bachelor of Computer Applications (BCA)",
    organization: "National PG College, Lucknow",
    period: "2024 - Present",
    description:
      "Studying core computer science subjects including programming, data structures, web development, databases, and software engineering principles.",
    tags: [
      "Full Stack Development",
      "DSA",
      "Python",
      "Javascript",
      "React",
      "Node.js",
      "MongoDB",
      "Express.js",
      "C/C++",
      "JAVA",
      "C#",
      "Software Engineering",
      "Software Testing"
    ]
  },
  {
    title: "Affiliated with Edunet Foundation",
    organization: "Edunet Foundation",
    period: "2024",
    description:
      "Participated in Edunet Foundation programs focused on emerging technologies including AI, Blockchain, and industry-ready development skills.",
    tags: ["AI", "Machine Learning", "CNN", "Industry Skills"]
  }
];

export const projects: Project[] = [
  {
    slug: "portfolio-website",
    title: "My Portfolio Website",
    description:
      "This site. A scroll-driven 270-frame canvas sequence in the hero, an editorial layout, a designed light and dark mode, and a validated contact route — built on the Next.js App Router.",
    image: "/projects_Images/Harshit_Portfolio.png",
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Framer Motion", "Canvas 2D"],
    github: "https://github.com/Harshitbro-ctrlv/My-Portfolio---Next-Js",
    demo: "https://harshit-mishra-delta.vercel.app"
  },
  {
    slug: "pulse-music-app",
    title: "Pulse — Simple Music App",
    description:
      "A music streaming app split into two deployables: an Express and MongoDB API with listener/artist auth and ImageKit-backed uploads, and a React and Vite client with its own audio player.",
    image: "/projects_Images/Pulse.png",
    technologies: ["React", "Vite", "Express", "MongoDB", "Mongoose", "ImageKit"],
    github: "https://github.com/Harshitbro-ctrlv/Simple_Music_WebApp",
    demo: "https://frontend-chi-beryl-91.vercel.app"
  },
  {
    slug: "vega-code-explainer",
    title: "React Code Explainer — powered by Groq",
    description:
      "Vega: paste a snippet, choose a depth, get a structured explanation back. React on the front, an Express proxy holding the Groq key on the back, so it never reaches the browser.",
    image: "/projects_Images/Vega_Code.png",
    technologies: ["React", "Vite", "Express", "Groq API", "Llama 3.3 70B"],
    github: "https://github.com/Harshitbro-ctrlv/Vega-Code",
    demo: "https://vega-code.onrender.com"
  }
];

/**
 * Certifications, as recorded on the profile.
 *
 * `skills` is the subject the certificate itself names — nothing inferred
 * beyond it. `credentialId`, `url` and `image` are deliberately absent: no
 * credential IDs, verification links or certificate scans were available for
 * these, and the certificates page states that rather than filling the gap
 * with placeholder artwork. Drop a real scan into `public/certificates/` and
 * set `image` + `imageAlt` and the card picks it up with no other change.
 */
export const certifications: Certification[] = [
  {
    title: "Generative AI and ChatGPT",
    issuer: "GeeksforGeeks",
    period: "May 2025",
    skills: ["Generative AI", "ChatGPT"]
  },
  {
    title: "Introduction to Blockchain Technology and Application",
    issuer: "National PG College",
    period: "Nov 2025",
    skills: ["Blockchain"]
  },
  {
    title: "JavaScript Fundamentals",
    issuer: "Kodbud — Web Development Internship",
    period: "2024",
    skills: ["JavaScript"]
  },
  {
    title: "Python Programming",
    issuer: "National PG College",
    period: "2024",
    skills: ["Python"]
  }
];

/* Last-known snapshot, rendered on the server and while `/api/leetcode` is in
   flight. The live route is the source of truth — see `components/sections/leetcode.tsx`. */
export const leetcodeStats = {
  username: "mish123_harshit",
  profileUrl: "https://leetcode.com/u/mish123_harshit/",
  totalSolved: 26,
  easy: 16,
  medium: 9,
  hard: 1,
  totalEasy: 951,
  totalMedium: 2077,
  totalHard: 949,
  activeDays: 16,
  maxStreak: 3,
  rank: "3,720,062",
  recentProblems: [
    "Remove All Adjacent Duplicates In String",
    "Permutation in String",
    "Remove All Occurrences of a Substring",
    "Valid Palindrome"
  ]
};
