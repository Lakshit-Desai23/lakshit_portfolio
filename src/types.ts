export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  platform: string;
  description: string[];
  technologies: string[];
  color: string;
  layout: 'mobile' | 'web';
}

export interface Skill {
  name: string;
  category: 'mobile' | 'language' | 'backend-db' | 'scraping-data' | 'tools-dev';
  level: number; // percentage for styling
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  quickSubject: string;
  message: string;
  timestamp: string;
}
