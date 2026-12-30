/**
 * Verified personal & professional profile data for Sushanth Upadhya K N.
 * Privacy rule: Phone number is strictly excluded from the portfolio.
 */

export const PROFILE = {
  name: 'Sushanth Upadhya K N',
  firstName: 'Sushanth',
  lastName: 'Upadhya K N',
  monogram: 'SU',
  headline: 'Full Stack Developer | AI/ML Enthusiast',
  location: 'Mysuru, Karnataka, India',
  introduction: {
    short:
      'B.E. Information Science & Engineering student designing modular backend architectures, responsive full-stack web apps, and applied ML/AI systems.',
    paragraphs: [
      'I build full-stack web applications and backend systems with a focus on clean API architecture, reliable data modeling, and practical machine learning integration.',
      'My work spans Node.js/Express and Flask backends, React interfaces, geospatial valuation modeling in Scikit-learn, and real-time Gemini-grounded AI tools—backed by 180+ solved LeetCode problems in Java and Python.',
      'At Seshadripuram Institute of Technology (CGPA 8.13), I serve as Technical Head of Velquorise, the ISE Department Technical Club, where I lead technical initiatives alongside building production-ready software.',
    ],
  },
  portrait: {
    src: '/portrait-bw.webp',
    avif: '/portrait-bw.avif',
    webp: '/portrait-bw.webp',
    fallback: '/portrait-bw.png',
    width: 1229,
    height: 1280,
    alt: 'Sushanth Upadhya K N — Black-and-white editorial executive portrait',
  },
  education: {
    degree: 'B.E. Information Science and Engineering',
    institution: 'Seshadripuram Institute of Technology',
    academicContext: 'Third Year (Expected Graduation: 2028)',
    cgpa: '8.13',
  },
  leadership: {
    role: 'Technical Head',
    organization: 'Velquorise',
    context: 'ISE Department Technical Club, Seshadripuram Institute of Technology',
  },
  interests: [
    'Backend Architecture',
    'Full-Stack Systems',
    'Applied Machine Learning',
    'Real-Time Communication',
    'Data-Driven Web Applications',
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
