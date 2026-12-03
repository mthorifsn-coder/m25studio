export type Language = 'en' | 'id';

export interface TranslationKeys {
  nav: {
    home: string;
    about: string;
    works: string;
    expertise: string;
    contact: string;
  };
  hero: {
    brand: string;
    positioning: string;
    headline: string;
    supporting: string;
    cta: string;
    scrollIndicator: string;
    location: string;
    disciplines: string;
  };
  about: {
    title: string;
    intro: string;
    philosophy: string;
    journey: string;
    approach: string;
  };
  works: {
    title: string;
    subtitle: string;
    categories: {
      all: string;
      uiux: string;
      graphic: string;
      web: string;
      video: string;
      motion: string;
      foodbeverage: string;
      automotive: string;
      productcommercial: string;
    };
    viewProject: string;
    projectTitle: string;
    projectCategory: string;
  };
  projectDetail: {
    overview: string;
    objective: string;
    creativeDirection: string;
    process: string;
    visualShowcase: string;
    toolsUsed: string;
    previousProject: string;
    nextProject: string;
    backToWorks: string;
    role: string;
    year: string;
    category: string;
  };
  expertise: {
    title: string;
    subtitle: string;
    disciplines: {
      uiux: string;
      graphic: string;
      web: string;
      video: string;
      motion: string;
    };
    tools: string;
    toolsList: string[];
  };
  journey: {
    title: string;
    subtitle: string;
    milestones: {
      title: string;
      period: string;
      description: string;
    }[];
  };
  contact: {
    title: string;
    subtitle: string;
    headline: string;
    email: string;
    instagram: string;
    github: string;
    whatsapp: string;
    sendMessage: string;
    messageSent: string;
  };
  footer: {
    copyright: string;
    rights: string;
    backToTop: string;
    closing: string;
  };
  language: {
    en: string;
    id: string;
  };
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  thumbnail: string;
  gallery: string[];
  shortDescriptionEn: string;
  shortDescriptionId: string;
  fullDescriptionEn: string;
  fullDescriptionId: string;
  objectiveEn: string;
  objectiveId: string;
  creativeDirectionEn: string;
  creativeDirectionId: string;
  processEn: string;
  processId: string;
  tools: string[];
  roleEn: string;
  roleId: string;
  featured?: boolean;
}

export type ProjectCategory =
  | 'uiux'
  | 'graphic'
  | 'web'
  | 'video'
  | 'motion'
  | 'foodbeverage'
  | 'automotive'
  | 'productcommercial';

export interface ExpertiseItem {
  id: string;
  title: string;
  titleEn: string;
  titleId: string;
  description: string;
  descriptionEn: string;
  descriptionId: string;
  icon: string;
}

export interface ToolItem {
  id: string;
  name: string;
  icon: string;
  category: 'design' | 'development' | 'video' | 'other';
}

export interface JourneyItem {
  id: string;
  year: string;
  title: string;
  titleEn: string;
  titleId: string;
  description: string;
  descriptionEn: string;
  descriptionId: string;
  type: 'learning' | 'project' | 'course' | 'competition' | 'experiment';
}

export interface ContactInfo {
  email: string;
  instagram: string;
  github: string;
  whatsapp: string;
}

export interface SEOData {
  title: string;
  description: string;
  ogImage: string;
  url: string;
}