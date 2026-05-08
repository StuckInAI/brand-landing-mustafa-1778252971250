export type NavLink = {
  label: string;
  href: string;
};

export type Feature = {
  icon: string;
  title: string;
  description: string;
};

export type PricingPlan = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  badge?: string;
};

export type JobOpening = {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
};

export type Testimonial = {
  name: string;
  role: string;
  avatar: string;
  quote: string;
};

export type SocialLink = {
  name: string;
  url: string;
  icon: string;
};

export type PaymentGateway = {
  name: string;
  description: string;
  logo: string;
  badge?: string;
};
