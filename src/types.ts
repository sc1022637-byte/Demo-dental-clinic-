export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  accentColor: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  sub: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  beforeImg: string;
  afterImg: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
