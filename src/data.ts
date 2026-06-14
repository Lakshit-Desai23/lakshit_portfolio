import { Experience, Project, Skill } from './types';

export const personalInfo = {
  name: 'Lakshit Desai',
  title: 'Software Developer',
  subtitle: 'Specializing in Cross-Platform Mobile Applications & Automated Data Systems',
  phone: '+91 9574364019',
  email: 'lakshitdesai23@gmail.com',
  location: 'Ahmedabad, Gujarat, 380015',
  github: 'https://github.com/lakshit-desai', // Assuming standard github
  linkedin: 'https://linkedin.com/in/lakshit-desai', // Assuming standard linkedIn
  summary: 'Software Developer specializing in React Native development, building high-performance cross-platform mobile applications for Android and iOS. Experienced in API integration, app deployment to the Google Play Store and Apple App Store, testing, and performance optimization. Additionally skilled in Python web scraping using BeautifulSoup, Scrapy, and Pandas for automated data solutions.',
  education: {
    college: 'PKM College',
    degree: 'Bachelor of Computer Applications',
    period: '2020 - 2023',
    grade: 'First Class'
  }
};

export const skillsData: Skill[] = [
  // Mobile Category
  { name: 'React Native', category: 'mobile', level: 95 },
  { name: 'Flutter', category: 'mobile', level: 85 },
  { name: 'Android (Java/Kotlin)', category: 'mobile', level: 80 },
  { name: 'iOS Development', category: 'mobile', level: 75 },
  { name: 'FCM Push Notifications', category: 'mobile', level: 90 },
  { name: 'Store Deployment (Play/App Store)', category: 'mobile', level: 92 },

  // Languages
  { name: 'JavaScript (ES6+)', category: 'language', level: 92 },
  { name: 'TypeScript', category: 'language', level: 88 },
  { name: 'Python', category: 'language', level: 85 },
  { name: 'Java', category: 'language', level: 78 },
  { name: 'Dart', category: 'language', level: 82 },
  { name: 'SQL / PostgreSQL', category: 'language', level: 80 },

  // Backend & APIs
  { name: 'REST API Integration', category: 'backend-db', level: 95 },
  { name: 'Firebase (Auth/Firestore)', category: 'backend-db', level: 90 },
  { name: 'Axios / Fetch API', category: 'backend-db', level: 94 },
  { name: 'JSON Handling & Parsing', category: 'backend-db', level: 96 },
  { name: 'Django', category: 'backend-db', level: 78 },

  // Scraping & Data Solutions
  { name: 'BeautifulSoup', category: 'scraping-data', level: 92 },
  { name: 'Scrapy', category: 'scraping-data', level: 88 },
  { name: 'Selenium WebDriver', category: 'scraping-data', level: 84 },
  { name: 'Pandas', category: 'scraping-data', level: 85 },
  { name: 'NumPy', category: 'scraping-data', level: 80 },
  { name: 'Automated Data Extraction', category: 'scraping-data', level: 90 },

  // Tools & Dev Environment
  { name: 'Git & GitHub', category: 'tools-dev', level: 90 },
  { name: 'Android Studio', category: 'tools-dev', level: 85 },
  { name: 'Postman API Client', category: 'tools-dev', level: 92 },
  { name: 'VS Code', category: 'tools-dev', level: 94 },
  { name: 'Xcode & iOS Emulator', category: 'tools-dev', level: 80 }
];

export const experiencesData: Experience[] = [
  {
    id: 'exp1',
    role: 'Mobile Application Developer',
    company: 'Technodha Inovation Pvt. Ltd.',
    location: 'Ahmedabad',
    period: 'April - 2026 to Present',
    description: [
      'Developed cross-platform mobile applications using React Native, achieving excellent responsive screen transitions and robust application performance.',
      'Integrated complex REST APIs using Axios and Fetch to pull dynamic real-time banking and credential data securely.',
      'Implemented transactional push notifications using Firebase Cloud Messaging (FCM) to update users instantly on alerts.',
      'Optimized application bundle rendering and caching strategies, successfully reducing screen load time by 30%.',
      'Managed end-to-end publishing pipelines for updates on the Google Play Store and Apple App Store.'
    ],
    skills: ['React Native', 'REST API Integration', 'Axios / Fetch API', 'FCM Push Notifications', 'Store Deployment (Play/App Store)']
  },
  {
    id: 'exp2',
    role: 'Jr Software Developer',
    company: 'Bankai Informatics Pvt. Ltd.',
    location: 'Ahmedabad',
    period: 'June - 2024 to April - 2026',
    description: [
      'Engineered cross-platform commercial mobile applications using customized React Native modules and layouts.',
      'Wrote secure network communication layers connecting third-party banking ledger APIs with dynamic UI state updates.',
      'Configured custom Firebase project rules and security patterns for unified messaging notifications across Android and iOS.',
      'Conducted memory leak profiling and diagnostic audits to boost visual scrolling performance and application startup speeds.',
      'Coordinated with product owners to deploy, release, and maintain active test flights on both major app stores.'
    ],
    skills: ['React Native', 'TypeScript', 'REST API Integration', 'Firebase (Auth/Firestore)', 'Store Deployment (Play/App Store)']
  },
  {
    id: 'exp3',
    role: 'Jr Software Engineer',
    company: 'Twocompo Technologies Private Limited',
    location: 'Ahmedabad',
    period: 'Oct - 2023 to June - 2024',
    description: [
      'Created automated Python automation scripts utilizing BeautifulSoup and Scrapy to aggregate external business web data.',
      'Utilized Pandas datasets to scrub, clean, and organize complex scraped unstructured JSON outputs into streamlined reports.',
      'Built and refined lightweight Android utilities using Java and Kotlin with proper lifecycle callbacks in Android Studio.',
      'Designed responsive modular layouts and embedded simple persistent databases matching Android Material Design guidelines.'
    ],
    skills: ['Python', 'BeautifulSoup', 'Scrapy', 'Pandas', 'Android (Java/Kotlin)', 'Android Studio']
  },
  {
    id: 'exp4',
    role: 'Internship',
    company: 'Maxgen Technology Private Limited',
    location: 'Ahmedabad',
    period: 'Feb - 2023 to Sep - 2023',
    description: [
      'Developed and structured reliable web scraping bots using BeautifulSoup and Python libraries.',
      'Assisted in data cleansing workflows by utilizing Pandas and NumPy matrices to clean dirty scraped lists.',
      'Maintained localized system logs, handled bot exception states, and improved web crawler page-navigation speeds.'
    ],
    skills: ['Python', 'BeautifulSoup', 'Pandas', 'NumPy', 'Automated Data Extraction']
  }
];

export const projectsData: Project[] = [
  {
    id: 'proj1',
    title: 'EasyMIS Banking Application',
    category: 'Mobile App',
    platform: 'React Native | Android - iOS',
    description: [
      'Designed and engineered a secured financial and MIS client portal linking ledger values with user accounts.',
      'Built interactive real-time reports with interactive data graphs displaying monthly expense details and transaction alerts.',
      'Constructed modular and highly reusable interface widgets with secure authentication headers for session integrity.',
      'Leveraged advanced client caching to enable fast, offline-first balance reviews and robust state management.'
    ],
    technologies: ['React Native', 'JavaScript', 'REST API Integration', 'Axios', 'State Management'],
    color: '#10b981', // emerald green for banking
    layout: 'mobile'
  },
  {
    id: 'proj2',
    title: 'MobiPro Banking Application',
    category: 'Mobile App',
    platform: 'Android Studio | Java & Kotlin',
    description: [
      'Developed native mobile banking application using high-fidelity modern UI views and layouts in Android Studio.',
      'Integrated secure login and dynamic two-factor verification to secure financial credentials.',
      'Implemented push alert notifications utilizing Firebase Cloud Messaging (FCM) to trigger instant alerts upon transactional updates.',
      'Constructed highly structured JSON parsers to ensure flawless parsing of heavy backend network feeds.'
    ],
    technologies: ['Android SDK', 'Java', 'Kotlin', 'Firebase (FCM)', 'REST API', 'JSON Handling'],
    color: '#06b6d4', // cyan
    layout: 'mobile'
  },
  {
    id: 'proj3',
    title: 'Restaurant Application',
    category: 'Mobile App',
    platform: 'Flutter | Dart',
    description: [
      'Crafted an intuitive, high-performance visual ordering mobile app with instant cart updates and order trackers.',
      'Built reactive custom navigation cards with beautiful transition motions to optimize item viewing screens.',
      'Parsed dynamic restaurant menus and custom option structures using custom-coded JSON handler classes.',
      'Deployed a fully responsive visual architecture adapting perfectly to low-resolution legacy mobile screens.'
    ],
    technologies: ['Flutter', 'Dart', 'REST API', 'JSON Handling', 'Responsive UI'],
    color: '#f97316', // orange
    layout: 'mobile'
  },
  {
    id: 'proj4',
    title: 'E-Commerce Website',
    category: 'Full-Stack Web',
    platform: 'Django | Python & Databases',
    description: [
      'Engineered a fast, database-driven visual shopping center supporting multiple user types and administrator metrics.',
      'Built custom dashboard modules offering instant product insertions, active stock audits, and real-time transaction reports.',
      'Utilized Django ORM mapped to structured databases for robust ACID compliance and relational indexing.',
      'Integrated user registration, session validation, active checkouts, and custom security filters.'
    ],
    technologies: ['Django', 'Python', 'ORM', 'PostgreSQL', 'HTML/CSS', 'Sessions'],
    color: '#3b82f6', // blue
    layout: 'web'
  },
  {
    id: 'proj5',
    title: 'Auto Web Scraping System',
    category: 'Automation Tool',
    platform: 'Python | BeautifulSoup & Selenium',
    description: [
      'Engineered an automatic data harvester with custom crawling rate limiters, proxy loops, and response checkers.',
      'Extracted critical structured data fields from heavy, dynamically updating AJAX business directories using Selenium.',
      'Transformed millions of unstable crawled listings into highly structured CSV files via clean Pandas transformations.',
      'Programmed advanced error recoveries to automatically restart broken data pipelines upon host rate limiting.'
    ],
    technologies: ['Python', 'BeautifulSoup', 'Selenium', 'Pandas', 'Data Cleaning'],
    color: '#a855f7', // purple
    layout: 'web'
  }
];
