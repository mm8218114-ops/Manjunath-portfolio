export const personalInfo = {
  name: 'Manjunath Shetty',
  initials: 'MS',
  title: 'Java Full Stack Developer (Fresher)',
  tagline:
    '2026 B.E. CSE graduate and Java Full Stack intern passionate about building clean, secure web applications with Spring Boot, Hibernate, MySQL, and React.js.',
  location: 'Bengaluru, Karnataka, India',
  email: 'mm8218114@gmail.com',
  phone: '+91-72043 26495',
  github: 'https://github.com/mm8218114-ops',
  linkedin: 'https://linkedin.com/in/manjunath-shetty-490735200',
  graduationYear: 'May 2026',
  cgpa: '7.72',
  degree: 'B.E. in Computer Science & Engineering',
  college: 'Navodaya Institute of Technology, Raichur (VTU, Belagavi)',
  internshipBadge: 'Java Full Stack Developer Intern @ JSpiders, Bengaluru',
  summary:
    'Java Full Stack Developer with a B.E. in Computer Science & Engineering and 6 months of Java Full Stack internship experience. Skilled in Core Java, Spring Boot, Spring Security, JWT, Spring Data JPA, Hibernate, RESTful APIs, SQL, MySQL, React.js, and JavaScript. Hands-on experience building secure, database-driven full-stack applications and REST APIs, with a strong foundation in OOP, DSA, DBMS, SDLC, Agile, Git, Maven, and Postman.',
  careerObjective:
    'As a 2026 Computer Science graduate and Java Full Stack fresher, I am seeking an entry-level Software Engineer or Java Full Stack Developer role where I can contribute with Spring Boot, REST APIs, JPA/Hibernate, SQL, and React.js while continuously learning from experienced engineering teams.',
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Languages',
    icon: 'Code2',
    accent: 'from-cyan-400 to-blue-500',
    skills: [
      { name: 'Java', level: 92 },
      { name: 'SQL', level: 88 },
      { name: 'JavaScript', level: 84 },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'Server',
    accent: 'from-blue-500 to-indigo-500',
    skills: [
      { name: 'Spring Boot', level: 90 },
      { name: 'Spring Security & JWT', level: 86 },
      { name: 'Spring Data JPA', level: 88 },
      { name: 'Hibernate', level: 85 },
      { name: 'JDBC', level: 85 },
      { name: 'REST APIs', level: 90 },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'Layout',
    accent: 'from-purple-500 to-cyan-400',
    skills: [
      { name: 'React.js', level: 85 },
      { name: 'Vite', level: 84 },
      { name: 'HTML5', level: 90 },
      { name: 'CSS3', level: 86 },
      { name: 'Bootstrap 5', level: 84 },
    ],
  },
  {
    id: 'database',
    title: 'Databases',
    icon: 'Database',
    accent: 'from-emerald-400 to-cyan-500',
    skills: [
      { name: 'MySQL', level: 88 },
      { name: 'PostgreSQL', level: 84 },
    ],
  },
  {
    id: 'testing',
    title: 'Testing & API Tools',
    icon: 'TestTube2',
    accent: 'from-pink-500 to-purple-500',
    skills: [
      { name: 'JUnit 5 (Mockito & MockMvc)', level: 84 },
      { name: 'Postman', level: 88 },
      { name: 'OpenAPI / Swagger', level: 82 },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    icon: 'Wrench',
    accent: 'from-indigo-400 to-purple-500',
    skills: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'Maven', level: 85 },
      { name: 'Eclipse & VS Code', level: 88 },
      { name: 'Antigravity', level: 82 },
      { name: 'AWS (Basics)', level: 70 },
    ],
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    icon: 'Cpu',
    accent: 'from-cyan-400 to-purple-500',
    skills: [
      { name: 'OOP', level: 92 },
      { name: 'Data Structures & Algorithms', level: 80 },
      { name: 'Collections & Exception Handling', level: 88 },
      { name: 'DBMS', level: 86 },
      { name: 'SDLC & Agile Methodologies', level: 85 },
    ],
  },
];

export const projects = [
  {
    id: 'medpulse-hms',
    title: 'MedPulse HMS — Hospital Appointment Management System',
    category: 'Healthcare • Full Stack (2026)',
    description:
      'A full-stack healthcare appointment management platform featuring role-based workflows for Admins, Doctors, and Patients, real-time slot generation, and concurrency-safe booking.',
    highlights: [
      'Developed role-based workflows for Admins, Doctors, and Patients with Spring Security (JWT)',
      'Prevented double-booking using unique constraints, transactions, and pessimistic locking with 409 Conflict handling',
      'Implemented real-time slot generation, appointment tracking, and notifications tested with JUnit 5, Mockito, and MockMvc',
    ],
    tech: [
      'Java 17',
      'Spring Boot',
      'Spring Data JPA',
      'Spring Security (JWT)',
      'Hibernate',
      'MySQL 8',
      'React 18',
      'JUnit 5',
    ],
    githubUrl: 'https://github.com/mm8218114-ops/Hospital-appointment-system',
    liveUrl: null,
    gradient: 'from-cyan-500/20 via-blue-500/10 to-purple-500/20',
  },
  {
    id: 'techstore',
    title: 'TechStore — Full-Stack E-Commerce Platform',
    category: 'E-Commerce • Full Stack (2026)',
    description:
      'A modern full-stack e-commerce platform built with Java 21, Spring Boot, PostgreSQL, and React 19 + Vite, featuring versioned REST APIs, stateless JWT authentication, and transactional checkout.',
    highlights: [
      'Built versioned REST APIs and a React 19 UI for product search, filtering, pagination, reviews, and cart management',
      'Secured APIs with stateless JWT authentication and USER/ADMIN access control, documented with Swagger/OpenAPI',
      'Engineered transactional checkout with atomic stock updates and restoration on cancellation, tested with JUnit 5 and MockMvc',
    ],
    tech: [
      'Java 21',
      'Spring Boot',
      'Spring Data JPA',
      'Spring Security (JWT)',
      'PostgreSQL',
      'React 19',
      'Vite',
      'JUnit 5',
    ],
    githubUrl: 'https://github.com/mm8218114-ops/Techstore-project-with-backend',
    liveUrl: null,
    gradient: 'from-purple-500/20 via-indigo-500/10 to-cyan-500/20',
  },
  {
    id: 'ecommerce-web',
    title: 'Full-Stack E-Commerce Web Application',
    category: 'E-Commerce • Spring Boot & Bootstrap (2026)',
    description:
      'A responsive e-commerce web application powered by Spring Boot, Spring Security, MySQL, JavaScript, and Bootstrap 5 with role-based authentication and an end-to-end checkout flow.',
    highlights: [
      'Engineered secure REST APIs with role-based authentication and encrypted passwords for a catalog of 100+ seeded products',
      'Designed a responsive storefront featuring real-time search, multi-category filtering, and price sorting',
      'Delivered an end-to-end cart and checkout flow with persistent state, multiple payment options, and automated receipts',
    ],
    tech: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'MySQL',
      'JavaScript',
      'Bootstrap 5',
    ],
    githubUrl: 'https://github.com/mm8218114-ops/ECommerce-Website',
    liveUrl: null,
    gradient: 'from-blue-500/20 via-teal-500/10 to-indigo-500/20',
  },
];

export const experiences = [
  {
    role: 'Java Full Stack Developer Intern',
    company: 'JSpiders',
    location: 'BTM Layout, Bengaluru',
    duration: 'Jan 2026 – Jul 2026',
    type: 'Internship (6 Months)',
    highlights: [
      'Developed Java web applications using Spring Boot, REST APIs, JPA, Hibernate, and SQL, applying object-oriented programming (OOP) principles.',
      'Implemented CRUD operations and RESTful APIs for database-driven applications using Spring Boot, JPA/Hibernate, and MySQL/PostgreSQL.',
      'Tested and debugged REST APIs using Postman; managed dependencies and build automation with Maven.',
      'Followed SDLC and Agile practices throughout application development and testing.',
    ],
    skills: ['Java', 'Spring Boot', 'REST APIs', 'JPA / Hibernate', 'MySQL', 'PostgreSQL', 'Maven', 'Postman', 'Agile'],
  },
];

export const educationList = [
  {
    degree: 'B.E. in Computer Science & Engineering',
    institution: 'Navodaya Institute of Technology, Raichur (VTU, Belagavi)',
    period: 'Graduated May 2026',
    score: 'CGPA: 7.72',
    status: 'Graduated',
  },
  {
    degree: '12th Grade (PUC – Science)',
    institution: 'Karnataka Science College, Dharwad',
    period: 'Pre-University',
    score: 'Science Stream',
    status: 'Completed',
  },
  {
    degree: '10th Grade (SSLC)',
    institution: 'Morarji Desai Residential School, Manvi',
    period: 'Secondary School',
    score: 'Foundation Studies',
    status: 'Completed',
  },
];

export const certifications = [
  {
    title: 'Java Full Stack Development',
    issuer: 'JSpiders, Bengaluru',
  },
  {
    title: 'SDLC & Agile Methodologies',
    issuer: 'JSpiders, Bengaluru',
  },
];

export const achievements = [
  {
    title: 'District-Level Cricket',
    award: 'Second Prize',
    description:
      'Represented at the district-level Cricket tournament and secured Second Prize, demonstrating teamwork, strategy, and composure under pressure.',
  },
  {
    title: 'District-Level Kabaddi',
    award: 'Second Prize',
    description:
      'Competed at the district-level Kabaddi championship and won Second Prize, showcasing agility, leadership, and collaborative execution.',
  },
];
