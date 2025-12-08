export interface ResumeData {
  header: {
    name: string;
    title: string;
    email: string;
    phone: string;
    links: string[];
  };
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  date: string;
  bullets: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  date: string;
}
