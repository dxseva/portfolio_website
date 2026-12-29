import joyband from '../assets/joyband.webp'
import mintrans from '../assets/logos/mintrans.png'
import skipio from '../assets/logos/skipio.png'
import tbc from '../assets/logos/tbc.png'
import webster from '../assets/logos/webster.png'

// All site content lives here. Edit this file to update the site.

export const links = {
  email: 'djbseva@gmail.com',
  github: 'https://github.com/dxseva',
  linkedin: 'https://www.linkedin.com/in/sevinch-djabbarova-b24580286/',
  resume: '/Sevinch_Djabbarova_CV.pdf',
}

const repo = (name: string) => `${links.github}/${name}`

export const intro =
  'I analyze data and design how AI agents talk to people. My background is in computer science at Webster University in Tashkent, and I’m now training as a data analyst at TBC Uzbekistan.'

export const places = ['TBC Uzbekistan', 'Skipio', 'Digital Transport Center', 'School 21', 'Webster University']

export const achievements = [
  { title: 'National Transport Hackathon', text: '1st place, Data Analytics track', when: 'Aug 2026' },
  { title: 'SheCodes Hackathon', text: '1st place, AI career development system built in 48 hours', when: 'Mar 2026' },
]

export const experience = [
  {
    logo: tbc,
    role: 'Data Analytics Trainee',
    org: 'TBC Uzbekistan, Data Analytics 3.0 internship program',
    period: 'Sep 2026 – Present',
    summary: 'A 10-module internship taught by TBC’s own analysts, with a product analyst as my mentor',
    points: [
      'Foundations: data platforms, SQL, Excel, Python, probability and statistics.',
      'Applied analytics: A/B testing, BI visualization, and product, event and risk analytics.',
      'Complete projects that put these topics into practice.',
      'Paired with a current TBC product analyst who guides my professional development.',
      'Selected through competitive admission.',
    ],
    tags: ['SQL', 'Python', 'Excel', 'A/B testing', 'BI tools', 'Product analytics'],
  },
  {
    logo: mintrans,
    role: 'Data Analyst, hackathon project implementation',
    org: 'Digital Transport Center, Ministry of Transport of Uzbekistan',
    period: 'Aug – Sep 2026',
    summary: 'Invited for three weeks to implement Vector, our winning hackathon platform',
    points: [
      'Adapted the prototype to the center’s real transit data for route diagnostics and demand analysis.',
      'Used no simulated or imputed values, so every output traces back to a source record.',
    ],
    tags: ['PTV Visum', 'OD matrices', 'Transit data'],
  },
  {
    logo: skipio,
    role: 'Conversational AI Agent Engineer',
    org: 'Skipio.com, remote',
    period: 'Aug 2025 – Present',
    summary:
      'Design, optimize, and scale production-grade conversational AI agents across voice, chat, and SMS, with a focus on reliability, conversational logic, and real-world performance',
    points: [
      'Design and maintain system prompts, conversation flows, and decision-making logic for AI agents across multiple industries.',
      'Investigate complex agent failures through transcript analysis, controlled testing, and root cause analysis.',
      'Develop structured solutions for time-sensitive logic, appointment scheduling, call routing, and knowledge retrieval.',
      'Conduct regression and edge-case testing to improve agent reliability and behavioral consistency.',
      'Implement and validate scalable AI agent configurations across hundreds of business locations.',
      'Collaborate with cross-functional teams to translate client requirements into reliable conversational AI solutions.',
    ],
    tags: ['Prompt Engineering', 'Conversational AI', 'LLM Evaluation', 'Conversation Architecture', 'AI Quality Assurance', 'Production Deployment'],
  },
  {
    logo: webster,
    role: 'Python Instructor and IT Club Co-coordinator',
    org: 'Webster University IT Club',
    period: '2024 – 2025',
    summary: 'Designed and taught a Python fundamentals course for 22 students',
    points: ['Covered core concepts up to OOP and led three hands-on projects.', 'Co-coordinated the club for students interested in analytics and software development.'],
    tags: ['Python', 'OOP', 'Teaching'],
  },
]

export const education: { title: string; text: string; when: string; gpa?: string }[] = [
  { title: 'Webster University', text: 'B.S. in Computer Science', when: 'Sep 2023 – Dec 2026', gpa: '3.49' },
  { title: 'School 21', text: 'Data Science Program', when: 'Mar 2025 – Oct 2026' },
]

export const skills = [
  ['Programming', 'Python, SQL, C++, Bash'],
  ['Data and ML', 'Pandas, NumPy, scikit-learn, Matplotlib, Jupyter'],
  ['Tools', 'PostgreSQL, Docker, Google Sheets'],
  ['Languages', 'Uzbek (native), Russian (C2), English (C1)'],
]

export type Art = 'transit' | 'match' | 'plate' | 'split'

export const projects: { name: string; text: string; tags: string[]; art?: Art; image?: string; imageAlt?: string; url?: string }[] = [
  {
    name: 'Joyband',
    text: 'Getting a table in Tashkent usually means calling around. Joyband lets guests book on the web and confirm in Telegram. I co-founded it with two teammates at the 48-hour Zero to One AI Hackathon, and I work on the product’s database and the restaurant directory on the home page. We are still building it and have made our first sales.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Telegram Bot API'],
    image: joyband,
    imageAlt: 'Joyband home page and a confirmed booking on two phones',
    url: 'https://github.com/asilbek-0311/zero_to_one',
  },
  {
    name: 'SkillSync Pro',
    text: 'Matches your goals in English to live Russian job posts, then maps the skill gap into a learning roadmap.',
    tags: ['Python', 'Sentence Transformers', 'FastAPI'],
    art: 'match',
    url: repo('skillsync_v2'),
  },
  {
    name: 'Vector',
    text: 'A public transit analytics platform. It won 1st place in Data Analytics at the National Transport Hackathon and was then adapted to real data at the Digital Transport Center.',
    tags: ['Route diagnostics', 'Demand analysis', 'PTV Visum'],
    art: 'transit',
  },
  {
    name: 'Food Nutrition Intelligence',
    text: 'Predicts how a dish will be rated from its ingredients, breaks down the nutrition and suggests similar recipes.',
    tags: ['Python', 'scikit-learn', 'USDA API'],
    art: 'plate',
    url: repo('Food-Nutrition-Intelligence'),
  },
  {
    name: 'Newsfeed A/B test',
    text: 'Tests whether a newsfeed makes students start assignments earlier, on real behavior data.',
    tags: ['SQLite', 'Pandas', 'A/B testing'],
    art: 'split',
    url: repo('SQL-and-Pandas-Data-Analysis-Project'),
  },
  {
    name: 'Student Behavior Analytics',
    text: 'Ten notebooks on how students use a learning platform, from line charts to an animated race.',
    tags: ['Matplotlib', 'Seaborn', 'Plotly'],
    url: repo('Student-Behavior-Analytics'),
  },
  {
    name: 'Machine Learning Advanced Techniques',
    text: 'Predicts the weekday of a commit, with regularization, hyperparameter search and ensembles in a clean pipeline.',
    tags: ['scikit-learn', 'Pipelines'],
    url: repo('Machine-Learning-Advanced-Techniques'),
  },
  {
    name: 'Financial Data Profiler',
    text: 'Pulls market data by scraping, yfinance and direct API calls, and profiles where the time goes.',
    tags: ['yfinance', 'BeautifulSoup', 'pytest'],
    url: repo('Fin-Data-Profiler'),
  },
  {
    name: 'Python Performance Benchmarking Suite',
    text: 'Compares comprehensions, generators and built-in collections on time and memory.',
    tags: ['timeit', 'resource'],
    url: repo('Python-Performance-Benchmarking-Suite'),
  },
  {
    name: 'Hospital Management System',
    text: 'Registers patients and books appointments against doctors’ weekly schedules.',
    tags: ['Python', 'JSON'],
    url: repo('hospital_management_system'),
  },
]

// Public repositories by main language, counted on 29 Dec 2026.
export const github = {
  total: 18,
  languages: [
    ['Jupyter Notebook', 6],
    ['Python', 6],
    ['C', 1],
    ['C++', 1],
    ['Shell', 1],
  ] as [string, number][],
  more: [
    { name: 'Machine-Learning-Fundamentals', text: 'From binary classification to clustering' },
    { name: 'FeedStat-Analyzer', text: 'Parsing and analyzing feed view logs' },
    { name: 'Hunter-Data-Processing-Project', text: 'Bash pipeline for HeadHunter vacancies' },
    { name: 'common-utilities-module', text: 'C utilities, an early School 21 project' },
  ].map((r) => ({ ...r, url: repo(r.name) })),
}
