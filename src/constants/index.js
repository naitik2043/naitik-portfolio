const navLinks = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Skills", link: "#skills" },
  { name: "Education", link: "#education" },
  { name: "Achievements", link: "#achievements" },
  { name: "Certifications", link: "#certifications" },
];

const counterItems = [
  { value: "915", suffix: "+", label: "Problems solved across platforms" },
  { value: "53", suffix: "", label: "Contests attended · Codolio" },
  { value: "1740", suffix: "", label: "Peak LeetCode contest rating" },
  { value: "8.27", suffix: "/10", label: "B.Tech CSE CGPA" },
];

const abilities = [
  {
    imgPath: "/images/frontend.png",
    title: "Software Engineering",
    desc: "Build responsive web applications with React.js and Next.js, using TypeScript, REST APIs, reusable components, and state management.",
  },
  {
    imgPath: "/images/dsa.png",
    title: "AI Agent Governance",
    desc: "Built Abhed, a gateway that applies deterministic policies to agent tool calls, routes high-risk actions for human approval, and records decisions in a signed, hash-chained audit ledger.",
  },
  {
    imgPath: "/images/learning.png",
    title: "Data Science & Machine Learning",
    desc: "Work through data cleaning, exploratory analysis, feature engineering, and model evaluation. A TensorFlow/Keras MNIST classifier achieved 97.78% test accuracy.",
  },
];

const projects = [
  {
    title: "NagriVanta",
    category: "Civic technology · Ghaziabad & Noida",
    summary:
      "An AI-assisted civic reporting and case-management pilot that helps residents report local issues and municipal teams track them through resolution.",
    highlights: [
      "Resident reporting, department routing, case tracking, and public service scorecards.",
      "AI supports classification and triage while authorized staff make decisions.",
      "Independent pilot project; not an official government or emergency-response portal.",
    ],
    technologies: ["React", "Node.js", "AI-assisted triage", "Vercel"],
    image: "https://raw.githubusercontent.com/naitik2043/NagriVanta/main/docs/preview/IssueReport.png",
    imageAlt: "NagriVanta civic issue reporting form",
    liveUrl: "https://nagrivanta-web-topaz.vercel.app/",
    repoUrl: "https://github.com/naitik2043/NagriVanta",
  },
  {
    title: "MannKiDhun",
    category: "Mood-aware music discovery",
    summary:
      "A music discovery app for finding catalogue-backed tracks by mood, natural-language requests, personal preferences, and shared playlists.",
    highlights: [
      "Optional expression suggestions require listener confirmation; camera use is not required.",
      "Includes a music assistant, multilingual discovery, community playlists, and listening insights.",
    ],
    technologies: ["React", "Flask", "Python", "SQLite"],
    image: "https://raw.githubusercontent.com/naitik2043/MannKiDhun/main/preview/Discover.png",
    imageAlt: "MannKiDhun music discovery screen",
    liveUrl: "https://mannkidhun.onrender.com/",
    repoUrl: "https://github.com/naitik2043/MannKiDhun",
  },
  {
    title: "LeetMetric",
    category: "DSA performance intelligence",
    summary:
      "An analytics-led workspace that turns LeetCode activity into clearer practice priorities, revision habits, and measurable DSA progress.",
    highlights: [
      "Includes profile analytics, profile comparison, topic signals, and evidence-linked practice recommendations.",
      "Adds roadmaps, goal tracking, progress snapshots, mistake journaling, and spaced-repetition review.",
      "Provides mock interview practice and consent-gated AI coaching; submitted code is not executed.",
    ],
    technologies: ["JavaScript", "Node.js", "MongoDB", "Vercel"],
    image: "https://raw.githubusercontent.com/naitik2043/leetmetric/main/assets/images/Dashboard.png",
    imageAlt: "LeetMetric DSA progress dashboard",
    liveUrl: "https://leetmetric-sooty.vercel.app/",
    repoUrl: "https://github.com/naitik2043/leetmetric",
  },
  {
    title: "Abhed",
    category: "AI agent governance",
    summary:
      "An open-source governance gateway that checks agent actions against deterministic policies, requests human approval for sensitive operations, and keeps a tamper-evident audit trail.",
    highlights: [
      "Human approval is bound to the exact action with SHA-256.",
      "Signed, hash-chained audit ledger plus an OpenAI-compatible integration and JavaScript SDK.",
      "62 automated tests documented in the repository.",
    ],
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    image: "https://raw.githubusercontent.com/naitik2043/Abhed/main/preview/Fleet.png",
    imageAlt: "Abhed fleet governance dashboard",
    liveUrl: "https://abhed.vercel.app/",
    repoUrl: "https://github.com/naitik2043/Abhed",
  },
  {
    title: "Paste Vault",
    category: "Developer knowledge workspace",
    summary:
      "A private-by-default workspace for reusable code, DSA solutions, and technical notes, designed to make past reasoning easy to find and revisit.",
    highlights: [
      "Organizes snippets with collections, version history, analytics, and spaced-repetition reviews.",
      "Supports controlled sharing and a short-lived LeetMetric sign-in handoff.",
      "Stores code as text; submitted snippets are not executed.",
    ],
    technologies: ["React", "Vite", "JavaScript", "LeetMetric"],
    image: "https://raw.githubusercontent.com/naitik2043/Paste-App/master/Dashboard.png",
    imageAlt: "Paste Vault developer workspace dashboard",
    liveUrl: "https://paste-app-wine.vercel.app/",
    repoUrl: "https://github.com/naitik2043/Paste-App",
  },
  {
    title: "Data Science & ML Projects",
    category: "Data science · applied learning",
    summary:
      "A structured, hands-on portfolio following the data workflow from Python and statistical foundations through analysis, visualization, and predictive modeling.",
    highlights: [
      "Builds practical depth in NumPy, Pandas, data collection, exploratory analysis, feature preparation, and model evaluation.",
      "Applied notebooks cover house-price regression, Iris and smartphone classification, and handwritten-digit recognition with neural networks.",
      "Mini projects explore social-network recommendations and analysis of Bangalore's developer community.",
    ],
    technologies: ["Python", "Pandas", "Scikit-learn", "TensorFlow", "Jupyter"],
    repoUrl: "https://github.com/naitik2043/data-science-journey",
  },
  {
    title: "EventEase",
    category: "Event management API",
    summary:
      "A backend-only REST API for event discovery, registrations, seat bookings, waitlists, QR tickets, check-ins, and admin analytics.",
    highlights: [
      "Uses transactional seat booking, cancellation, and FIFO waitlist promotion.",
      "JWT authentication, role-based access, single-use check-in, and OpenAPI documentation.",
      "No frontend or public live demo is included in the repository.",
    ],
    technologies: ["Node.js", "Express", "MongoDB", "OpenAPI", "Docker"],
    repoUrl: "https://github.com/naitik2043/EventEase",
  },
  {
    title: "Tintoryx",
    category: "Computer vision · image colorization",
    summary:
      "An image-colorization project that pairs practical pretrained DDColor inference with an academic comparison of U-Net and conditional GAN models.",
    highlights: [
      "Includes a Streamlit interface, CLI inference, model integrity checks, and Lab color-space processing.",
      "Evaluates image quality with PSNR and SSIM; the CIFAR-10 experiment is clearly separated from photo inference.",
    ],
    technologies: ["Python", "PyTorch", "ONNX Runtime", "Streamlit"],
    image: "https://raw.githubusercontent.com/naitik2043/Tintoryx/main/outputs/dataset_pair_preview.png",
    imageAlt: "Tintoryx grayscale and colorized image comparison",
    repoUrl: "https://github.com/naitik2043/Tintoryx",
  },
  {
    title: "Bitcoin Sentiment Analysis",
    category: "Data science · Web3",
    summary:
      "An end-to-end analysis of how Bitcoin Fear & Greed sentiment relates to historical trader behavior and performance.",
    highlights: [
      "Combines data cleaning, feature engineering, exploratory analysis, and visualizations.",
      "Compares trading patterns and outcomes across different market-sentiment conditions.",
    ],
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter"],
    repoUrl: "https://github.com/naitik2043/web3-data-analysis",
  },
  {
    title: "TaskOrbit",
    category: "Student productivity",
    summary:
      "A task and productivity app for managing study goals, tracking progress, and building consistent work habits.",
    highlights: [
      "Connects everyday task planning with progress tracking and streaks.",
      "Open-source project; the repository does not list a public demo.",
    ],
    technologies: ["JavaScript"],
    repoUrl: "https://github.com/naitik2043/TaskOrbit",
  },
  {
    title: "House Price Prediction",
    category: "Applied machine learning",
    summary:
      "A California Housing prediction workflow that carries data from preprocessing and model training through saved models and inference.",
    highlights: [
      "Combines median imputation, scaling, and one-hot encoding in a Scikit-learn pipeline.",
      "Uses a stratified train/test split and Random Forest regression.",
    ],
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy"],
    repoUrl: "https://github.com/naitik2043/house-price-prediction-ml",
  },

];

const education = {
  degree: "Bachelor of Technology in Computer Science and Engineering",
  institution: "KIET Deemed to be University",
  location: "Ghaziabad",
  period: "2024–2028",
  cgpa: "8.27/10",
  coursework: [
    "Data Structures and Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
    "Probability and Statistics",
  ],
};

const skillGroups = [
  {
    category: "Programming Languages",
    skills: ["C++", "Python", "JavaScript", "TypeScript", "SQL", "PL/SQL"],
  },
  {
    category: "Frontend Development",
    skills: [
      "React.js",
      "Next.js",
      "React Hooks",
      "React Router",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive Web Design",
    ],
  },
  {
    category: "Backend, APIs & State",
    skills: [
      "Node.js (foundational)",
      "REST APIs",
      "API Gateway",
      "Redux Toolkit",
      "React Context",
      "JavaScript SDKs",
    ],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "Supabase", "MySQL", "MongoDB"],
  },
  {
    category: "Data Science & Machine Learning",
    skills: [
      "NumPy",
      "Pandas",
      "Data Cleaning",
      "Exploratory Data Analysis",
      "Feature Engineering",
      "Scikit-learn",
      "Regression",
      "Classification",
      "Cross-Validation",
      "Preprocessing Pipelines",
      "Model Evaluation",
      "Matplotlib",
      "Seaborn",
    ],
  },
  {
    category: "Deep Learning & AI",
    skills: [
      "TensorFlow",
      "Keras",
      "Artificial Neural Networks",
      "LLM and RAG fundamentals (learning)",
    ],
  },
  {
    category: "AI Systems & Governance",
    skills: [
      "Deterministic Policy Evaluation",
      "AI Agent Tool-Call Governance",
      "Human-in-the-Loop Approval Workflows",
      "SHA-256 Action Binding",
      "Signed, Hash-Chained Audit Ledgers",
    ],
  },
  {
    category: "Cloud, Mobile & Systems Fundamentals",
    skills: [
      "AWS Cloud Concepts",
      "Flutter",
      "Dart",
      "Linux Fundamentals",
      "Networking Essentials",
    ],
  },
  {
    category: "Computer Science & Tools",
    skills: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Git",
      "GitHub",
      "Vercel",
      "Jupyter Notebook",
      "Google Colab",
      "VS Code",
    ],
  },
];

const achievements = [
  {
    title: "CodeX 3.0 Hack Arena — PS-5 Winner",
    detail:
      "Secured first place in PS-5: Build an AI Agent Governance and Human Accountability Operating System, as documented on the certificate of achievement.",
  },
  {
    title: "915+ Problems Solved",
    detail:
      "Problems solved across coding platforms, based on the 2026 coding recap.",
  },
  {
    title: "LeetCode Knight · Peak Rating 1740",
    detail: "Peak contest rating listed in the submitted resumes.",
  },
  {
    title: "CodeChef 2-Star",
    detail: "Peak rating: 1461.",
  },
  {
    title: "Codeforces Peak Rating: 1020",
    detail: "Peak rating listed on the Codeforces profile.",
  },
  {
    title: "53 Coding Contests",
    detail: "Contest attendance total displayed on the Codolio profile.",
  },
];

const certifications = [
  {
    name: "SQL (Advanced) Skill Certification",
    issuer: "HackerRank",
    date: "December 31, 2026",
    type: "Advanced skill certification",
    detail: "Passed the HackerRank SQL (Advanced) skill certification test.",
    credentialId: "829107930FA0",
    verificationUrl: "https://www.hackerrank.com/certificates/829107930FA0",
  },
  {
    name: "Software Engineer Role Certification",
    issuer: "HackerRank",
    date: "December 31, 2026",
    type: "Role certification",
    detail: "Passed the HackerRank Software Engineer role certification test.",
    credentialId: "DC2A05074268",
    verificationUrl: "https://www.hackerrank.com/certificates/DC2A05074268",
  },
  {
    name: "Software Engineer Intern Role Certification",
    issuer: "HackerRank",
    date: "December 31, 2026",
    type: "Role certification",
    detail: "Passed the HackerRank Software Engineer Intern role certification test.",
    credentialId: "EEEF8AF4C701",
    verificationUrl: "https://www.hackerrank.com/certificates/EEEF8AF4C701",
  },
  {
    name: "CodeX 3.0 Hack Arena — PS-5 Winner",
    issuer: "Hack Arena at CodeX 3.0 · PIET, Haryana",
    date: "October 25, 2026",
    type: "Certificate of achievement · first place",
    detail:
      "Awarded for PS-5: Build an AI Agent Governance and Human Accountability Operating System.",
    file: "/certificates/codex-3-hack-arena-ps5-winner.pdf",
  },
  {
    name: "AWS Certified Cloud Practitioner (CLF-C02)",
    issuer: "Amazon Web Services",
    date: "May 3, 2026 · valid through May 3, 2029",
    type: "Professional certification",
    file: "/certificates/aws-certified-cloud-practitioner.pdf",
  },
  {
    name: "Pega National Internship Program",
    issuer: "Pegasystems Worldwide India · SmartBridge · AICTE NEAT Cell",
    date: "August 4–September 3, 2026",
    type: "Internship completion certificate · 60 hours",
    detail:
      "Industry-integrated learning in workflow automation, low-code technologies, and real-world project implementation.",
    file: "/certificates/pega-national-internship-program.pdf",
  },
  {
    name: "AI & Data Science Internship",
    issuer: "InternPe",
    date: "July 13–August 9, 2026",
    type: "Internship completion certificate",
    detail:
      "Role: Intern in AI & Machine Learning, Data Science & Analytics.",
    file: "/certificates/internpe-ai-data-science-internship.png",
  },
  {
    name: "MongoDB Python Developer Path",
    issuer: "MongoDB, Inc.",
    date: "August 10, 2026",
    type: "Learning path proof of completion",
    file: "/certificates/mongodb-python-developer-path.pdf",
  },
  {
    name: "The Ultimate Job Ready Data Science Course",
    issuer: "CodeWithHarry",
    date: "July 16, 2026",
    type: "Course completion certificate",
    file: "/certificates/ultimate-job-ready-data-science-course.pdf",
  },
  {
    name: "Digital Application Fundamentals (STEM)",
    issuer: "IT-ITeS Sector Skills Council, Nasscom",
    date: "February 22, 2026",
    type: "Certificate of participation",
    file: "/certificates/digital-application-fundamentals-stem.pdf",
  },
  {
    name: "Networking Essentials",
    issuer: "Cisco Networking Academy · KIET Deemed to be University",
    date: "April 17, 2026",
    type: "Course completion certificate",
    file: "/certificates/cisco-networking-essentials.pdf",
  },
  {
    name: "Database Programming with SQL",
    issuer: "Oracle Academy",
    date: "November 28, 2025",
    type: "Course completion certificate",
    file: "/certificates/oracle-academy-database-programming-with-sql.pdf",
  },
  {
    name: "Introduction to Entity Relationship (ER) Modeling",
    issuer: "Infosys Springboard",
    date: "Completed September 16, 2025 · issued September 22, 2025",
    type: "Course completion certificate",
    file: "/certificates/entity-relationship-modeling.pdf",
  },
  {
    name: "SQL (Basic) Skill Certification",
    issuer: "HackerRank",
    date: "September 12, 2025",
    type: "Skill certification",
    file: "/certificates/hackerrank-sql-basic.pdf",
  },
  {
    name: "Red Hat Training: Getting Started with Linux Fundamentals (RH104)",
    issuer: "Red Hat Academy",
    date: "November 13, 2025",
    type: "Course attendance · 16 credit hours",
    file: "/certificates/red-hat-linux-fundamentals-attendance.pdf",
    verificationUrl:
      "https://www.credly.com/badges/69804060-cc8c-472e-a1a3-532a1341e1bc",
  },
  {
    name: "Pearson MePro Level 8 Advanced",
    issuer: "Pearson MePro",
    date: "December 11, 2024",
    type: "English proficiency credential",
    file: "/certificates/pearson-mepro-level-8.pdf",
    verificationUrl: "https://www.credly.com/go/X1kXHOPh",
  },
  {
    name: "Dart Programming Training: Beginner Level",
    issuer: "Infosys Springboard",
    date: "Completed April 7, 2026 · issued April 14, 2026",
    type: "Course completion certificate",
    file: "/certificates/dart-programming-beginner.pdf",
  },
  {
    name: "ECMAScript ES6 JavaScript Tutorials",
    issuer: "Infosys Springboard",
    date: "Completed April 7, 2026 · issued April 14, 2026",
    type: "Course completion certificate",
    file: "/certificates/ecmascript-es6-javascript.pdf",
  },
  {
    name: "RealWorld Projects with Flutter",
    issuer: "Infosys Springboard",
    date: "Completed April 7, 2026 · issued April 14, 2026",
    type: "Course completion certificate",
    file: "/certificates/real-world-projects-with-flutter.pdf",
  },
  {
    name: "InnoTech’26 Department-Level Participation",
    issuer: "Department of IT & CSE-CS · KIET Deemed to be University",
    date: "Date not stated on certificate",
    type: "Annual technical fest participation certificate",
    file: "/certificates/innotech-26-participation.pdf",
  },
  {
    name: "MSIT Offline Round Participation",
    issuer: "Maharaja Surajmal Institute of Technology · New Delhi",
    date: "Date not stated on certificate",
    type: "Team participation certificate · Hostel Hactivists",
    file: "/certificates/msit-offline-round-participation.pdf",
  },
];

const profileLinks = [
  { name: "GitHub", link: "https://github.com/naitik2043" },
  { name: "LinkedIn", link: "https://www.linkedin.com/in/naitik2043/" },
  { name: "Codolio", link: "https://codolio.com/profile/Naitik_Gupta" },
  { name: "LeetCode", link: "https://leetcode.com/u/Naitik_Gupta/" },
  { name: "CodeChef", link: "https://www.codechef.com/users/naitik_gupta" },
  { name: "Codeforces", link: "https://codeforces.com/profile/Naitik_Gupta" },
];

export {
  navLinks,
  counterItems,
  abilities,
  projects,
  education,
  skillGroups,
  achievements,
  certifications,
  profileLinks,
};
