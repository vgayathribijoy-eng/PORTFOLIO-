/**
 * Centralized Portfolio Content Configuration
 * ---------------------------------------------------------------------------
 * Update your personal info, placeholders, links, projects, education,
 * experience, and achievements in this single file.
 */

export const personalInfo = {
  name: 'V Gayathri Bijoy',
  shortBrand: 'Gayathri.dev',
  role: '3rd Year B.Tech Computer Science Engineering Student',
  professionalTitle: 'Aspiring Software Developer',
  degree: 'B.Tech Computer Science and Engineering',
  currentYear: '3rd Year',
  leadership: 'IEEE OES Secretary',
  statusLabel: 'Open to Internship Opportunities',
  // Place your PDF file at: public/Resume.pdf
  resumeFilePath: '/Resume.pdf',
  resumeDownloadName: 'V_Gayathri_Bijoy_Resume.pdf',
  heroSummary:
    'Third-year B.Tech Computer Science and Engineering student building practical, reliable software across web development, AI-assisted security, and containerized systems. Currently serving as Secretary of the IEEE Oceanic Engineering Society.',
  interests: [
    'Software Development',
    'Artificial Intelligence',
    'Cybersecurity',
    'Web Development',
  ],
  aboutParagraphs: [
    'I am V Gayathri Bijoy, a 3rd-year B.Tech Computer Science and Engineering student with a strong focus on software development and building practical, well-structured applications. I enjoy translating core computer science concepts into clean, usable software solutions.',
    'My technical interests span Software Development, Artificial Intelligence, Cybersecurity, and Web Development. Whether I am exploring intelligent anomaly detection, containerizing workflows with Docker, or designing responsive web interfaces, I prioritize maintainability, clarity, and real-world problem solving.',
    'Beyond coursework and coding, I serve as the IEEE OES Secretary, collaborating with peers to coordinate technical initiatives and community learning. I approach every project with a continuous-learning mindset and am actively seeking software engineering internship opportunities.',
  ],
  highlights: [
    { label: 'Academic Year', value: '3rd Year B.Tech CSE' },
    { label: 'Leadership', value: 'IEEE OES Secretary' },
    { label: 'Focus Areas', value: 'SWE · AI · Security · Web' },
    { label: 'Availability', value: 'Internship Ready' },
  ],
};

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    iconName: 'Code2',
    accent: 'from-violet-500/20 to-purple-500/10 text-violet-300 border-violet-500/25',
    skills: ['Python', 'C', 'Java'],
  },
  {
    id: 'web',
    title: 'Web Development',
    iconName: 'Globe',
    accent: 'from-blue-500/20 to-cyan-500/10 text-blue-300 border-blue-500/25',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'database',
    title: 'Database',
    iconName: 'Database',
    accent: 'from-cyan-500/20 to-teal-500/10 text-cyan-300 border-cyan-500/25',
    skills: ['SQL', 'PostgreSQL'],
  },
  {
    id: 'tools',
    title: 'Tools & DevOps',
    iconName: 'Wrench',
    accent: 'from-indigo-500/20 to-blue-500/10 text-indigo-300 border-indigo-500/25',
    skills: ['Git', 'GitHub', 'VS Code', 'Docker'],
  },
  {
    id: 'core',
    title: 'Core CS Subjects',
    iconName: 'Cpu',
    accent: 'from-fuchsia-500/20 to-violet-500/10 text-fuchsia-300 border-fuchsia-500/25',
    skills: ['DSA', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
];

/**
 * Projects Configuration
 * Replace `githubUrl` and `liveDemoUrl` with your actual links and set
 * `isGithubPlaceholder: false` / `isDemoPlaceholder: false` when ready.
 */
export const projects = [
  {
    id: 'ai-cyber-attack-detection',
    title: 'AI-Based Cyber Attack Detection System',
    status: 'In Progress',
    category: 'AI & Security',
    image: '/images/projects/cyber-detection.svg',
    description:
      'An intelligent security monitoring project focused on analyzing network traffic patterns and identifying suspicious or anomalous cyber activity using machine learning workflows.',
    techStack: ['Python', 'Machine Learning', 'Cybersecurity', 'Data Analysis'],
    githubUrl: '',
    githubPlaceholderLabel: 'GitHub Link Placeholder',
    liveDemoUrl: '',
    showLiveDemo: false,
  },
  {
    id: 'autonomous-agri-drone',
    title: 'Autonomous Agricultural Drone Monitoring System',
    status: 'Completed',
    category: 'AI & Systems',
    image: '/images/projects/agri-drone.svg',
    description:
      'A smart agriculture monitoring concept designed around autonomous aerial field surveying, crop health observation, and structured telemetry insights to support precision farming.',
    techStack: ['Python', 'Computer Vision', 'Telemetry', 'Embedded Concepts'],
    githubUrl: '',
    githubPlaceholderLabel: 'GitHub Link Placeholder',
    liveDemoUrl: '',
    showLiveDemo: true,
  },
  {
    id: 'todo-list-app',
    title: 'To-Do List Application',
    status: 'Completed',
    category: 'Web Development',
    image: '/images/projects/todo-app.svg',
    description:
      'A clean, responsive task management web application enabling users to create, update, organize, and track daily tasks through an intuitive and accessible interface.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: '',
    githubPlaceholderLabel: 'GitHub Link Placeholder',
    liveDemoUrl: '',
    liveDemoPlaceholderLabel: 'Live Demo Placeholder',
    showLiveDemo: true,
  },
  {
    id: 'personal-portfolio-website',
    title: 'Personal Portfolio Website',
    status: 'Completed',
    category: 'Web Development',
    image: '/images/projects/portfolio-site.svg',
    description:
      'A modern, responsive developer portfolio built with reusable components, dark glassmorphic styling, accessible keyboard navigation, and centralized content management.',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'],
    githubUrl: '',
    githubPlaceholderLabel: 'GitHub Link Placeholder',
    liveDemoUrl: '#home',
    liveDemoPlaceholderLabel: 'Current Site',
    showLiveDemo: true,
  },

];

export const educationData = [
  {
    id: 'btech-cse',
    degree: 'B.Tech in Computer Science and Engineering',
    institution: '[Placeholder: Enter Your College / University Name]',
    duration: '[Placeholder: Start Year – Expected Graduation Year]',
    currentStatus: 'Currently in 3rd Year',
    gradePlaceholder: '[Placeholder: Current CGPA / Academic Standing]',
    coursework: [
      'Data Structures & Algorithms (DSA)',
      'Database Management Systems (DBMS)',
      'Operating Systems',
      'Computer Networks',
      'Object-Oriented Programming',
      'Software Engineering',
    ],
  },
];

export const experienceData = [
  {
    id: 'ieee-oes-secretary',
    role: 'Secretary',
    organization: 'IEEE Oceanic Engineering Society (OES) Student Branch Chapter',
    type: 'Leadership',
    duration: '[ Jan 2026 – Present]',
    description:
      'Serving as Secretary of the IEEE OES Student Branch Chapter, coordinating chapter operations, documenting activities, and collaborating with student teams on technical initiatives.',
    highlights: [
      'Event planning',
    ],
  },
  {
    id: 'workshops-hackathons-internships',
    role: 'Workshops, Technical Events & Learning',
    organization: 'IEEE OES / IEEE Student Activities',
    type: 'Workshops & Technical Engagement',
    duration: 'During B.Tech',
    description:
      'Actively exploring emerging technologies through technical workshops, engineering events, collaborative activities, and hands-on learning experiences.',
    highlights: [
      'Participated in technical workshops and knowledge-sharing sessions related to engineering and technology.',
      'Engaged in oceanic engineering, underwater robotics, and autonomous systems activities.',
      'Collaborated with peers in technical discussions, event planning, and project-based learning.',
      'Continuously developing practical skills in programming, software development, and problem-solving.'
    ],
  },



];

export const achievementsData = [
  {
    id: 'Ideaton  2024',
    title: '[Winner]',
    issuer: '[Chinmaya Vishwa Vidhyapeeth]',
    date: '[October 2024]',
    category: 'Competition',
    description:
      'Awarded First position in CVV held ideathon.',
  },
  {
    id: 'ODOO hackathon',
    title: '[1st rounder qualifier]',
    issuer: '[ODOO]',
    date: '[November 2025]',
    category: 'Certification',

  },

];

export const contactInfo = {
  email: 'vgayathribijoy@gmail.com',
  isEmailPlaceholder: true,
  linkedinUrl: 'https://www.linkedin.com/in/v-gayathri-bijoy-778a18393/',
  linkedinHandle: 'linkedin.com/in/your-profile-placeholder',
  githubUrl: 'https://github.com/vgayathribijoy-eng',
  githubHandle: 'github.com/your-username-placeholder',
  location: 'Ernakulam,Kerala,India',
};
