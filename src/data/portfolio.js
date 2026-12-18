
const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

// ==================================================
// PERSONAL INFORMATION
// ==================================================

export const personalInfo = {
  name: "Althaf A",
  firstName: "Althaf",
  title: "Full Stack Developer",

  roles: [
    "Full Stack Developer",
    "React Developer",
    "Python & Django Developer",
  ],

  tagline: "Turning ideas into digital experiences.",

  description:
    "I build responsive web applications, scalable backend systems, and digital solutions for real-world business needs.",

  location: "Chennai, India",
  availability: "Open to opportunities, relocation and remote work",

  email: "althafansar29@gmail.com",
  phone: "+918248514498",
  displayPhone: "+91 82485 14498",

  github: "https://github.com/Althaf1412",
  linkedin: "https://www.linkedin.com/in/althaf1412",

  profileImage: asset("certificates/myprofilepic.jpg"),
  resume: asset("resume/Althaf_A_Resume_FullStack.pdf"),
};

// ==================================================
// ABOUT ME
// ==================================================

export const about = {
  paragraphs: [
    "I'm a Full Stack Developer specializing in React.js and Django, with hands-on experience in paid freelance development and professional React development.",

    "I've built and delivered a live construction company website and a Firebase-backed management dashboard used in the client's daily business operations.",

    "My experience extends across frontend development, REST API integration, database design, authentication, real-time applications and cloud deployment.",

    "I enjoy transforming complex business requirements into intuitive, reliable and scalable digital experiences.",
  ],

  highlights: [
    "Real-world paid freelance experience",
    "Full Stack application development",
    "Production website and ERP development",
    "REST API and database integration",
    "Cloud deployment",
    "B.Tech in Information Technology",
  ],
};

// ==================================================
// WHAT I DO
// ==================================================

export const services = [
  {
    id: "frontend",
    number: "01",
    title: "Frontend Development",
    icon: "Monitor",

    description:
      "Building responsive, interactive and user-friendly web applications with modern React technologies.",

    technologies: [
      "React.js",
      "JavaScript",
      "React Router",
      "CSS3",
      "Framer Motion",
    ],
  },

  {
    id: "backend",
    number: "02",
    title: "Backend Development",
    icon: "Server",

    description:
      "Developing reliable backend systems, REST APIs, authentication and database-driven applications.",

    technologies: [
      "Python",
      "Django",
      "Django REST Framework",
      "MySQL",
      "Firebase",
    ],
  },

  {
    id: "business-solutions",
    number: "03",
    title: "Business Solutions",
    icon: "LayoutDashboard",

    description:
      "Creating custom management dashboards, ERP applications, reporting systems and business workflow solutions.",

    technologies: [
      "React",
      "Firestore",
      "Chart.js",
      "jsPDF",
    ],
  },

  {
    id: "deployment",
    number: "04",
    title: "Cloud & Deployment",
    icon: "Cloud",

    description:
      "Deploying web applications with environment-based configuration and GitHub-based deployment workflows.",

    technologies: [
      "Vercel",
      "Render",
      "TiDB Cloud",
      "GitHub Pages",
    ],
  },
];

// ==================================================
// TECHNICAL SKILLS
// ==================================================

export const skills = [
  {
    category: "Programming Languages",
    technologies: [
      "JavaScript (ES6+)",
      "Python",
      "SQL",
      "HTML5",
      "CSS3",
    ],
  },

  {
    category: "Frontend",
    technologies: [
      "React.js",
      "React Hooks",
      "React Router",
      "Responsive Design",
      "Bootstrap",
      "Framer Motion",
      "Chart.js",
    ],
  },

  {
    category: "Backend & Database",
    technologies: [
      "Django",
      "Django REST Framework",
      "REST APIs",
      "MySQL",
      "Firebase Authentication",
      "Firestore",
    ],
  },

  {
    category: "Tools & Deployment",
    technologies: [
      "Git",
      "GitHub",
      "Postman",
      "jsPDF",
      "EmailJS",
      "Vercel",
      "Render",
      "TiDB Cloud",
      "GitHub Pages",
    ],
  },
];

// ==================================================
// PROFESSIONAL EXPERIENCE
// ==================================================

export const experience = [
  {
    id: "sarrathi-freelance",

    role: "Freelance Full Stack Developer",
    company: "Sarrathi Constructions",
    type: "Paid Freelance",
    duration: "May 2026 - September 2026",

    website: "https://www.sarrathiconstructions.com/",

    responsibilities: [
      "Built and launched a responsive construction company website using React.js.",

      "Implemented a package-based construction cost estimator with downloadable branded PDF estimates.",

      "Developed validated lead-capture forms integrated with EmailJS.",

      "Built a private admin ERP dashboard covering inquiries, quotations, estimations, materials, invoices and payments.",

      "Designed the Firestore data model for clients, estimations, invoices, payments and materials.",

      "Implemented real-time status synchronization across dashboard pages using Firestore listeners.",

      "Implemented collision-safe project and invoice numbering using Firestore transactions.",

      "Developed material expense analytics using Chart.js and downloadable reports using jsPDF.",

      "Delivered the application to the client for daily business operations.",
    ],

    technologies: [
      "React.js",
      "Firebase Authentication",
      "Firestore",
      "Chart.js",
      "jsPDF",
      "EmailJS",
    ],

    certificate: null,
  },

  {
    id: "pumo-internship",

    role: "React Developer Intern",
    company: "PUMO Technovation India Pvt Ltd",
    type: "Internship",
    duration: "June 2025 - August 2025",

    responsibilities: [
      "Developed Student Profile and Student Placement pages for a role-based institute CRM using React.js.",

      "Worked on a CRM supporting student, staff, BDE and administrator roles.",

      "Integrated REST APIs from an Express.js backend to fetch and display live application data.",

      "Collaborated in a two-developer team using Git and GitHub on a shared repository.",
    ],

    technologies: [
      "React.js",
      "JavaScript",
      "REST API Integration",
      "Git",
      "GitHub",
    ],

    certificate: asset(
      "certificates/Althaf A ( Internship Certificate ).pdf"
    ),
  },
];

// ==================================================
// FEATURED PROJECTS
// ==================================================

export const projects = [
  {
    id: "sarrathi-website",
    number: "01",
    title: "Sarrathi Constructions",
    subtitle: "Construction Company Website",
    category: "Paid Client Project",
    year: "2026",
    featured: true,

    description:
      "A responsive construction company website featuring a package-based cost estimator, branded PDF estimate generation and integrated customer lead management.",

    features: [
      "Responsive company website",
      "Package-based construction cost estimator",
      "Downloadable branded PDF estimates",
      "Validated customer inquiry forms",
      "EmailJS integration",
    ],

    technologies: [
      "React.js",
      "JavaScript",
      "CSS3",
      "EmailJS",
      "jsPDF",
    ],

    github: null,
    live: "https://www.sarrathiconstructions.com/",
    image: null,
    gallery: [],
    private: false,
  },

  {
    id: "sarrathi-erp",
    number: "02",
    title: "Sarrathi Construction ERP",
    subtitle: "Business Management Dashboard",
    category: "Paid Client Project",
    year: "2026",
    featured: true,

    description:
      "A private Firebase-backed ERP dashboard designed to manage the complete construction client lifecycle, from initial inquiry through estimation, invoicing and payment management.",

    features: [
      "Client lifecycle management",
      "Quotation and estimation management",
      "Material expense tracking",
      "Invoice and payment management",
      "Real-time status synchronization",
      "Collision-safe project and invoice numbering",
      "Material expense analytics",
      "Downloadable PDF reports",
    ],

    technologies: [
      "React.js",
      "Firebase Authentication",
      "Firestore",
      "Chart.js",
      "jsPDF",
    ],

    github: null,
    live: null,
    image: null,
    gallery: [],
    private: true,
  },

  {
    id: "seat-booking",
    number: "03",
    title: "Seat Booking System",
    subtitle: "Full Stack Reservation Platform",
    category: "Full Stack Application",
    year: "2026",
    featured: true,

    description:
      "A full-stack seat reservation platform with an interactive 120-seat map, temporary seat holds, automatic expiry and concurrency-safe booking confirmation.",

    features: [
      "Interactive 10 x 12 seat map",
      "Available, held and booked seat states",
      "Up to four seats per booking",
      "Five-minute temporary seat holds",
      "Automatic hold expiry",
      "Concurrency-safe booking",
      "REST API architecture",
      "Automated concurrency testing",
      "Seat availability refresh through polling",
      "Cloud deployment",
    ],

    technologies: [
      "React.js",
      "Vite",
      "Python",
      "Django",
      "Django REST Framework",
      "MySQL",
      "TiDB Cloud",
      "Vercel",
      "Render",
    ],

    github:
      "https://github.com/Althaf1412/seat-booking-system",

    live:
      "https://seat-booking-system-xi.vercel.app/",

    image: null,
    gallery: [],
    private: false,
  },

  {
    id: "jurisedge",
    number: "04",
    title: "JurisEdge",
    subtitle: "Legal Services Website",
    category: "Frontend Application",
    featured: true,

    description:
      "A professional and responsive legal services website featuring dedicated service pages, attorney profiles and integrated contact functionality.",

    features: [
      "Responsive website design",
      "Dedicated legal service pages",
      "Attorney profiles",
      "React Router navigation",
      "Contact form integration",
      "EmailJS integration",
    ],

    technologies: [
      "React.js",
      "React Router",
      "JavaScript",
      "CSS3",
      "EmailJS",
    ],

    github:
      "https://github.com/Althaf1412/JurisEdge-ReactProject",

    live:
      "https://althaf1412.github.io/JurisEdge-ReactProject",

    image: null,
    gallery: [],
    private: false,
  },
];

// ==================================================
// EDUCATION
// ==================================================

export const education = [
  {
    id: "btech-it",

    degree: "B.Tech in Information Technology",
    institution: "KCG College of Technology",
    location: "Chennai, India",
    duration: "2020 - 2024",

    gradeLabel: "CGPA",
    grade: "8.1 / 10",

    description:
      "Completed undergraduate studies in Information Technology, covering programming, database management, software engineering and web development.",
  },
];

// ==================================================
// CERTIFICATIONS
// ==================================================

export const certifications = [
  {
    id: "pumo-fullstack",

    title: "Certified Full Stack Python Developer",
    institution: "PUMO Technovation",
    duration: "December 2024 - May 2025",

    description:
      "Hands-on training in full stack Python web development.",

    certificate: asset(
      "certificates/CourseCompletion.jpg"
    ),
  },

  {
    id: "guvi-fullstack",

    title: "Full Stack Development with Python",
    institution: "Guvi",
    duration: "September 2023",

    description:
      "Training covering frontend technologies, Python, Django and SQL.",

    certificate:
      "https://www.guvi.in/verify-certificate?id=97823132f97GH1K46E",
  },

  {
    id: "be10x-ai",

    title: "AI Tools & Claude Workshop",
    institution: "be10x",
    duration: "November 2026",

    description:
      "Workshop focused on AI tools and Claude.",

    certificate:
      "https://drive.google.com/file/d/1SXsngVp2VBoDOcVFqhwsrwaDyJeezgmN/view",
  },
];

// ==================================================
// LANGUAGES
// ==================================================

export const languages = [
  { name: "English", proficiency: "Professional" },
  { name: "Tamil", proficiency: "Native" },
  { name: "Urdu", proficiency: "Native" },
  { name: "Hindi", proficiency: "Fluent" },
];

// ==================================================
// CONTACT
// ==================================================

export const contact = {
  heading: "Let's build something amazing.",

  description:
    "I'm open to Full Stack, Front-End and Junior Software Developer opportunities, freelance collaborations and exciting new projects.",

  email: personalInfo.email,
  phone: personalInfo.phone,
  location: personalInfo.location,
  github: personalInfo.github,
  linkedin: personalInfo.linkedin,
};

// ==================================================
// NAVIGATION
// ==================================================

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "What I Do", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Tech Stack", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
