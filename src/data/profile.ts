export type ProfileLinkLabel = "LinkedIn" | "GitHub" | "Google Scholar";

export const profile = {
  name: "Maria Krizea",
  role: "Front-End Developer",
  location: "Athens, Greece",
  email: "mariakrizea@gmail.com",
  phone: "+306984366469",
  phoneDisplay: "+30 698 436 6469",
  summary: [
    "Front-End Developer specializing in React, Next.js, and TypeScript. Experienced in building scalable, responsive web applications and translating product requirements into intuitive, high-quality user experiences.",
    "Strong understanding of front-end architecture and best practices, with a focus on maintainability, performance, and code quality. Effective collaborator with experience working in cross-functional teams.",
    "Currently expanding my expertise into backend development, with a focus on server-side technologies, API development, and databases.",
  ],
  expertise: [
    "Collaboration & teamwork",
    "Ability to learn quickly",
    "Problem solving",
    "Adaptability",
  ],
  languages: [
    { name: "Greek", level: "Native" },
    { name: "English", level: "Proficient" },
  ],
  experience: [
    {
      role: "Front-End Developer",
      organization: "Datawise Data Engineering LLC",
      dates: "Apr 2022 — Present",
      points: [
        "Develop, enhance, and maintain scalable web applications using React, TypeScript, and Next.js.",
        "Contribute to application modernization through framework migrations and technology upgrades.",
        "Contribute to architectural decisions and implement reusable solutions following software architecture principles and front-end best practices.",
        "Build responsive and adaptive user interfaces, translating product and design requirements into high-quality user experiences.",
        "Integrate REST APIs and manage application state and server-side data.",
        "Collaborate with designers, back-end engineers, and product teams to deliver new features and improvements.",
      ],
      products: [
        {
          name: "Kronos",
          domain: "Cybersecurity",
          summary: "SOC operations and threat monitoring.",
        },
        {
          name: "Schumacher",
          domain: "E-commerce",
          summary: "Fabrics, furniture, and decorative products.",
        },
        {
          name: "Digink",
          domain: "Document management",
          summary: "Digital signatures and approval workflows.",
        },
        {
          name: "Repox",
          domain: "Headless CMS",
          summary: "Managing, storing, and preserving digital assets.",
        },
      ],
    },
    {
      role: "Research Associate",
      organization:
        "Special Account of Funds and Research of the University of Patras",
      dates: "Jan 2022 — Jul 2022",
      points: [
        "Contributed to the development of embedded systems in C for energy monitoring and optimization solutions as part of the TwinErgy project.",
      ],
    },
    {
      role: "Scientific Collaborator",
      organization:
        "Industrial Systems Institute (ISI) — “Athena” Research Center",
      dates: "Sept 2018 — Jun 2022",
      points: [
        "Developed embedded software in C for IntelTriage, a smart healthcare system that monitors patients’ vital signs and location through wearable devices.",
      ],
    },
  ],
  education: {
    degree: "MSc in Electrical and Computer Engineering",
    school: "University of Patras",
    dates: "Sept 2012 — Dec 2017",
    grade: "7.85/10",
    thesis:
      "Developed a Fuzzy Inference System using Java and MATLAB to process patient vital signs and evaluate health status.",
    thesisGrade: "10/10",
  },
  skills: [
    {
      title: "Languages & core",
      items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
    },
    {
      title: "Frontend",
      items: [
        "React (Hooks)",
        "Next.js",
        "App Router",
        "React Router",
        "Responsive design",
      ],
    },
    {
      title: "State & data",
      items: [
        "Zustand",
        "Redux",
        "Context API",
        "TanStack Query",
        "REST APIs",
        "Axios",
      ],
    },
    {
      title: "UI & styling",
      items: [
        "Material UI",
        "Tailwind CSS",
        "shadcn/ui",
        "Mantine",
        "Bootstrap",
      ],
    },
    {
      title: "Architecture",
      items: [
        "Clean Architecture",
        "Design principles",
        "Functional programming",
        "Reactive programming",
        "Reusable components",
      ],
    },
    {
      title: "Testing & quality",
      items: ["Cypress", "Code reviews", "Debugging"],
    },
    {
      title: "Tools & workflow",
      items: ["Git", "GitHub", "Cursor", "Vite", "npm", "Bun", "Jira"],
    },
  ],
  links: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/maria-krizea/",
      display: "linkedin.com/in/maria-krizea",
    },
    {
      label: "GitHub",
      href: "https://github.com/mkrizea",
      display: "github.com/mkrizea",
    },
    {
      label: "Google Scholar",
      href: "https://scholar.google.com/citations?user=KBcpgHcAAAAJ",
      display: "scholar.google.com",
    },
  ] satisfies { label: ProfileLinkLabel; href: string; display: string }[],
};
