// Portfolio Data - Update these values with your own information

interface PersonalName {
  first: string;
  last: string;
}

export interface ResumeFiles {
  /** Served from /public. Opens in a new tab — browsers render PDF natively. */
  pdf: string;
  /** The editable Word document. Browsers cannot render .docx, so links download it. */
  docx: string;
}

export interface PersonalData {
  name: PersonalName;
  title: string;
  bio: string;
  shortBio: string;
  email: string;
  location: string;
  resume: ResumeFiles;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  link: string;
  images: string[];
  tags: string[];
}

export interface ExperienceEntry {
  id: number;
  company: string;
  role: string;
  type: string;
  date: string;
  /** Omitted where the resume does not state one; the row hides the separator. */
  location?: string;
  bullets: string[];
}

export interface Skill {
  number: string;
  title: string;
  description: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: "github" | "linkedin" | "email";
}

export const personalData: PersonalData = {
  name: {
    first: "Hakim",
    last: "Razak",
  },
  title: "Computer Science Student | Software Engineering Intern Candidate",
  bio: "Computer Science student at International Islamic University Malaysia (Network & Security, CGPA 3.68), seeking a six-month software engineering internship in Melaka or Kuala Lumpur from February 2027. Builds, debugs and deploys secure full-stack web applications with React/TypeScript, ASP.NET Core (C#) and Python FastAPI, backed by automated testing and CI/CD. Experienced in gathering client requirements, coordinating Agile sprints and teaching Git/GitHub to 40+ students.",
  shortBio: "Computer Science student at IIUM seeking a six-month software engineering internship from February 2027, building full-stack web applications with React/TypeScript, ASP.NET Core and FastAPI.",
  email: "abdulhakim0401@gmail.com",
  location: "Melaka & Kuala Lumpur, Malaysia",
  resume: {
    pdf: "/resume/abdul-hakim-resume.pdf",
    docx: "/resume/abdul-hakim-resume.docx",
  },
};

export const projectsData: Project[] = [
  {
    id: 4,
    title: "Senabayu – Homestay Booking System",
    description:
      "Built a booking REST API with EF Core and PostgreSQL, featuring JWT-secured admin endpoints, rate limiting and OpenAPI/Swagger docs, shipped to Azure Container Apps through GitHub Actions. The React/TypeScript front end and admin dashboard call it through a client generated from the OpenAPI spec and deploy on Cloudflare Pages.",
    link: "https://senabayu-demo.hakimrazak.com",
    images: ["/senabayu.png"],
    tags: ["ASP.NET Core", "C#", "EF Core", "PostgreSQL", "React", "TypeScript", "Docker", "Azure"],
  },
  {
    id: 5,
    title: "ForenScreen – Evidence Verification System",
    description:
      "Final year project: a web app and Chrome extension that register screenshots, then tell whether a later copy is original, re-saved or edited. A FastAPI pipeline shortlists candidates with perceptual hashing, then uses OpenCV ORB keypoints and a RANSAC homography to decide the verdict and map altered regions. An append-only, SHA-256 hash-chained chain of custody is enforced by a PostgreSQL trigger, with evidence hashes anchored on Ethereum Sepolia via a Solidity contract.",
    link: "https://github.com/kimchi11y/forenscreen-backend",
    images: ["/forenscreen.png"],
    tags: ["Python", "FastAPI", "PostgreSQL", "OpenCV", "Solidity", "React", "Tailwind CSS"],
  },
  {
    id: 3,
    title: "Places We've Been",
    description:
      "An open-source, self-hostable family travel scrapbook selected to showcase at JomLaunch 2026: an interactive D3 paper globe of family trips with journals and vlogs, running on Cloudflare Workers with D1 and R2. Private by design: sign-in is checked on every request and GPS is stripped from photos, while CI runs 220+ Vitest tests and Docker builds.",
    link: "https://places-weve-been-site.abdulhakim0401.workers.dev/",
    images: ["/places-weve-been.png"],
    tags: ["Astro", "React", "TypeScript", "D3", "Drizzle ORM", "Cloudflare Workers", "Docker", "Vitest"],
  },
  {
    id: 1,
    title: "Personal Portfolio & Blog",
    description:
      "This site: a Next.js and MDX portfolio and blog, served from Cloudflare Workers after migrating off a Docker/Nginx DigitalOcean VPS to cut hosting costs. CI runs linting, Vitest and Playwright tests.",
    link: "https://hakimrazak.com",
    images: ["/portfolio.png"],
    tags: ["Next.js", "TypeScript", "MDX", "Cloudflare Workers", "GitHub Actions", "Vitest", "Playwright"],
  },
  {
    id: 2,
    title: "University Engineering Internship Platform Prototype",
    description:
      "Contributed to an alternative web application prototype intended to improve the user experience of an existing university engineering internship platform, deployed for demonstration.",
    link: "https://eit-five.vercel.app",
    images: ["/eit.png"],
    tags: ["SvelteKit", "Svelte 5", "TypeScript", "MySQL", "Drizzle ORM", "Vercel"],
  },
];

export const experienceData: ExperienceEntry[] = [
  {
    id: 1,
    company: "DeTA Technologies",
    role: "Freelance Software Developer",
    type: "Project-Based",
    date: "May 2025 – Apr 2026",
    bullets: [
      "Project Coordination: Coordinated Agile sprints for two developers on a Laravel government web application, tracked feature progress, demonstrated builds to the client and gathered and documented change requirements.",
      "Web Development: Contributed to a SvelteKit prototype to modernise a university engineering internship platform, deployed for demonstration.",
      "Backend Troubleshooting: Set up and debugged issues in an ASP.NET Core Web API serving a Next.js application with active users.",
    ],
  },
  {
    id: 2,
    company: "Motion U",
    role: "Project Manager (Technical Programme) & Technical Operations Officer",
    type: "Club-Member",
    date: "Dec 2025 – Present",
    location: "International Islamic University Malaysia",
    bullets: [
      "Led planning of club technical initiatives across logistics and development teams; ran hands-on Git/GitHub and full-stack workshops for 40+ students.",
    ],
  },
];

export const skillsData: Skill[] = [
  {
    number: "01",
    title: "Languages",
    description: "TypeScript, JavaScript, C#, Python, SQL, Bash, PHP, Java, Dart",
  },
  {
    number: "02",
    title: "Frontend",
    description: "React, Next.js, Astro, SvelteKit, Vue, Tailwind CSS, HTML5, CSS3",
  },
  {
    number: "03",
    title: "Backend & APIs",
    description: "ASP.NET Core Web API, EF Core, FastAPI, SQLAlchemy, Node.js, Laravel, REST, OpenAPI",
  },
  {
    number: "04",
    title: "Databases",
    description: "PostgreSQL, MySQL, SQLite, Oracle Database",
  },
  {
    number: "05",
    title: "Testing & DevOps",
    description: "xUnit, Vitest, Playwright, Docker, GitHub Actions, Azure Container Apps, Cloudflare Pages/Workers, Linux, Git",
  },
  {
    number: "06",
    title: "Practices",
    description: "Object-Oriented Programming (OOP), Data Structures & Algorithms, API integration, SDLC, Agile/Scrum, technical documentation",
  },
  {
    number: "07",
    title: "Security & Networking",
    description: "JWT authentication, rate limiting, OIDC, CCNA coursework (routing, switching, network security)",
  },
];

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/kimchi11y",
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/hakim-razak-dev",
    icon: "linkedin",
  },
  {
    name: "Email",
    url: "mailto:abdulhakim0401@gmail.com",
    icon: "email",
  },
];
