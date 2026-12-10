export const profile = {
  name: 'Sahal Saman',
  first: 'Sahal',
  last: 'Saman',
  roles: ['Full Stack Developer', 'Frontend Engineer', 'Vibe Coder'],
  email: 'sahalsamankc@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sahal-saman/',
  github: 'https://github.com/sahalsaman',
  location: 'Calicut, Kerala, India',
  summary:
    'I build dynamic web applications end to end, from pixel-precise interfaces in React, Angular and Next.js to the Node.js services and databases behind them. I care about clean code, fast experiences, and shipping things people actually enjoy using.',
}

export const experience = [
  {
    period: 'Jul 2025 — Jun 2026',
    company: 'Hash Connect Integrated Services',
    role: 'Software Engineer',
    blurb:
      'Built store locators, retail media network apps and enterprise web apps for global brands including Dell, Acer, MSI, CEAT and Britannia.',
    tags: ['React', 'Next.js', 'Node.js', 'MSSQL'],
  },
  {
    period: 'Freelance · Ongoing',
    company: 'Independent Projects',
    role: 'Full Stack Developer',
    blurb:
      'Design and build complete products for travel, property and retail clients: booking engines with live flight APIs, agency CRM/ERP suites, rental management and cloud billing, wired to payments, maps, messaging and auth.',
    tags: ['React', 'Node.js', 'Stripe', 'Razorpay', 'Redis'],
  },
  {
    period: 'Jun 2022 — Jul 2025',
    company: 'Stunntech Innovations',
    role: 'Software Engineer',
    blurb:
      'Shipped ten-plus products across healthcare, AI/ML training, marketplaces, social, audio and education, owning features from UI to API.',
    tags: ['Angular', 'React', 'Express', 'MongoDB'],
  },
]

export type Project = { name: string; desc: string; org: string; link?: string }

export const projects: Project[] = [
  { name: 'Voibee Holidays', desc: 'Flight, hotel and holiday package booking', org: 'Freelance' },
  { name: 'Travel Portal', desc: 'CRM, ERP, LMS and booking engine for travel agencies', org: 'Freelance' },
  { name: 'Hayya', desc: 'Qatar holiday package booking engine', org: 'Freelance' },
  { name: 'Rentities', desc: 'Rental property management app', org: 'Freelance' },
  { name: 'Retail Shop Billing', desc: 'Cloud billing and inventory for retail stores', org: 'Freelance' },
  { name: 'Event Finance Manager', desc: 'Budgeting and expense tracking for events', org: 'Freelance' },
  { name: 'Art Fest Manager', desc: 'Arts festival competition management', org: 'Freelance' },
  { name: 'Dell RMN App', desc: 'Retail media network platform', org: 'Hash Connect' },
  { name: 'Dell Web App', desc: 'Enterprise web application', org: 'Hash Connect' },
  { name: 'Acer RMN App', desc: 'Retail media network platform', org: 'Hash Connect' },
  { name: 'MSI Store Locator', desc: 'Map-driven store discovery', org: 'Hash Connect' },
  { name: 'CEAT Store Locator', desc: 'Dealer and store finder', org: 'Hash Connect' },
  { name: 'Britannia Web App', desc: 'Consumer brand web app', org: 'Hash Connect' },
  { name: 'RetailCX', desc: 'Retail customer experience suite', org: 'Hash Connect' },
  { name: 'XEN.AI', desc: 'AI and ML training app', org: 'Stunntech' },
  { name: 'Kaigo', desc: 'Care worker management', org: 'Stunntech' },
  { name: 'CloudCompete', desc: 'Cloud marketplace', org: 'Stunntech' },
  { name: 'GigsNearMe', desc: 'Freelance jobs platform', org: 'Stunntech' },
  { name: 'Soterio', desc: 'Holiday planning social app', org: 'Stunntech' },
  { name: 'Cookdom', desc: 'Cooking learning app', org: 'Stunntech' },
  { name: 'Hiswill', desc: 'Audio platform', org: 'Stunntech' },
  { name: 'Etheraguru', desc: 'Institute management', org: 'Stunntech' },
  { name: 'Uxtoggle', desc: 'UX/UI design case study', org: 'Stunntech' },
  {
    name: 'Fpay',
    desc: 'Payment using fingerprint',
    org: 'Academic',
    link: 'https://github.com/sahalsaman/f-pay',
  },
]

export const skills = [
  {
    title: 'Frontend',
    items: ['React.js', 'Angular', 'Next.js', 'Remix', 'Electron', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'Next.js', 'Remix'] },
  { title: 'Data', items: ['MongoDB', 'Microsoft SQL Server', 'Redis'] },
  {
    title: 'Cloud & Tools',
    items: ['AWS', 'Azure', 'Google Cloud', 'Firebase', 'Cloudflare', 'Vercel', 'Git', 'Jenkins', 'Postman', 'Swagger'],
  },
  { title: 'AI-native workflow', items: ['Claude Code', 'Antigravity', 'Codex', 'Gemini AI Studio'] },
  {
    title: 'Third-party integrations',
    items: [
      'Stripe',
      'Razorpay',
      'Benzy flight API',
      'Google Maps',
      'Google Business Profile',
      'Gemini API',
      'Firebase Auth',
      'AWS Cognito',
      'Auth0',
      'WhatsApp API',
      'Email & SMS gateways',
      'Cloudinary',
      'AWS S3',
    ],
  },
]

export const marquee = [
  'React',
  'Angular',
  'Next.js',
  'Node.js',
  'TypeScript',
  'MongoDB',
  'Express',
  'Remix',
  'Electron',
  'Redis',
  'Stripe',
  'Razorpay',
  'Firebase',
  'Cloudflare',
  'AWS',
  'Claude Code',
]
