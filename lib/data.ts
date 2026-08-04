export const personalInfo = {
  name: "Ethan Arun",
  title: "Computer Science Senior",
  tagline:
    "Building full-stack workflow software and AI-enabled tools that make real operations more traceable, efficient, and human.",
  email: "ethanarun41@gmail.com",
  phone: "248.805.4928",
  location: "Detroit, MI",
  linkedin: "https://www.linkedin.com/in/ethan-arun/",
  linkedinLabel: "linkedin.com/in/ethan-arun",
  resumeUrl: "/resume.pdf",
};

export const education = {
  school: "Kettering University — College of Engineering and Computer Science",
  location: "Flint, MI",
  degree: "Bachelor of Science in Computer Science",
  standing: "Senior III",
  deansList: "Dean's List 2023, 2025, 2026",
  gpa: "3.66 / 4.00",
  graduation: "Dec. 2026",
  availability: "Seeking full-time work starting Jan. 2027",
  concentration: "Artificial Intelligence",
  minor: "Innovation and Entrepreneurship",
};

export type ExperienceEntry = {
  company: string;
  location: string;
  role: string;
  dateRange: string;
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "PJ Wallbank Springs, Inc.",
    location: "Port Huron, MI",
    role: "Engineering Co-op — Software Team (2 Co-Op Rotations)",
    dateRange: "Jan. 2026 – Present",
    bullets: [
      "Architected and implemented full-stack manufacturing software, building database schemas, GraphQL APIs, and React interfaces to digitize quality inspection workflows and standardize production data management; leveraged LLM-assisted development (Claude Code/Codex) for faster debugging and refactoring.",
      "Partnered with cross-functional stakeholders to translate manufacturing requirements into software solutions, developing automation features, asset management systems, and audit capabilities that streamlined shop-floor operations and improved process traceability.",
      "Developed an AI maintenance troubleshooting agent that searches historical downtime, escalations, and internal knowledge sources to surface machine- and part-specific solutions, helping reduce troubleshooting time and unnecessary engineering escalations.",
      "Designed and built a real-time OEE dashboard using live machine API data to visualize availability, efficiency, quality, cycle-time performance, and historical shift trends, improving visibility into production losses and machine performance.",
      "Collaborated with engineering and maintenance stakeholders to assess implementation requirements, uncover gaps in maintenance resolution documentation, and define testing and adoption steps to improve the agent's reliability and long-term operational value.",
      "Created database structures and editable workflows for ideal cycle times, index rates, and performance targets, enabling accurate part-specific OEE calculations and faster comparison of trials, process changes, and historical production results.",
    ],
  },
  {
    company: "New Eagle, LLC",
    location: "Ann Arbor, MI",
    role: "Consulting Engineering Intern — Hardware & Applications Group (2 Co-Op Rotations)",
    dateRange: "Jul. 2024 – Mar. 2025",
    bullets: [
      "Enhanced JIRA Virtual Agent's capabilities by developing custom HTML/CSS scripts and integrating API endpoints, improving its access to internal knowledge bases and overall efficiency by 68%.",
      "Collaborated directly with 5+ customers to diagnose and resolve a variety of software and hardware-related issues, ensuring 100% satisfaction rate and system performance.",
      "Revised and expanded product documentation, including user manuals and demonstration materials, to improve clarity, usability, and onboarding for both new and existing clients.",
      "Collaborated with the US Army to quickly develop several tools and interfaces with Simulink, Raptor-CAL, and Raptor-DEV to assist with testing on new products and vehicles.",
    ],
  },
  {
    company: "BorgWarner, Inc.",
    location: "Auburn Hills, MI",
    role: "Software Development & Design Intern — PDS Team (4 Co-Op Rotations)",
    dateRange: "Jul. 2022 – Mar. 2024",
    bullets: [
      "Strengthened an existing sprint analyzer program by implementing multiple user interface updates, speeding up creation by 30% and making it user-friendly for engineers during project creation and analysis.",
      "Automated and organized extensive Excel spreadsheets to provide engineers with readily accessible, comprehensible data, maximizing utilization of team members' skills.",
      "Optimized efficiency of the board software build procedure by 20% by refining several Python scripts, allowing engineers to finish tasks rapidly.",
      "Gained a deep understanding of test benches and hardware systems, increasing their organization for ease of use.",
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  dateRange: string;
  status: string;
  stack: string[];
  description: string;
  bullets: string[];
  links: { label: string; url: string | null }[];
};

export const projects: Project[] = [
  {
    slug: "carve-app",
    name: "CARVE App",
    tagline: "AI-Powered Snowboarding Mobile App",
    dateRange: "Mar. 2026 – Present",
    status: "MVP in Progress",
    stack: ["Rork", "React Native", "Expo", "Supabase", "React Query", "Zustand"],
    description:
      "A full-stack mobile app for snowboarders that combines AI coaching, board shopping assistance, resort discovery, live weather data, and personalized user profiles into one platform.",
    bullets: [
      "Designed and built a full-stack mobile app for snowboarders, combining AI coaching, board shopping assistance, resort discovery, live weather data, and personalized user profiles into one platform.",
      "Integrated Supabase authentication/database, Open-Meteo weather APIs, React Query caching, Zustand state management, and AsyncStorage persistence to support login, profile customization, and live mountain condition data.",
      "Developing AI-powered coach and shopping assistant features using Rork's AI toolkit, with focus on continued expansion into community medals, mountain tracking, speed/elevation analytics, and ride history.",
    ],
    links: [
      { label: "Live Demo", url: null },
      { label: "GitHub", url: null },
    ],
  },
  {
    slug: "ai-fact-checking-extension",
    name: "AI Fact-Checking Browser Extension",
    tagline: "Chrome Extension",
    dateRange: "Oct. 2025 – Nov. 2025",
    status: "Completed",
    stack: ["JavaScript", "HTML/CSS", "Cloudflare Workers", "OpenAI API", "Tavily API"],
    description:
      "A Chrome extension that lets users highlight webpage text and generate AI-powered fact-checking responses with confidence scoring, rationale, and supporting sources.",
    bullets: [
      "Developed a Chrome extension that allows users to highlight webpage text and generate AI-powered fact-checking responses with confidence scoring, rationale, and supporting sources.",
      "Built a serverless backend using Cloudflare Workers, Tavily API, and OpenAI API to retrieve external evidence, analyze claims, and return structured results to the browser interface.",
    ],
    links: [
      { label: "Live Demo", url: null },
      { label: "GitHub", url: null },
    ],
  },
];

export type LeadershipEntry = {
  org: string;
  location: string;
  role: string;
  dateRange: string;
  bullets: string[];
};

export const leadership: LeadershipEntry[] = [
  {
    org: "Phi Delta Theta – Michigan Delta Chapter",
    location: "Flint, MI",
    role: "Vice President – Kettering University Cohort",
    dateRange: "Dec. 2025 – Present",
    bullets: [
      "Oversaw chapter officers and operations by pushing for a positive culture environment, monitoring progress, reinforcing accountability, and assisting with responsibilities to ensure chapter goals were met.",
      "Lead executive committee meetings to coordinate chapter operations, address ongoing issues, and support officer decision-making.",
      "Chair bylaw committee meetings and oversee revisions to active chapter bylaws to improve clarity and organizational effectiveness.",
    ],
  },
  {
    org: "DECA, Org",
    location: "Flint, MI",
    role: "President – Kettering University Cohort",
    dateRange: "Jun. 2024 – Jun. 2026",
    bullets: [
      "Conducted bi-weekly chapter meetings, organized practice roleplays, and mentored members to amplify communication and presentation skills, increasing national qualification rate by 60%.",
      "Achieved multiple 1st, 2nd, and 3rd place finishes at state-level and national-level competitions against 300+ competitors in business and marketing events.",
    ],
  },
  {
    org: "Dale Carnegie, Org",
    location: "Detroit, MI",
    role: "Graduate Assistant – Dale Carnegie Public Speaking Course",
    dateRange: "Oct. 2022 – Dec. 2023",
    bullets: [
      "Supervised facilitation of professional development sessions focused on leadership, communication, and interpersonal effectiveness for student participants.",
      "Provided individualized feedback and mentorship, helping peers apply Dale Carnegie principles in real-world academic and professional settings.",
    ],
  },
];

export const skills = {
  languages: ["Python", "Java", "C", "C#", "HTML", "CSS", "Simulink", "TypeScript", "JavaScript", "SQL"],
  tools: [
    "Microsoft Office",
    "Google Workspace",
    "Jupyter Notebook",
    "Git Extensions",
    "Atlassian",
    "JIRA",
    "Confluence",
    "Git",
    "Machine Learning",
    "Project Management",
    "Public Speaking",
    "Azure",
    "AI Agents",
    "RAG",
    "LLM Integration",
    "REST APIs",
    "Supabase",
    "React Native",
    "React Query",
    "UI/UX",
  ],
  certifications: [
    "Python For Data Science, AI, and Development",
    "AI Agents and Agentic AI with Python & Generative AI",
    "Project Management Skills For Life (PMI)",
  ],
};

export type Hobby = {
  name: string;
  blurb: string;
};

export const hobbies: Hobby[] = [
  { name: "Snowboarding", blurb: "Chasing fresh lines — and the inspiration behind the CARVE app." },
  { name: "Golf", blurb: "Working on a consistent swing, one round at a time." },
  { name: "Sim-Racing", blurb: "Precision, reflexes, and a healthy obsession with lap times." },
  { name: "Music Production", blurb: "Building tracks from scratch — a different kind of engineering." },
  { name: "Martial Arts", blurb: "Discipline and focus that carries over into everything else." },
  { name: "Rock Climbing", blurb: "Problem-solving, one hold at a time." },
  { name: "Working Out", blurb: "Consistency in the gym mirrors consistency in the codebase." },
  { name: "Video Games", blurb: "Strategy, competition, and unwinding after a long day of building." },
];
