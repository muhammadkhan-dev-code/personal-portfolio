// ─────────────────────────────────────────────────────────────
// All visible content for Muhammad Khan's portfolio.
// Edit this file only — no code changes needed to update the site.
// Wording is kept short and simple. Every fact below comes from
// the resume (MUHAMMAD_KHAN_RESUME.pdf, Nov 2026). The three
// GitHub project links were checked and return 200 (6 Dec 2026).
// ─────────────────────────────────────────────────────────────

import muetLogo from '../assets/muet-logo.png'
import njvLogo from '../assets/njv-logo.png'

// Real brand icons from Devicons (jsdelivr CDN). Skills with no brand
// logo use a Lucide icon instead — see the `icon` keys in skillGroups
// ('brain', 'network', 'layers', 'languages', 'bot', 'database', 'cloud').
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

export const profile = {
  name: 'Muhammad Khan',
  role: 'Full Stack Developer',
  tagline: 'Building reliable web applications and deep learning systems that address real-world problems.',
  location: 'Jamshoro, Pakistan',
  timezone: 'Asia/Karachi',
  photo: '/profile.jpg',
  email: 'muhammadkhansw00@gmail.com',
  phone: '+92 307 2676482',
  github: 'https://github.com/muhammadkhan-dev-code',
  githubUsername: 'muhammadkhan-dev-code',
  linkedin: 'https://www.linkedin.com/in/muhammad-khan-9b907b260/',
  // Paste your Calendly or Cal.com link here to use it for "Schedule a
  // Meeting". Leave empty and the button emails a meeting request instead.
  // Frontend-only for now: the contact form sends by email. When you
  // connect a backend later, paste its URL here (for example
  // 'https://your-backend.onrender.com') and the form will save
  // messages to it instead. Leave empty until then.
  backendUrl: '',
  scheduling: '',
  resume: '/MUHAMMAD_KHAN_RESUME.pdf',
}

export const about = [
  'I am a software engineer specialising in artificial intelligence and full-stack web development. My work focuses on deep learning systems that address practical problems, from medical image analysis to predictive modelling.',
  'My expertise includes Python, JavaScript, React, Node.js, PyTorch and TensorFlow, together with databases such as MongoDB and MySQL. I am always eager to learn new technologies and to develop my skills further through collaborative teamwork.',
]

export const experience = [
  {
    role: 'Web Development Intern',
    company: 'Pakistan Career Fair / Skills4U',
    companyUrl: '',
    period: 'Aug – Oct 2026',
    location: 'Remote',
    summary:
      'Completed a 6-week web development internship and received an “Excellent” performance rating.',
    bullets: [
      'Led a group task and worked on hands-on web development assignments.',
      'Recognised for dedication, adaptability, and willingness to learn.',
    ],
  },
  {
    role: 'React Developer (Project Based)',
    company: 'Devtown',
    companyUrl: '',
    period: 'Apr 2025',
    location: 'Remote, India',
    summary:
      'Built an IPL Live Score Tracker using React and Tailwind CSS under Devtown mentorship.',
    bullets: [
      'Added real-time score updates with a responsive, mobile-friendly design.',
      'Practised React components, props, and state management in a real project.',
    ],
  },
]

export const education = [
  {
    degree: "Bachelor's in Software Engineering",
    school: 'Mehran University of Engineering and Technology (MUET)',
    schoolUrl: 'https://www.muet.edu.pk/',
    period: 'Dec 2022 – Dec 2026',
    detail: 'Jamshoro, Pakistan · CGPA: 3.56/4.00',
    logo: muetLogo,
    logoAlt: 'Mehran University of Engineering and Technology logo',
  },
  {
    degree: 'FSc Pre-Engineering',
    school: 'NJV Government Higher Secondary School',
    schoolUrl: 'https://njv.edu.pk/',
    period: '2020 – 2022',
    detail: 'Karachi, Pakistan',
    logo: njvLogo,
    logoAlt: 'NJV Government Higher Secondary School logo',
  },
]

export const skills = [
  'Python',
  'Machine Learning',
  'Deep Learning',
  'PyTorch',
  'TensorFlow',
  'CNNs',
  'NLP',
  'Agentic AI',
  'React.js',
  'Tailwind CSS',
  'Node.js',
  'Express.js',
  'FastAPI',
  'MongoDB',
  'MySQL',
  'SQL',
  'JavaScript',
  'Git',
  'GitHub',
  'Cloudinary',
  'Vercel',
  'AWS',
]

export const skillGroups = [
  { group: 'AI / ML', items: [
    { name: 'Python', icon: `${DEVICON}/python/python-original.svg` },
    { name: 'Machine Learning', icon: 'brain' },
    { name: 'Deep Learning', icon: 'network' },
    { name: 'PyTorch', icon: `${DEVICON}/pytorch/pytorch-original.svg` },
    { name: 'TensorFlow', icon: `${DEVICON}/tensorflow/tensorflow-original.svg` },
    { name: 'CNNs', icon: 'layers' },
    { name: 'NLP', icon: 'languages' },
    { name: 'Agentic AI', icon: 'bot' },
  ] },
  { group: 'Web', items: [
    { name: 'React.js', icon: `${DEVICON}/react/react-original.svg` },
    { name: 'Tailwind CSS', icon: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
    { name: 'Node.js', icon: `${DEVICON}/nodejs/nodejs-original.svg` },
    { name: 'Express.js', icon: `${DEVICON}/express/express-original.svg` },
    { name: 'FastAPI', icon: `${DEVICON}/fastapi/fastapi-original.svg` },
    { name: 'JavaScript', icon: `${DEVICON}/javascript/javascript-original.svg` },
  ] },
  { group: 'Data, Cloud & Tools', items: [
    { name: 'MongoDB', icon: `${DEVICON}/mongodb/mongodb-original.svg` },
    { name: 'MySQL', icon: `${DEVICON}/mysql/mysql-original.svg` },
    { name: 'SQL', icon: 'database' },
    { name: 'Git', icon: `${DEVICON}/git/git-original.svg` },
    { name: 'GitHub', icon: `${DEVICON}/github/github-original.svg` },
    { name: 'Cloudinary', icon: 'cloud' },
    { name: 'Vercel', icon: `${DEVICON}/vercel/vercel-original.svg` },
    { name: 'AWS', icon: `${DEVICON}/amazonwebservices/amazonwebservices-original.svg` },
  ] },
]

export const certifications = [
  { name: 'Agentic AI Certified Foundations Associate', issuer: 'Oct 2026' },
  { name: 'AWS Cloud Quest: Cloud Practitioner', issuer: 'AWS · Oct 2026' },
  { name: 'Cloud Computing', issuer: 'DigiSkills · Oct 2026' },
  { name: 'Web Development', issuer: 'Simplilearn · Oct 2025' },
  { name: 'Data Analytics and Business Intelligence', issuer: 'DigiSkills · Aug 2025' },
  { name: 'Git & GitHub', issuer: 'DataCamp · Jul 2025' },
]

// Icons for the tech shown on each project card in Latest Work.
// Same sources as the Skills icons: Devicon brand logos, or a
// Lucide icon key ('cloud', 'scan', 'youtube') where there is none.
export const techIcons = {
  'React': `${DEVICON}/react/react-original.svg`,
  'React.js': `${DEVICON}/react/react-original.svg`,
  'Tailwind CSS': `${DEVICON}/tailwindcss/tailwindcss-original.svg`,
  'FastAPI': `${DEVICON}/fastapi/fastapi-original.svg`,
  'MongoDB': `${DEVICON}/mongodb/mongodb-original.svg`,
  'Cloudinary': 'cloud',
  'PyTorch': `${DEVICON}/pytorch/pytorch-original.svg`,
  'YOLOv8': 'scan',
  'Python': `${DEVICON}/python/python-original.svg`,
  'scikit-learn': `${DEVICON}/scikitlearn/scikitlearn-original.svg`,
  'Pandas': `${DEVICON}/pandas/pandas-original.svg`,
  'Matplotlib': `${DEVICON}/matplotlib/matplotlib-original.svg`,
  'JavaScript': `${DEVICON}/javascript/javascript-original.svg`,
  'Express.js': `${DEVICON}/express/express-original.svg`,
  'YouTube Data API': 'youtube',
}

export const projects = [
  {
    name: 'KNEE-OAI — Knee Osteoarthritis Detection',
    short: 'KNEE-OAI',
    tag: 'Final Year Project',
    category: 'AI & ML',
    period: '2026',
    icon: 'activity',
    highlights: [
      'Grades knee osteoarthritis from X-rays.',
      'Compared six CNNs — DenseNet121 worked best.',
      'YOLOv8 finds the knee joint before grading.',
      'Shows the KL grade, confidence and heatmap.',
    ],
    tech: ['React', 'Tailwind CSS', 'FastAPI', 'MongoDB', 'Cloudinary', 'PyTorch', 'YOLOv8'],
    source: 'https://github.com/muhammadkhan-dev-code/knee-oai-final-year-project',
    website: '',
  },
  {
    name: 'CreditWise — Loan Approval Prediction',
    short: 'CreditWise',
    tag: 'Machine Learning',
    category: 'AI & ML',
    period: '2025',
    icon: 'trending-up',
    highlights: [
      'Predicts loan approval from 1,000 past applications.',
      'Compared Logistic Regression, KNN and Naive Bayes.',
      'Logistic Regression reached 88% accuracy.',
    ],
    tech: ['Python', 'scikit-learn', 'Pandas', 'Matplotlib'],
    source: 'https://github.com/muhammadkhan-dev-code/credit-wise-loan',
    website: '',
  },
  {
    name: 'Personal YouTube — Video Streaming Platform',
    short: 'Personal YouTube',
    tag: 'MERN Stack',
    category: 'Full-Stack',
    period: '2025',
    icon: 'youtube',
    highlights: [
      'A YouTube-style video platform.',
      'Real-time videos, live search and channel details.',
      'Playback controls and pages that load by route.',
    ],
    tech: ['React.js', 'JavaScript', 'Tailwind CSS', 'Express.js', 'MongoDB', 'YouTube Data API'],
    source: 'https://github.com/muhammadkhan-dev-code/youtube-project',
    website: '',
  },
]
