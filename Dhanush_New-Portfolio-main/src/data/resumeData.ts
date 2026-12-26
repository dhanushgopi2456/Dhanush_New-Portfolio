export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'aiml' | 'devops' | 'language';
  level: number;
  icon: string;
  description: string;
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  category: string;
  description: string;
  spokenSummary?: string;
  bulletPoints: string[];
  techStack: string[];
  repoUrl: string;
  demoUrl?: string;
  demoLabel?: string;
  featured: boolean;
  image: string;
  mockType: 'ecommerce' | 'kanban' | 'yolo' | 'grader' | 'route';
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  type?: string;
  bullets: string[];
  tech: string[];
}

export interface Education {
  institution: string;
  location: string;
  degree: string;
  score: string;
  period: string;
  favoriteCourses: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  badgeCode: string;
  iconName: string;
  verifyUrl: string;
  githubCertUrl: string;
  skillsValidated: string[];
}

export interface CodingProfile {
  id: string;
  platform: string;
  username: string;
  profileUrl: string;
  solvedCount: string;
  ratingOrRank: string;
  badge: string;
  color: string;
  iconName: string;
  highlights: string[];
}

export interface Achievement {
  title: string;
  organization: string;
  period: string;
  description: string;
  tag: string;
  details?: string[];
}

export const RESUME_DATA = {
  personal: {
    name: "Dhanush Gopi Kavala",
    shortName: "Dhanush",
    role: "Full Stack & GenAI Engineer",
    subRole: "React, Next.js, TypeScript, Python & RAG Pipelines",
    email: "gopidhanush615@gmail.com",
    phone: "+91-6281716735",
    location: "Bengaluru, India (Open to India / Remote)",
    github: "https://github.com/dhanushgopi2456",
    linkedin: "https://www.linkedin.com/in/dhanush-gopi-kavala",
    portfolio: "https://dhanush-new-portfolio.vercel.app",
    careerObjective:
      "I build full-stack web applications, clean UI systems, and GenAI/RAG pipelines using React, Next.js, TypeScript, and Python.",
    summary:
      "B.Tech Computer Science graduate (9.04 CGPA) building full-stack web applications, structured REST APIs, and applied GenAI systems. Most of my work sits across React, Next.js, TypeScript, Node.js, and Python—shipping modular frontends, schema-validated backends, and RAG/agent workflows backed by strong DSA fundamentals (900+ problems solved).",
    stats: [
      { label: "B.Tech CGPA", value: "9.04", sub: "Sri Vasavi Engineering College" },
      { label: "Problems solved", value: "900+", sub: "LeetCode, GFG, Code360" },
      { label: "Certifications", value: "6", sub: "Salesforce, ServiceNow, Oracle, Azure" },
      { label: "Research paper", value: "AIDE-2024", sub: "YOLOv9 object detection" }
    ]
  },

  codingProfiles: [
    {
      id: "leetcode",
      platform: "LeetCode",
      username: "Dhanush_Gopi",
      profileUrl: "https://leetcode.com/u/Dhanush_Gopi/",
      solvedCount: "500+",
      ratingOrRank: "1550+ contest rating",
      badge: "50+ days streak",
      color: "from-amber-500 to-orange-600",
      iconName: "Code2",
      highlights: [
        "DSA solutions in Java and C++",
        "Arrays, trees, graphs, dynamic programming",
        "Top 20% in weekly contests"
      ]
    },
    {
      id: "gfg",
      platform: "GeeksforGeeks",
      username: "gopidhan1xwf",
      profileUrl: "https://www.geeksforgeeks.org/profile/gopidhan1xwf",
      solvedCount: "250+",
      ratingOrRank: "680+ coding score",
      badge: "Problem of the Day",
      color: "from-emerald-500 to-green-600",
      iconName: "Binary",
      highlights: [
        "Consistent POTD practice",
        "Core Java and OOP problem sets",
        "Foundational system design notes"
      ]
    },
    {
      id: "code360",
      platform: "Code360",
      username: "codewithdhanush",
      profileUrl: "https://www.naukri.com/code360/profile/codewithdhanush",
      solvedCount: "150+",
      ratingOrRank: "Ninja Specialist",
      badge: "Core Java DSA",
      color: "from-blue-500 to-indigo-600",
      iconName: "Cpu",
      highlights: [
        "Structured guided problem paths",
        "Topic-wise interview drills",
        "Mock technical assessments"
      ]
    },
    {
      id: "codolio",
      platform: "Codolio",
      username: "codewithdnush",
      profileUrl: "https://codolio.com/profile/codewithdnush",
      solvedCount: "900+",
      ratingOrRank: "Combined tracker",
      badge: "All platforms synced",
      color: "from-purple-500 to-pink-600",
      iconName: "Sparkles",
      highlights: [
        "Unified stats across LeetCode, GFG, Code360",
        "Verified submission activity",
        "Long-term practice heatmap"
      ]
    }
  ] as CodingProfile[],

  skillGroups: [
    {
      id: "frontend",
      title: "Frontend & UI Design",
      summary: "Component architecture, responsive layouts, motion systems, and visual hierarchy.",
      items: [
        "React.js",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Responsive Design",
        "Dark Mode & Glassmorphic UI",
        "Framer Motion / WebGL Animations",
        "Tailwind CSS / Modern CSS",
        "Accessibility & Visual Hierarchy"
      ]
    },
    {
      id: "backend",
      title: "Backend & APIs",
      summary: "Service design, authentication, REST endpoints, and strict request/response contracts.",
      items: [
        "Python",
        "FastAPI",
        "Django",
        "Flask",
        "Node.js",
        "Express.js",
        "Core Java",
        "REST APIs",
        "Schema Contracts"
      ]
    },
    {
      id: "aiml",
      title: "AI & GenAI Engineering",
      summary: "Context-grounded retrieval, tool-using agents, structured evaluation, and MCP integration.",
      items: [
        "Generative AI",
        "RAG Pipelines",
        "AI Agents",
        "Prompt Engineering",
        "LLM-as-a-Judge",
        "MCP (Model Context Protocol)"
      ]
    },
    {
      id: "devops",
      title: "Databases & DevOps",
      summary: "Relational and document modeling, caching, containerization, and automated shipping.",
      items: [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Redis",
        "Docker",
        "Git",
        "CI/CD Workflows"
      ]
    },
    {
      id: "languages",
      title: "Languages & Core CS",
      summary: "Day-to-day programming languages and algorithmic problem solving.",
      items: [
        "Java",
        "Python",
        "JavaScript",
        "TypeScript",
        "C++",
        "Data Structures & Algorithms"
      ]
    }
  ] as SkillGroup[],

  // Flat list preserved for CLI terminal & search compatibility
  skills: [
    { name: "React.js", category: "frontend", level: 95, icon: "Atom", description: "Modular UI architecture, hooks, state management", featured: true },
    { name: "Next.js", category: "frontend", level: 90, icon: "Zap", description: "App Router, Server Components, API routes", featured: true },
    { name: "TypeScript", category: "frontend", level: 92, icon: "Code2", description: "Strict types, interfaces, schema safety", featured: true },
    { name: "JavaScript", category: "language", level: 92, icon: "Code2", description: "ES6+, async patterns, DOM & Web APIs", featured: true },
    { name: "Responsive Design", category: "frontend", level: 94, icon: "Layout", description: "Fluid layouts from mobile to wide desktop", featured: true },
    { name: "Dark Mode & Glassmorphic UI", category: "frontend", level: 92, icon: "Palette", description: "Subtle depth, crisp contrast, restrained surfaces", featured: true },
    { name: "Framer Motion / WebGL Animations", category: "frontend", level: 88, icon: "Zap", description: "Purposeful 60fps transitions and interactive visuals", featured: false },
    { name: "Tailwind CSS / Modern CSS", category: "frontend", level: 94, icon: "Palette", description: "Design tokens, grid systems, CSS custom properties", featured: true },
    { name: "Accessibility & Visual Hierarchy", category: "frontend", level: 90, icon: "Layout", description: "Semantic HTML, focus states, readable typography", featured: false },
    { name: "Python", category: "backend", level: 90, icon: "Terminal", description: "APIs, RAG pipelines, AI agents, PyTorch", featured: true },
    { name: "FastAPI", category: "backend", level: 88, icon: "Server", description: "Typed Python APIs, streaming, OpenAPI schemas", featured: true },
    { name: "Django", category: "backend", level: 82, icon: "Server", description: "Structured Python web backends and ORM", featured: false },
    { name: "Flask", category: "backend", level: 85, icon: "Flame", description: "Lightweight inference APIs and microservices", featured: false },
    { name: "Node.js", category: "backend", level: 90, icon: "Server", description: "Async REST services and full-stack tooling", featured: true },
    { name: "Express.js", category: "backend", level: 92, icon: "Cpu", description: "Routing, middleware, JWT auth, validation", featured: true },
    { name: "Core Java", category: "language", level: 92, icon: "Coffee", description: "OOP, collections, DSA, concurrency basics", featured: true },
    { name: "REST APIs", category: "backend", level: 92, icon: "Workflow", description: "Predictable resource design and error contracts", featured: true },
    { name: "Schema Contracts", category: "backend", level: 88, icon: "ShieldCheck", description: "Strict JSON/OpenAPI input-output validation", featured: true },
    { name: "Generative AI", category: "aiml", level: 90, icon: "Brain", description: "Applied LLM workflows and multimodal apps", featured: true },
    { name: "RAG Pipelines", category: "aiml", level: 88, icon: "Layers", description: "Chunking, retrieval, grounded generation", featured: true },
    { name: "AI Agents", category: "aiml", level: 86, icon: "Cpu", description: "Multi-step tool calling and task automation", featured: true },
    { name: "Prompt Engineering", category: "aiml", level: 90, icon: "Terminal", description: "Structured output constraints and few-shot design", featured: false },
    { name: "LLM-as-a-Judge", category: "aiml", level: 84, icon: "CheckCircle", description: "Automated rubric grading and eval pipelines", featured: false },
    { name: "MCP (Model Context Protocol)", category: "aiml", level: 84, icon: "Workflow", description: "Tool/resource integration for agent workflows", featured: false },
    { name: "PostgreSQL", category: "devops", level: 88, icon: "Database", description: "Relational schemas, indexing, transactions", featured: true },
    { name: "MySQL", category: "devops", level: 85, icon: "Table", description: "Normalized schema design and SQL queries", featured: false },
    { name: "MongoDB", category: "devops", level: 90, icon: "Database", description: "Document modeling, Mongoose schemas, aggregation", featured: true },
    { name: "Redis", category: "devops", level: 80, icon: "Database", description: "Caching, rate limiting, transient state", featured: false },
    { name: "Docker", category: "devops", level: 85, icon: "Layers", description: "Containerized local dev and deployment builds", featured: true },
    { name: "Git", category: "devops", level: 92, icon: "GitBranch", description: "Feature branching, PR reviews, clean history", featured: true },
    { name: "CI/CD Workflows", category: "devops", level: 82, icon: "Cloud", description: "Automated checks, builds, and Vercel shipping", featured: false },
    { name: "Java", category: "language", level: 92, icon: "Coffee", description: "Primary DSA and OOP language", featured: true },
    { name: "C++", category: "language", level: 84, icon: "Binary", description: "STL and competitive programming", featured: false },
    { name: "Data Structures & Algorithms", category: "language", level: 92, icon: "GitGraph", description: "900+ solved problems across LeetCode, GFG, Code360", featured: true }
  ] as Skill[],

  experience: [
    {
      company: "Think41",
      role: "Full Stack Engineer (Bootcamp Internship)",
      location: "Bengaluru, Karnataka, India (On-site)",
      period: "Nov 2026 – Dec 2026",
      type: "Internship",
      bullets: [
        "Delivered end-to-end AI-powered full-stack web applications across a 2-month on-site Bengaluru bootcamp by architecting modular React.js frontends integrated with Python REST APIs.",
        "Accelerated context-grounded query resolution and multi-step task automation by building Retrieval-Augmented Generation (RAG) pipelines and autonomous AI Agents in Python.",
        "Improved full-stack reliability and response predictability across sprint deliverables by enforcing strict REST API schema contracts, low-latency streaming, and daily on-site code reviews."
      ],
      tech: [
        "Full-Stack Development",
        "Generative AI",
        "RAG",
        "React.js",
        "Python",
        "REST APIs",
        "AI Agents"
      ]
    },
    {
      company: "Codec Technologies Pvt. Ltd.",
      role: "MERN Stack Developer",
      location: "Remote",
      period: "Jan 2026 – Mar 2026",
      type: "Internship",
      bullets: [
        "Built and deployed full-stack web applications using React.js, Node.js, Express.js, MongoDB, and Tailwind CSS with attention to rendering speed and bundle size.",
        "Designed REST APIs with JWT authentication and custom Express middleware for token verification, payload sanitization, and error handling.",
        "Shipped sprint deliverables through Git feature branching, pull request reviews, and Postman test collections."
      ],
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT Auth", "REST APIs", "Git", "Postman"]
    },
    {
      company: "Sri Vasavi Engineering College",
      role: "Class Representative & Operations Coordinator",
      location: "Tadepalligudem, India",
      period: "Jan 2023 – Jan 2026",
      type: "Leadership",
      bullets: [
        "Represented and coordinated a cohort of 60+ Computer Science students across academic scheduling, faculty communication, and semester feedback.",
        "Organized peer-coding study sessions, MERN stack workshops, and department event logistics.",
        "Served on the Anti-Ragging and Student Welfare Committee (Aug 2024 – Jan 2026), mentoring incoming CSE students."
      ],
      tech: ["Team Coordination", "Event Operations", "Mentoring", "Communication"]
    }
  ] as Experience[],

  projects: [
    {
      id: "veda-ai-grader",
      title: "Veda AI Grader",
      subtitle: "Automated answer sheet evaluation with visual mapping",
      date: "Feb 2026 – Present",
      category: "AI / Next.js",
      description:
        "Evaluates handwritten exam sheets end-to-end: extracts printed questions with Google Gemini Vision, transcribes student answers, maps each response back to the page with bounding boxes, and outputs rubric-based marks as structured JSON.",
      spokenSummary:
        "Veda AI Grader is an answer sheet evaluation platform built with Next.js, TypeScript, and Google Gemini Vision. It extracts questions, maps handwritten answers with bounding boxes, and returns structured marks and feedback.",
      bulletPoints: [
        "Browser-side PDF rasterization with pdf.js and multi-page bounding-box highlighting so reviewers can verify every graded answer against the scan.",
        "Strict JSON-schema evaluation responses via Gemini Vision and OpenRouter with session-based grading history."
      ],
      techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Google Gemini", "OpenRouter", "pdf.js"],
      repoUrl: "https://github.com/dhanushgopi2456/veda-ai-grader",
      demoUrl: "https://veda-ai-grader.vercel.app",
      demoLabel: "Live demo",
      featured: true,
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
      mockType: "grader"
    },
    {
      id: "taskmanager",
      title: "Team Task Manager",
      subtitle: "Multi-user Kanban board with role-based access control",
      date: "Dec 2024 – Jan 2025",
      category: "Full Stack",
      description:
        "Collaborative task board structured with MVC backend separation, JWT-based RBAC (Admin, Manager, Member), custom filters, and Mongoose schema validation.",
      spokenSummary:
        "Team Task Manager is a collaborative project board featuring role-based access control and live task tracking. Built with React, Express, and MongoDB.",
      bulletPoints: [
        "Enforces per-role permissions across tasks and boards via Express JWT middleware and structured Mongoose schemas.",
        "Responsive React and Tailwind board with quick status transitions and filter views."
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT Auth", "Tailwind CSS"],
      repoUrl: "https://github.com/dhanushgopi2456/team-task-manager-v2",
      demoUrl: "https://client-psi-three-59.vercel.app",
      demoLabel: "Live demo",
      featured: true,
      image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&q=80&w=800",
      mockType: "kanban"
    },
    {
      id: "freshmart",
      title: "FreshMart",
      subtitle: "Full-stack grocery storefront with admin inventory panel",
      date: "Jan 2026 – Feb 2026",
      category: "MERN",
      description:
        "Grocery e-commerce application connecting a React storefront to Express and MongoDB APIs with JWT auth, cart persistence, search/filtering, order processing, and inventory management.",
      spokenSummary:
        "FreshMart is a full-stack MERN grocery store with JWT authentication, dynamic cart management, and an admin panel for inventory control.",
      bulletPoints: [
        "Modular REST APIs handling authentication, product catalog CRUD, cart state, and order workflows.",
        "Integrated admin dashboard for updating stock, pricing, and order status without touching the database."
      ],
      techStack: ["React", "Vite", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT Auth", "Tailwind CSS"],
      repoUrl: "https://github.com/dhanushgopi2456/FreshMart-v2",
      demoUrl: "https://fresh-mart-v2.vercel.app",
      demoLabel: "Live demo",
      featured: true,
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800",
      mockType: "ecommerce"
    },
    {
      id: "hos-route-planner",
      title: "HOS Route Planner",
      subtitle: "FMCSA-compliant commercial routing & ELD log generator",
      date: "Oct 2025 – Present",
      category: "Full Stack / Geospatial",
      description:
        "Plans long-haul truck routes on an interactive Leaflet map while automatically enforcing FMCSA 11/14/30/70-hour Hours of Service rules, inserting rest and fuel stops, and exporting 24-hour RODS electronic driver logs as PDF.",
      spokenSummary:
        "HOS Route Planner is a logistics web app built with React 19, TypeScript, Leaflet, and Node.js. It plans truck routes with automated Hours of Service compliance and electronic driver log PDF export.",
      bulletPoints: [
        "Duty-status state machine scheduling 11-hour driving, 14-hour on-duty windows, and 30-minute rest breaks automatically along waypoints.",
        "24-hour electronic log grid rendered and exported to PDF with jsPDF, paired with route calculation assistance."
      ],
      techStack: ["React 19", "TypeScript", "Tailwind CSS", "Leaflet", "Node.js", "Express.js", "jsPDF", "Google GenAI"],
      repoUrl: "https://github.com/dhanushgopi2456/hos-route-planner",
      demoUrl: "https://hos-route-planner-ruddy.vercel.app",
      demoLabel: "Live demo",
      featured: true,
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
      mockType: "route"
    },
    {
      id: "yolov9",
      title: "Object Detection using YOLOv9",
      subtitle: "Real-time computer vision pipeline & IEEE AIDE-2024 paper",
      date: "Apr 2024 – Aug 2024",
      category: "AI / Computer Vision",
      description:
        "Trained and benchmarked YOLOv9 models in PyTorch and OpenCV on custom datasets, then wrapped the detector in a Flask web app for image and video inference. Co-authored and published at AIDE-2024.",
      spokenSummary:
        "Object Detection using YOLOv9 is a computer vision pipeline trained with PyTorch and OpenCV and served via Flask. Published at IEEE AIDE-2024.",
      bulletPoints: [
        "Benchmarked custom-trained YOLOv9 models against YOLOv8 and Faster R-CNN on speed and detection accuracy.",
        "Flask upload and inference endpoint returning annotated frames with bounding boxes."
      ],
      techStack: ["Python", "PyTorch", "OpenCV", "NumPy", "Flask", "YOLOv9"],
      repoUrl: "https://github.com/dhanushgopi2456/Object-Detection-YOLO-v9",
      demoUrl: "https://github.com/dhanushgopi2456/My_Certifications/blob/main/ResearchPaper_Certificate.jpeg",
      demoLabel: "Paper certificate",
      featured: false,
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
      mockType: "yolo"
    }
  ] as Project[],

  education: [
    {
      institution: "Sri Vasavi Engineering College",
      location: "Tadepalligudem, India",
      degree: "B.Tech in Computer Science and Engineering",
      score: "9.04 / 10 CGPA (82.88%)",
      period: "Nov 2022 – July 2026",
      favoriteCourses: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks", "Full-Stack Web"]
    },
    {
      institution: "Sri Chaitanya Junior College",
      location: "Tadepalligudem, India",
      degree: "Intermediate (MPC)",
      score: "96%",
      period: "June 2020 – March 2022",
      favoriteCourses: ["Mathematics", "Physics", "Chemistry", "Computer Science"]
    },
    {
      institution: "Sri Shiridi Sai EM High School",
      location: "Tadepalligudem, India",
      degree: "Secondary Education (SSC)",
      score: "99%",
      period: "March 2020",
      favoriteCourses: ["Mathematics", "Physical Science", "Natural Science", "English"]
    }
  ] as Education[],

  certifications: [
    {
      title: "Agentforce Specialist",
      issuer: "Salesforce",
      date: "Dec 2025",
      badgeCode: "SF-AGENT-2025",
      iconName: "Cloud",
      verifyUrl: "https://trailhead.salesforce.com/credentials/verification",
      githubCertUrl: "https://github.com/dhanushgopi2456/My_Certifications/blob/main/Salesforce%20Certified%20AgentForce%20Specialist.pdf",
      skillsValidated: ["AI Agents", "Workflow Automation", "Prompt Builder", "CRM Data Integration"]
    },
    {
      title: "Certified Application Developer (CAD)",
      issuer: "ServiceNow",
      date: "Oct 2025",
      badgeCode: "SN-CAD-2025",
      iconName: "Code",
      verifyUrl: "https://partnerportal.servicenow.com",
      githubCertUrl: "https://github.com/dhanushgopi2456/My_Certifications/blob/main/ServiceNowCAD.pdf",
      skillsValidated: ["ServiceNow Scripting", "GlideRecord APIs", "App Engine", "Client/Server Scripts"]
    },
    {
      title: "Certified System Administrator (CSA)",
      issuer: "ServiceNow",
      date: "Sep 2025",
      badgeCode: "SN-CSA-2025",
      iconName: "Shield",
      verifyUrl: "https://partnerportal.servicenow.com",
      githubCertUrl: "https://github.com/dhanushgopi2456/My_Certifications/blob/main/ServiceNowCIS.pdf",
      skillsValidated: ["Platform Administration", "User & Role Management", "Workflow Automation", "ITSM"]
    },
    {
      title: "Cloud Infrastructure 2025 DevOps Professional",
      issuer: "Oracle",
      date: "July 2025",
      badgeCode: "OCI-DEVOPS-2025",
      iconName: "Server",
      verifyUrl: "https://mylearn.oracle.com",
      githubCertUrl: "https://github.com/dhanushgopi2456/My_Certifications/blob/main/Oracle_Devops_Certificate.pdf",
      skillsValidated: ["CI/CD Pipelines", "Container Engine (OKE)", "Infrastructure as Code", "Cloud Security"]
    },
    {
      title: "Data Structures & Algorithms using Java",
      issuer: "NPTEL",
      date: "Oct 2024",
      badgeCode: "NPTEL-DSA-JAVA",
      iconName: "CheckCircle",
      verifyUrl: "https://nptel.ac.in/noc",
      githubCertUrl: "https://github.com/dhanushgopi2456/My_Certifications/blob/main/Data%20Structure%20and%20Algorithms%20using%20Java%20.pdf",
      skillsValidated: ["Complexity Analysis", "Trees & Graphs", "Dynamic Programming", "Java Collections"]
    },
    {
      title: "Azure AI Fundamentals (AI-900)",
      issuer: "Microsoft",
      date: "May 2024",
      badgeCode: "MSFT-AI900-2024",
      iconName: "Cpu",
      verifyUrl: "https://learn.microsoft.com/credentials",
      githubCertUrl: "https://github.com/dhanushgopi2456/My_Certifications/blob/main/Azure%20Ai%20fundamentals%20%20Global%20Certificate%20by%20Microsoft.pdf",
      skillsValidated: ["ML Workloads", "Computer Vision", "NLP Fundamentals", "Responsible AI"]
    }
  ] as Certification[],

  achievements: [
    {
      title: "Published Research Paper on Object Detection using YOLOv9",
      organization: "International Conference on Artificial Intelligence and Data Science (AIDE-2024)",
      period: "2024",
      description: "Co-authored and published an IEEE-format paper on custom YOLOv9 training, benchmarking, and real-time inference via Flask.",
      tag: "Research",
      details: [
        "Benchmarked YOLOv9 against YOLOv8 and Faster R-CNN on speed and mAP",
        "Trained on custom datasets using PyTorch and OpenCV",
        "Presented to the conference panel"
      ]
    },
    {
      title: "Class Representative & Operations Coordinator",
      organization: "Sri Vasavi Engineering College",
      period: "Jan 2023 – Jan 2026",
      description: "Represented a cohort of 60+ CSE students across scheduling, faculty liaison, and peer-learning workshops.",
      tag: "Leadership"
    },
    {
      title: "Anti-Ragging & Student Welfare Committee",
      organization: "Sri Vasavi Engineering College",
      period: "Aug 2024 – Jan 2026",
      description: "Supported campus safety initiatives and mentored incoming CSE undergraduates.",
      tag: "Service"
    }
  ] as Achievement[]
};
