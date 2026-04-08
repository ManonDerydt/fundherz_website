export interface ChartDataPoint {
  name: string;
  value: number;
  label?: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  amount: string;
  duration: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  icon: string;
  title: string;
  description: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}
