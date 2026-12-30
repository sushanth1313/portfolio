/**
 * Verified project catalog for Sushanth Upadhya K.N.
 * Every stack item, metric, and link is grounded in actual GitHub repositories and resume records.
 */

export const PROJECTS = [
  {
    id: 'synapsa-web',
    index: '01',
    title: 'Synapsa Web',
    shortTitle: 'Synapsa Web',
    category: 'Smart India Hackathon Project',
    badge: 'SIH External Round Qualifier',
    accentColor: '#3B424D',
    description:
      'A cognitive companion and memory-enhancing web platform developed for the Smart India Hackathon, combining gamified cognitive exercises, caregiver monitoring, and an interactive 3D AI companion named NOVA.',
    problemStatement:
      'Individuals experiencing cognitive fatigue or memory decline often lack engaging, accessible digital tools that combine daily mental stimulation with caregiver visibility.',
    solution:
      'Built a React, TypeScript, and Three.js single-page application paired with an Express backend and Google GenAI integration to deliver interactive 3D companionship, gamified exercises, and caregiver tracking.',
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Three.js',
      'React Three Fiber',
      'Drei',
      'Framer Motion',
      'Zustand',
      'Recharts',
      'Express.js',
      'Google GenAI',
    ],
    features: [
      'Interactive 3D AI companion (NOVA) rendered with React Three Fiber and Drei',
      'Gamified cognitive exercises and progress visualizations using Recharts',
      'Caregiver monitoring workflows with structured TypeScript interfaces',
      'Express backend integrating Google GenAI APIs for conversational support',
    ],
    contribution:
      'Full-stack architecture, 3D interactive frontend integration, and AI API server orchestration. Qualified internal round and selected to advance to external evaluation (final result pending).',
    links: {
      live: 'https://synapsa-web.vercel.app/',
      github: 'https://github.com/sushanth1313/synapsa-web',
      backend: null,
    },
  },
  {
    id: 'smart-land-valuation-gis',
    index: '02',
    title: 'AI-Based Smart Land Valuation & Geospatial Analysis System',
    shortTitle: 'Smart Land Valuation & GIS',
    category: 'Machine Learning & Geospatial Analysis',
    badge: 'Holdout R² 0.8511',
    accentColor: '#2B3A4A',
    description:
      'A machine-learning-powered land valuation and geospatial analysis application built for Mysuru District, Karnataka, supporting property evaluation using location-related attributes and land characteristics.',
    problemStatement:
      'Land pricing across diverse localities in Mysuru District fluctuates significantly based on spatial and parcel attributes, making manual estimation inconsistent and opaque.',
    solution:
      'Engineered an end-to-end regression and GIS platform combining a React + Vite frontend with a Python Flask ML backend powered by ExtraTreesRegressor, PostgreSQL, and MongoDB infrastructure.',
    techStack: [
      'React',
      'Vite',
      'Python',
      'Flask',
      'PostgreSQL',
      'MongoDB',
      'Scikit-learn',
      'ExtraTreesRegressor',
      'Geospatial Analysis',
    ],
    metrics: [
      { label: 'Dataset Size', value: '1,050 records' },
      { label: 'Train / Holdout Split', value: '892 / 158' },
      { label: 'Holdout R²', value: '0.8511' },
      { label: 'Holdout MAE', value: '₹385.80' },
      { label: 'Cross-Validation R²', value: '0.8603' },
      { label: 'Locality GroupKFold R²', value: '0.7791' },
    ],
    features: [
      'ExtraTreesRegressor valuation pipeline trained on 1,050 Mysuru District records',
      'Spatial and locality-aware evaluation validated with GroupKFold cross-validation',
      'Interactive React + Vite geospatial frontend connected to a live Flask inference API',
      'Dual PostgreSQL and MongoDB backend infrastructure for structured and document data',
    ],
    contribution:
      'Designed the ML preprocessing and regression evaluation workflow, Flask API service, database integration, and interactive geospatial web interface.',
    links: {
      live: 'https://mini-project-mu-gray.vercel.app/',
      backend: 'https://slv-gis-backend.onrender.com/',
      github: 'https://github.com/sushanth1313/mini-project',
    },
  },
  {
    id: 'chitti-ai',
    index: '03',
    title: 'Chitti AI',
    shortTitle: 'Chitti AI',
    category: 'Full-Stack AI Chatbot',
    badge: 'Gemini + Groq Fallback',
    accentColor: '#3D3B52',
    description:
      'A full-stack conversational AI chatbot powered by the Google Gemini API with automatic real-time Google Search grounding, Groq API fallback, persistent conversation history, and user authentication.',
    problemStatement:
      'Standard LLM wrappers struggle with up-to-date factual queries and single-provider downtime when handling everyday user conversations.',
    solution:
      'Built a MERN-stack assistant featuring real-time query detection, Gemini Google Search grounding with source citations, automatic Groq fallback routing, streaming responses, and JWT authentication.',
    techStack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Gemini API',
      'Groq API',
      'JWT Authentication',
    ],
    features: [
      'Google Gemini API integration with automatic real-time Google Search grounding',
      'Resilient Groq API fallback pipeline for continuous availability',
      'Persistent multi-thread conversation history stored in MongoDB',
      'Streaming response interface, JWT authentication, and light/dark UI themes',
    ],
    contribution:
      'Architected and implemented the complete React frontend, Node.js/Express API, MongoDB persistence layer, grounding detection, and dual-provider AI fallback.',
    links: {
      live: 'https://chitiai-nine.vercel.app/',
      backend: 'https://chitiai.onrender.com/api',
      github: 'https://github.com/sushanth1313/chitiai',
    },
  },
  {
    id: 'spotify-backend',
    index: '04',
    title: 'Spotify Backend',
    shortTitle: 'Spotify Backend',
    category: 'Backend Engineering',
    badge: 'Express 5 & JWT Auth',
    accentColor: '#2E433B',
    description:
      'A modular Node.js and Express 5 REST API for user and artist authentication, music track uploads, and album CRUD management backed by MongoDB and ImageKit cloud media storage.',
    problemStatement:
      'Media streaming platforms require cleanly separated authentication, secure media upload pipelines, and relational-style album and track management.',
    solution:
      'Implemented a layered Express 5 API with dedicated auth and music controllers, HTTP-only JWT cookies, bcryptjs password hashing, Multer memory storage, and ImageKit media delivery.',
    techStack: [
      'Node.js',
      'Express 5',
      'MongoDB',
      'Mongoose',
      'JWT (HTTP Cookies)',
      'bcryptjs',
      'Multer',
      'ImageKit',
      'Jest & Supertest',
    ],
    features: [
      'User and artist registration, login, and logout with JWT stored in HTTP cookies',
      'Password hashing with bcryptjs and middleware-protected routes',
      'Audio file uploads via Multer memory storage persisted to ImageKit',
      'Album and music CRUD endpoints with Jest and Supertest API testing setup',
    ],
    contribution:
      'Designed the Express application structure, authentication flow, MongoDB/Mongoose schemas, and cloud media upload controllers.',
    links: {
      live: null,
      github: 'https://github.com/sushanth1313/backend-spotify',
    },
  },
  {
    id: 'advanced-backend-ledger',
    index: '05',
    title: 'Advanced Backend Ledger',
    shortTitle: 'Backend Ledger',
    category: 'Backend Engineering',
    badge: 'Modular Service Layer',
    accentColor: '#3B3F46',
    description:
      'A structured Node.js and Express 5 backend ledger system organizing authentication, account management, and transaction operations across clean route, controller, middleware, service, and model layers.',
    problemStatement:
      'Account and transaction backends quickly become fragile without clear separation between HTTP routing, validation middleware, business services, and database models.',
    solution:
      'Built a modular Express 5 + Mongoose architecture separating auth, account, and transaction routes with dedicated service layers, JWT cookie authentication, and Nodemailer notifications.',
    techStack: [
      'Node.js',
      'Express 5',
      'MongoDB',
      'Mongoose',
      'JWT Authentication',
      'bcryptjs',
      'Cookie Parser',
      'Nodemailer',
    ],
    features: [
      'Modular route separation across auth, account, and transaction endpoints',
      'Layered controller, service, middleware, and Mongoose data model architecture',
      'JWT cookie-based authentication with bcryptjs password hashing',
      'Transactional email notification integration via Nodemailer',
    ],
    contribution:
      'Implemented the backend architecture, Mongoose data models, account and transaction API routes, and service-layer business logic.',
    links: {
      live: null,
      github: 'https://github.com/sushanth1313/backend-ledger',
    },
  },
  {
    id: 'spy-ai',
    index: '06',
    title: 'Spy AI',
    shortTitle: 'Spy AI',
    category: 'AI Assistant · Hackathon Runner-Up',
    badge: 'CodeStorm 2026 · 2nd Place',
    accentColor: '#242933',
    description:
      'An AI chatbot application powered by Node.js, Express, and Google Gemini with live Google Search integration. Secured 2nd Place (Runner-Up) at CodeStorm 2026.',
    problemStatement:
      'Rapid hackathon prototyping demands a fast, reliable conversational AI architecture capable of grounding answers with real-time web information.',
    solution:
      'Engineered a lightweight Node.js + Express ESM backend integrating the Google GenAI SDK (`@google/genai`) and Google Search retrieval with a responsive web interface.',
    techStack: [
      'JavaScript (ESM)',
      'Node.js',
      'Express.js',
      'Google GenAI (Gemini API)',
      'Google Search Integration',
      'CORS',
    ],
    features: [
      'Express backend integrating Gemini API with live Google Search grounding',
      'Clean ESM Node.js server architecture with static frontend delivery',
      'Built and shipped under hackathon time constraints to earn 2nd Place (Runner-Up) at CodeStorm 2026',
    ],
    contribution:
      'Served as team leader and contributed approximately 80% of the end-to-end implementation.',
    links: {
      live: null,
      github: 'https://github.com/sushanth1313/spy-ai',
    },
  },
  {
    id: 'retina-ai',
    index: '07',
    title: 'Retina AI',
    shortTitle: 'Retina AI',
    category: 'Medical Imaging · Deep Learning',
    badge: 'Diabetic Retinopathy Screening',
    accentColor: '#363E48',
    description:
      'An AI imaging application that analyzes retinal fundus photographs to identify signs of diabetic retinopathy for preliminary screening, packaged with a dedicated training pipeline and Docker deployment.',
    problemStatement:
      'Early diabetic retinopathy often progresses silently, and preliminary screening support tools can help highlight retinal images that warrant clinical review.',
    solution:
      'Developed a Python and Keras image-classification workflow (`train_model.py`) paired with interactive web interfaces (`app.py`, `premium_app.py`) and a containerized Dockerfile.',
    techStack: [
      'Python',
      'Keras',
      'NumPy',
      'Pandas',
      'Pillow',
      'Matplotlib',
      'Docker',
    ],
    features: [
      'Retinal image preprocessing and deep-learning classification pipeline',
      'Dedicated model training workflow (`train_model.py`) and saved model artifacts',
      'Interactive screening interface (`app.py` / `premium_app.py`) for image upload and evaluation',
      'Containerized Docker setup for reproducible local and cloud execution',
    ],
    contribution:
      'Built the image-based classification workflow, preprocessing utilities, screening interface, and Dockerized runtime.',
    links: {
      live: null,
      github: 'https://github.com/sushanth1313/retina-ai',
    },
  },
];
