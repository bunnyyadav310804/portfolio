import { Project, Skill, Education, Certification, Achievement } from './types';

export const PERSONAL_INFO = {
  name: 'Kolakani Bunny',
  title: 'Full-Stack Software Developer',
  specialization: 'B.Tech Computer Science & Engineering (Data Science)',
  email: 'bunnyyadav6493@gmail.com',
  phone: '+91 9182015803',
  linkedIn: 'https://linkedin.com/in/kolakani-bunny', // standard slug
  github: 'https://github.com', // fallback
  location: 'Hyderabad, India',
  summary: 'Motivated Computer Science and Engineering (Data Science) student with expertise in Full Stack Development using React.js and Spring Boot. Experienced in building scalable web applications, REST APIs, and responsive user interfaces. Passionate about software engineering, problem-solving, and developing technology-driven solutions.',
};

export const PROJECTS: Project[] = [
  {
    id: 'au-bus-digi-pay',
    title: 'AU BUS DIGI PAY',
    subtitle: 'Digital Transport Management System',
    description: 'A full-stack transport automated payment, booking, and route tracking platform.',
    longDescription: 'Developed a comprehensive full-stack solution to digitize transport pass management, route planning, seat allocation, and automated fee processing. Fully equipped with multi-role dashboards for students, drivers, and transport administrators to optimize community shuttle transit.',
    bullets: [
      'Developed a full-stack web application for digital bus pass management and transport fee automation.',
      'Built responsive dashboards using React.js and Spring Boot to track real-time bus usage and fees.',
      'Implemented REST APIs for secure payments, live route tracking, seat availability, and fee management.',
      'Developed modular dashboards for bus routes, intermediate stops, driver logs, and seat vacancy analytics.',
      'Improved transport management efficiency through digital automation, reducing queue times by 80%.',
      'Officially Registered Utility Patent (Patent Application No: 202541070213).'
    ],
    patent: 'Patent Registered: #202541070213',
    technologies: ['React.js', 'Spring Boot', 'REST APIs', 'Java', 'PostgreSQL', 'Tailwind CSS'],
    liveUrl: 'https://au-bus-digipay.vercel.app',
    githubUrl: 'https://github.com/bunnyyadav6493/au-bus-digi-pay'
  },
  {
    id: 'education-work-path',
    title: 'Education Work Path',
    subtitle: 'Interactive Career Guidance Platform',
    description: 'A comprehensive visual career path roadmap advisor for B.Tech CSE students.',
    longDescription: 'Created a collaborative, responsive student roadmap platform that guides upcoming engineering students on curriculum progression, tool acquisition, and professional standard tech-stack alignment.',
    bullets: [
      'Developed a platform providing structured, high-fidelity career roadmaps for B.Tech students.',
      'Built using React.js and Supabase for real-time authentication, user bookmarks, and cloud data storage.',
      'Enabled students to explore career opportunities, industry trends, and academic progression plans.',
      'Designed an extremely fluid responsive timeline interface for seamless navigation across career pathways.',
      'Helped students identify suitable technologies, reference documentation, and optimal learning roadmaps.'
    ],
    technologies: ['React.js', 'Supabase', 'Tailwind CSS', 'JavaScript', 'SQL'],
    liveUrl: 'https://btechprepp.vercel.app',
    githubUrl: 'https://github.com/bunnyyadav6493/education-work-path'
  },
  {
    id: 'collegeselect',
    title: 'CollegeSelect',
    subtitle: 'EAMCET College Recommendation Platform',
    description: 'An algorithm-driven college recommender aligning admission criteria with candidate capabilities.',
    longDescription: 'Built an advanced query-based decision tool helping newly graduated secondary school students match their state EAMCET exam ranks, preferred course streams, and financial limits to the optimal colleges across the state.',
    bullets: [
      'Developed an interactive advisor recommending engineering colleges based on EAMCET ranks, budgets, and public ratings.',
      'Implemented advanced custom filtering and comparison features for side-by-side college evaluation.',
      'Built a highly intuitive responsive user interfaces with visual distribution charts for tuition rates.',
      'Helped hundreds of students make data-driven college comparison decisions prior to admission waves.',
      'Streamlines key admission and preference-filling checklists using recommendation engines.'
    ],
    technologies: ['React.js', 'JavaScript', 'Tailwind CSS', 'LocalData', 'Algorithms'],
    liveUrl: 'https://collegeselectt.vercel.app',
    githubUrl: 'https://github.com/bunnyyadav6493/collegeselect'
  }
];

export const SKILLS: Skill[] = [
  // Programming
  { name: 'Python', category: 'programming', level: 90 },
  { name: 'Java', category: 'programming', level: 85 },
  { name: 'C', category: 'programming', level: 80 },
  { name: 'C++', category: 'programming', level: 75 },
  
  // Frontend
  { name: 'React.js', category: 'frontend', level: 92 },
  { name: 'JavaScript (ES6+)', category: 'frontend', level: 88 },
  { name: 'HTML5 & CSS3', category: 'frontend', level: 95 },
  { name: 'Tailwind CSS', category: 'frontend', level: 90 },
  
  // Backend
  { name: 'Spring Boot', category: 'backend', level: 85 },
  { name: 'RESTful APIs', category: 'backend', level: 88 },
  { name: 'Java Spring MVC', category: 'backend', level: 82 },
  
  // Database
  { name: 'Supabase', category: 'database', level: 80 },
  { name: 'PostgreSQL / SQL', category: 'database', level: 84 },
  
  // Tools
  { name: 'Git & GitHub', category: 'tools', level: 88 },
  { name: 'VS Code', category: 'tools', level: 92 },
  { name: 'Cisco Packet Tracer', category: 'tools', level: 85 },
  
  // Core
  { name: 'Data Structures', category: 'core', level: 88 },
  { name: 'Algorithms', category: 'core', level: 86 },
  { name: 'Object-Oriented Programming (OOP)', category: 'core', level: 90 },
  { name: 'Operating Systems', category: 'core', level: 80 },
  { name: 'Computer Networks', category: 'core', level: 82 },
  { name: 'Problem Solving', category: 'core', level: 92 }
];

export const EDUCATION: Education[] = [
  {
    institution: 'Anurag University',
    degree: 'B.Tech in Computer Science and Engineering (Data Science)',
    period: '2023 – 2027',
    score: 'CGPA: 8.91/10',
    details: [
      'Specializing in advanced Data Science track: Machine Learning, Statistical Models, and Big Data Analytics.',
      'Active participation in technology hackathons and core development clubs.',
      'Completed coursework on Advanced Data Structures, OOP, Database Systems, Computer Networks, and Software Engineering.'
    ],
    isHighlight: true
  },
  {
    institution: 'Sri Chaitanya Junior Kalasala',
    degree: 'Class XII (Senior Secondary School)',
    period: '2021 – 2023',
    score: 'Percentage: 94.3%',
    details: [
      'Focused major field of study in Mathematics, Physics, and Chemistry (MPC).',
      'Graduated with honors in academic performance.'
    ]
  },
  {
    institution: 'Vivekananda Vidyapeet High School',
    degree: 'Class X (Secondary School Certificate)',
    period: '2021',
    score: 'CGPA: 10/10',
    details: [
      'Graduated with a perfect CGPA profile.',
      'Demonstrated high excellence in problem solving, mathematics, and extracurricular science exhibits.'
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  { name: 'CCNA: Introduction to Networks', issuer: 'Cisco Networking Academy', category: 'Cisco' },
  { name: 'CCNA: Switching, Routing and Wireless Essentials', issuer: 'Cisco Networking Academy', category: 'Cisco' },
  { name: 'CCNA: Enterprise Networking, Security and Automation', issuer: 'Cisco Networking Academy', category: 'Cisco' },
  { name: 'Networking Essentials', issuer: 'Cisco Networking Academy', category: 'Cisco' },
  { name: 'Getting Started with Cisco Packet Tracer', issuer: 'Cisco Networking Academy', category: 'Cisco' },
  { name: 'Exploring Networking with Cisco Packet Tracer', issuer: 'Cisco Networking Academy', category: 'Cisco' },
  { name: 'Python Essentials 1 and Python Essentials 2', issuer: 'Cisco / OpenEDG Python Institute', category: 'Python' },
  { name: 'Python Programming', issuer: 'Infosys Springboard', category: 'Python' },
  { name: 'Introduction to Data Science', issuer: 'Cognitive Class AI', category: 'Data Science' },
  { name: 'Data Analytics Essentials', issuer: 'Cisco Networking Academy', category: 'Data Science' },
  { name: 'Introduction to Modern AI', issuer: 'Intel', category: 'AI & Analytics' },
  { name: 'Apply AI: Analyze Customer Reviews', issuer: 'IBM / Coursera', category: 'AI & Analytics' },
  { name: 'Cyber Threat Management', issuer: 'Cisco Networking Academy', category: 'AI & Analytics' }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'Patented Technology',
    details: 'Officially completed and registered utility patent on "AU BUS DIGI PAY" under Application No: 202541070213, recognizing novel solutions in transport automation and payment systems.',
    iconName: 'Award'
  },
  {
    title: 'HackerRank Silver Badges',
    details: 'Earned competitive coding Silver Badges across Python, C, and Java libraries for solving high-level OOP and programmatic questions.',
    iconName: 'Code'
  },
  {
    title: 'Perfect Academic Standing',
    details: 'Secured perfect 10 CGPA in Class X and high 8.91 CGPA current standing in B.Tech major, showcasing persistent commitment.',
    iconName: 'BookOpen'
  }
];
