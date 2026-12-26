export const personalData = {
  name: "Qadees Asghar",
  title: "Software Engineering Student & Full Stack Developer",
  cvUrl: "/Qadees_Asghar_CV.pdf",
  cvFileName: "Qadees_Asghar_CV.pdf",
  taglines: [
    "Developing ASP.NET Core MVC Web Applications",
    "Building C# & .NET Desktop Systems",
    "Practicing Data structures and algorithms",
    "Designing Normalized Relational Databases",
  ],
  bio: "Software Engineering student at UET Lahore building full-stack web applications and structured desktop software. Experienced with C#/.NET, ASP.NET Core MVC, Python, and relational databases, with an active focus on Data Structures and Algorithms after establishing core OOP foundations.",
  location: "Lahore, Pakistan",
  university: "University of Engineering & Technology (UET) Lahore",
  department: "Department of Computer Science",
  degree: "Bachelor of Science in Software Engineering",
  batch: "2025 – 2029 (Batch 2025)",
  emails: {
    primary: "theqadees@gmail.com",
    secondary: "qadeesasghar404@gmail.com",
  },
  socials: {
    github: "https://github.com/Qadees-Asghar",
    linkedin: "https://www.linkedin.com/in/qadees-asghar-734307316",
    emailPrimary: "mailto:theqadees@gmail.com",
    emailSecondary: "mailto:qadeesasghar404@gmail.com",
  },
  stats: [
    { label: "Projects Built", value: "5+" },
    { label: "Core Stack", value: "C# / .NET" },
    { label: "UET SE Batch", value: "2025–29" },
    { label: "Current Focus", value: "DSA & SQL" },
  ],
};

export const educationData = {
  university: "University of Engineering & Technology (UET), Lahore",
  degree: "Bachelor of Science in Software Engineering",
  department: "Department of Computer Science",
  years: "2025 – 2029",
  location: "Lahore, Pakistan",
  summary:
    "Started with an early emphasis on Object-Oriented Programming and relational database systems, and now focused on software architecture, and C#/.NET engineering.",
  courses: [
    "Object-oriented programming",
    "Data structures and algorithms",
    "Database management",
    "Full-stack development",
    "Software architecture and design patterns",
    "Operating systems and multithreading",
    "Software testing and quality assurance",
    "Web application development",
  ],
};

export const projectsData = [
  {
    id: "servigo-2",
    image: "/projects/servigo-2.webp",
    title: "SERVIGO 2.0 Web Platform",
    category: "Web",
    badge: "ASP.NET Core MVC",
    status: "Completed",
    summary:
      "A web app that books home services, with separate portals for customers, providers and admins.",
    description:
      "SERVIGO 2.0 moves the SERVIGO desktop app to the web with ASP.NET Core MVC and Razor Views. It has role-based portals, cookie authentication, a booking workflow and a data access layer on SQLite.",
    tech: ["ASP.NET Core MVC", "C#", "SQLite", "Razor Views", "Claims Auth", "Bootstrap"],
    highlights: ["Separate portals for customers, providers and administrators", "Data access layer that keeps database logic out of the controllers", "Cookie and claims-based authentication", "Booking workflow with status tracking"],
    github: "https://github.com/Qadees-Asghar/SERVIGO-2.0",
    icon: "Globe",
  },
  {
    id: "smart-keyboard",
    image: "/projects/smart-keyboard.webp",
    title: "Smart Keyboard",
    category: "Desktop",
    badge: "C# / Algorithms",
    status: "Completed",
    summary:
      "A Windows typing assistant that completes words, fixes typos and predicts the next word.",
    description:
      "Smart Keyboard is a semester project written in C#. Its Trie, Max Heap, BK Tree and edit distance are written by hand. It works in its own editor and across other Windows apps.",
    tech: ["C#", "Trie", "BK Tree", "Max Heap", "Levenshtein", "Windows"],
    highlights: ["Hand-written Trie, Max Heap, BK Tree and Levenshtein distance", "98,000-word dictionary and 271,000 word pairs", "Suggestions that adapt to the way you type", "Editor mode and system-wide mode"],
    github: "https://github.com/Qadees-Asghar/smart-keyboard",
    icon: "Cpu",
  },
  {
    id: "servigo-1",
    image: "/projects/servigo-1.webp",
    title: "SERVIGO 1.0 Desktop Platform",
    category: "Desktop",
    badge: "C# WinForms / SQL",
    status: "Completed",
    summary:
      "A Windows desktop app that books and manages home services on SQL Server.",
    description:
      "SERVIGO 1.0 is built in three layers: Windows Forms, data access objects and a normalized SQL Server database. It includes password hashing, sessions and provider analytics.",
    tech: ["C#", "Windows Forms", "SQL Server", "ADO.NET", "BCrypt", "Three layers"],
    highlights: ["Three-layer architecture", "Normalized schema with audit logs and triggers", "BCrypt password hashing and parameterized queries", "Ratings, reviews and provider summaries"],
    github: "https://github.com/Qadees-Asghar/SERVIGO",
    icon: "Monitor",
  },
  {
    id: "linquora-cli",
    image: "/projects/linquora-cli.webp",
    title: "Linquora 2.0 Hospital System",
    category: "Python",
    badge: "Python CLI",
    status: "Active",
    summary:
      "A command-line system that manages a hospital’s patients, doctors, appointments and rooms.",
    description:
      "Linquora 2.0 is a menu-driven Python program. It stores records in plain text files and enforces room capacity.",
    tech: ["Python 3.x", "File I/O", "Modular CLI", "Flat-File DB"],
    highlights: ["Room capacity limits", "Rooms released when a patient record is removed", "Plain text storage with no database setup", "Menu-driven workflow for hospital staff"],
    github: "https://github.com/Qadees-Asghar/Linquora2.0",
    icon: "Terminal",
  },
  {
    id: "linquora-web",
    image: "/projects/linquora-web.webp",
    title: "Linquora Web Portal",
    category: "Web",
    badge: "HTML & CSS",
    status: "Completed",
    summary:
      "A responsive hospital website that presents departments, doctors and patient pages.",
    description:
      "Linquora Web is a static website built with HTML and CSS. It has department cards, staff directories and separate entry points for patients and doctors.",
    tech: ["HTML5", "CSS3"],
    highlights: ["Semantic HTML5 and responsive CSS3", "Separate pages for patients and doctors", "Department and consultation sections"],
    github: "https://github.com/Qadees-Asghar/Linquora",
    icon: "Layout",
  },
  {
    id: "syncguard",
    image: "/projects/syncguard.webp",
    title: "SyncGuard",
    category: "Web",
    badge: "Hackathon",
    status: "Completed",
    summary: "A sync service that detects and resolves conflicting edits from devices that work offline.",
    description: "I built SyncGuard for the Cloud Forge AI Hackathon 2026 at UET Lahore. It versions every record, resolves conflicts with a documented strategy and keeps a full audit history.",
    tech: ["TypeScript", "Express", "PostgreSQL", "Docker"],
    highlights: ["Version check on every write", "Three-way field merge for conflicts", "Pull-based sync for changes since the last visit", "Automated tests against a real PostgreSQL database"],
    github: "https://github.com/Qadees-Asghar/hackathon",
    icon: "Globe",
  },
  {
    id: "healthcare-network",
    image: "/projects/healthcare-network.webp",
    title: "Healthcare Network",
    category: "Networking",
    badge: "Cisco and Python",
    status: "Completed",
    summary: "A simulated hospital network in Cisco Packet Tracer with a Python file transfer app over TCP.",
    description: "A Computer Networks lab project. The first part designs a two-site hospital network. The second part transfers files between devices on the same network using Python sockets.",
    tech: ["Packet Tracer", "Python", "TCP"],
    highlights: ["VLANs, OSPF and BGP routing", "DHCP and DNS services", "Full router and switch configurations", "File transfer client and server"],
    github: "https://github.com/Qadees-Asghar/computer-network",
    icon: "Monitor",
  },
  {
    id: "chess-app",
    image: "/projects/chess-app.webp",
    title: "Chess App",
    category: "Web",
    badge: "React",
    status: "In progress",
    summary: "A chess game that plays against the Stockfish engine or another player online.",
    description: "Chess App is built with React and TypeScript. It uses Stockfish for computer play, Supabase for online games and Tauri for a desktop build.",
    tech: ["React", "TypeScript", "Supabase", "Tauri"],
    highlights: ["Play against the Stockfish engine", "Online games with a lobby", "Sign-in for players", "Web and desktop builds"],
    github: "https://github.com/Qadees-Asghar/chess-app",
    icon: "Layout",
  },
];

export const skillsMatrix = [
  {
    category: "Languages",
    skills: ["C# / .NET", "SQL", "Python", "JavaScript", "HTML5 / CSS3"],
  },
  {
    category: "Frameworks and data",
    skills: ["ASP.NET Core MVC", "Windows Forms", "ADO.NET", "SQL Server", "SQLite"],
  },
  {
    category: "Core concepts",
    skills: ["Full-stack development", "Object-oriented design", "Data structures and algorithms", "Three-layer architecture", "Database management"],
  },
  {
    category: "Developer tools",
    skills: ["Git and GitHub", "Visual Studio", "VS Code"],
  },
  {
    category: "Deployment",
    skills: ["Docker", "Vercel", "Render", "Sandboxes", "Supabase", "Railway"],
  },
  {
    category: "AI tools",
    skills: ["Claude Code", "Gemini", "Google AI Studio", "Antigravity", "Grok", "Kiro", "Codex", "Lovable", "Replit"],
  },
];

export const certificatesData = [
  { title: "Cloud Forge AI Hackathon '26", issuer: "AWS Student Builder Group, UET Lahore", date: "Participation, 2026", image: "/certificates/cloud-forge-hackathon.webp", width: 1337, height: 953 },
  { title: "Google AI Studio Workshop", issuer: "Google Developer Groups on Campus, UET Lahore", date: "December 2026", image: "/certificates/google-ai-studio.webp", width: 1400, height: 990 },
  { title: "Introduction to CSS", issuer: "Simplilearn SkillUp", date: "January 2026", image: "/certificates/intro-to-css.webp", width: 1041, height: 734 },
];
