export const SITE_CONFIG = {
  studioName: 'GlyphMax',
  tagline: 'Software & Project Engineering',
  teamSummary:
    'Freelance engineering studio delivering websites, custom web apps, Android apps, business management systems, AI solutions, and academic project guidance.',
  googleFormUrl: 'https://forms.gle/aa8qMrcv8CLQMygn6',
};

export const DOMAINS_AND_STACKS = [
  {
    id: 'websites',
    code: 'DOM-01',
    accent: '#0d9488',
    domain: 'Websites',
    summary:
      'Business sites, portfolios, landing pages and online stores. Fast, mobile-friendly and easy to update.',
    techStack: ['React', 'Vite', 'HTML5 / CSS3', 'Responsive UI', 'SEO Ready'],
  },
  {
    id: 'web-apps',
    code: 'DOM-02',
    accent: '#1d4ed8',
    domain: 'Web Apps & Software',
    summary:
      'Custom tools for your workflow: dashboards, booking, orders, admin panels and customer portals.',
    techStack: ['React', 'TypeScript', 'REST APIs', 'Node.js / Spring Boot', 'MySQL'],
  },
  {
    id: 'android-apps',
    code: 'DOM-03',
    accent: '#15803d',
    domain: 'Android Apps',
    summary:
      'Mobile apps for shops, schools, services and delivery, built around your needs.',
    techStack: ['Kotlin / Java', 'React Native', 'Firebase', 'REST APIs', 'SQLite'],
  },
  {
    id: 'billing-inventory',
    code: 'DOM-04',
    accent: '#b45309',
    domain: 'Billing & Inventory',
    summary:
      'GST-ready invoicing, stock tracking, customer records and sales reports.',
    techStack: ['React', 'Spring Boot', 'MySQL', 'PDF Invoicing', 'Analytics'],
  },
  {
    id: 'management-systems',
    code: 'DOM-05',
    accent: '#7c3aed',
    domain: 'Management Systems',
    summary:
      'School, college, clinic, gym and hostel software for attendance, fees, records and reports.',
    techStack: ['React + Vite', 'Spring Boot', 'MySQL', 'Role Auth', 'Reports'],
  },
  {
    id: 'ai-solutions',
    code: 'DOM-06',
    accent: '#be123c',
    domain: 'AI Solutions',
    summary:
      'Chatbots, WhatsApp bots, automation and data dashboards that save time and give insight.',
    techStack: ['Python', 'FastAPI', 'Chatbot / WhatsApp APIs', 'Automation', 'Dashboards'],
  },
  {
    id: 'academic-guidance',
    code: 'DOM-07',
    accent: '#0f172a',
    fullWidth: true,
    domain: 'Academic Project Guidance for Students',
    summary:
      'Mini and final-year projects in Web, Android, AI/ML and Data Analytics, with source code, documentation and guidance so students understand and can explain what they submit.',
    techStack: ['Web', 'Android', 'AI / ML', 'Data Analytics', 'Documentation & Viva Prep'],
  },
];

export const PLANNED_PROJECTS = [
  {
    id: 1,
    code: 'PRJ-01',
    title: 'GST Billing & Multi-Store Inventory Suite',
    domain: 'Billing & Inventory',
    purposeTag: 'Enterprise',
    description:
      'GST-ready invoicing, stock alerts, supplier purchase orders, customer ledgers, and daily sales reporting.',
    techStack: ['React', 'Vite', 'Spring Boot', 'MySQL'],
    demoUrl: '',
  },
  {
    id: 2,
    code: 'PRJ-02',
    title: 'Campus Attendance, Fees & Hostel Portal',
    domain: 'Management Systems',
    purposeTag: 'Enterprise / Institution',
    description:
      'Unified school and college portal covering student attendance, fee receipts, hostel rooms, and term reports.',
    techStack: ['React', 'Spring Boot', 'MySQL'],
    demoUrl: '',
  },
  {
    id: 3,
    code: 'PRJ-03',
    title: 'Local Store & Delivery Android Companion',
    domain: 'Android Apps',
    purposeTag: 'Business',
    description:
      'Mobile ordering, live delivery status updates, shop catalog management, and push notifications.',
    techStack: ['Kotlin', 'Firebase', 'REST APIs'],
    demoUrl: '',
  },
  {
    id: 4,
    code: 'PRJ-04',
    title: 'WhatsApp Automation & Support AI Bot',
    domain: 'AI Solutions',
    purposeTag: 'Enterprise',
    description:
      'Automated customer FAQ replies, appointment booking via WhatsApp, and live inquiry analytics dashboard.',
    techStack: ['Python', 'FastAPI', 'React', 'Bot APIs'],
    demoUrl: '',
  },
  {
    id: 5,
    code: 'PRJ-05',
    title: 'Clinic Booking & Digital Record Desk',
    domain: 'Web Apps & Software',
    purposeTag: 'Business',
    description:
      'Outpatient appointment scheduling, patient visit history, digital prescriptions, and billing summary.',
    techStack: ['React', 'Vite', 'MySQL'],
    demoUrl: '',
  },
  {
    id: 6,
    code: 'PRJ-06',
    title: 'Final-Year AI/ML & Web Capstone Blueprint',
    domain: 'Academic Project Guidance for Students',
    purposeTag: 'Student',
    description:
      'Complete academic build with clean code, architecture diagrams, documentation, and guided viva walkthroughs.',
    techStack: ['React', 'Python / Java', 'AI / ML', 'MySQL'],
    demoUrl: '',
  },
];
