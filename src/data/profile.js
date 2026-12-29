import portraitBwImg from '@assets/images/portrait-bw.png';

/**
 * Verified personal & professional profile data for Sushanth Upadhya K.N.
 * Privacy rule: Phone number is strictly excluded from the portfolio.
 */

export const PROFILE = {
  name: 'Sushanth Upadhya K.N.',
  firstName: 'Sushanth',
  lastName: 'Upadhya K.N.',
  monogram: 'SU',
  headline: 'Full-Stack Developer | Backend Developer | AI/ML Enthusiast',
  location: 'Mysuru, Karnataka, India',
  introduction: {
    short:
      'Information Science and Engineering student building scalable full-stack applications, modular backend systems, and practical AI-powered software.',
    paragraphs: [
      'I am an Information Science and Engineering student passionate about building scalable web applications, backend systems, intelligent software, and AI-powered solutions.',
      'I enjoy solving technical problems, developing full-stack applications, exploring machine learning, and building practical products that combine software engineering with intelligent technologies.',
      'My technical focus spans backend architecture, real-time communication, data-driven applications, machine learning, and emerging AI technologies.',
    ],
  },
  portrait: {
    src: portraitBwImg,
    alt: 'Sushanth Upadhya K.N. — Black-and-white editorial executive portrait',
  },
  education: {
    degree: 'Bachelor of Engineering — Information Science and Engineering',
    institution: 'Seshadripuram Institute of Technology',
    academicContext: 'Third Year (Expected Graduation: 2028)',
    cgpa: '8.13 / 10',
  },
  leadership: {
    role: 'Technical Head',
    organization: 'Velquorise',
    context: 'ISE Department Technical Club, Seshadripuram Institute of Technology',
  },
  interests: [
    'Backend Architecture',
    'Real-Time Communication',
    'Data-Driven Applications',
    'Machine Learning',
    'Emerging AI Technologies',
  ],
  certifications: [
    {
      issuer: 'IBM',
      title: 'Python Certification',
      detail: 'Python programming fundamentals and problem-solving.',
    },
    {
      issuer: 'Udemy',
      title: 'RDBMS Certificate',
      detail: 'Relational database concepts, SQL operations, and structured data management.',
    },
    {
      issuer: 'Infosys Springboard',
      title: 'AI / GenAI Certifications',
      detail: 'AI foundations, Generative AI, and applied AI concepts.',
    },
  ],
  contact: {
    github: 'https://github.com/sushanth1313',
    githubHandle: 'github.com/sushanth1313',
    linkedin: 'https://www.linkedin.com/in/sushanth-upadhya-kn/',
    linkedinHandle: 'linkedin.com/in/sushanth-upadhya-kn',
    email: 'sushanthupadhyakn@gmail.com',
    resumeUrl: '/Sushanth_Upadhya_Resume.pdf',
  },
};

export const ROOMS = [
  { id: 'landing', label: 'Home', doorLabel: null, index: '00' },
  { id: 'entrance', label: 'Entrance', doorLabel: 'ENTER', index: '00' },
  { id: 'hallway', label: 'Hallway', doorLabel: null, index: '00' },
  { id: 'about', label: 'About', doorLabel: 'ABOUT', index: '01', z: -6, side: 'left' },
  { id: 'skills', label: 'Skills', doorLabel: 'SKILLS', index: '02', z: -12, side: 'right' },
  { id: 'projects', label: 'Projects', doorLabel: 'PROJECTS', index: '03', z: -18, side: 'left' },
  { id: 'achievements', label: 'Achievements', doorLabel: 'ACHIEVEMENTS', index: '04', z: -24, side: 'right' },
  { id: 'contact', label: 'Contact', doorLabel: 'CONTACT', index: '05', z: -31, side: 'center' },
];
