export interface Service {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  process: string[];
  icon: string; // Lucide icon identifier
  category: "Residential" | "Commercial" | "Municipal" | "Non-Profit" | "Consulting";
  impact: string;
}

export interface ImpactMetric {
  id: string;
  label: string;
  value: string;
  unit?: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  message: string;
  rating: number;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  description: string;
  beforeDescription: string;
  afterDescription: string;
  beforeUrl: string;
  afterUrl: string;
  stats: { label: string; value: string }[];
  location: string;
  duration: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
}
