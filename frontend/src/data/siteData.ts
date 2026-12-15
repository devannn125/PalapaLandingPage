import logo from '../assets/logo.webp';
import heroArt from '../assets/heroArt.svg';
import porto1 from '../assets/porto1.svg';
import porto2 from '../assets/porto2.svg';
import porto3 from '../assets/porto3.svg';
import porto4 from '../assets/porto4.svg';
import porto5 from '../assets/porto5.svg';
import porto6 from '../assets/porto6.svg';
import porto7 from '../assets/porto7.svg';
import porto8 from '../assets/porto8.svg';

export type IconName =
  | 'arrow'
  | 'check'
  | 'plus'
  | 'x'
  | 'menu'
  | 'mail'
  | 'phone'
  | 'pin'
  | 'up'
  | 'down'
  | 'help'
  | 'code'
  | 'bulb'
  | 'users'
  | 'dash'
  | 'flow'
  | 'wa'
  | 'ext'
  | 'copy'
  | 'li';

export interface NavItem {
  id: string;
  href: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  icon: IconName;
  title: string;
  desc: string;
  items: string[];
}

export interface StepItem {
  id: string;
  title: string;
  desc: string;
}

export interface SolutionItem {
  id: string;
  title: string;
  client: string;
  cat: string;
  type: string;
  img: string;
  desc: string;
  url?: string;
}

export interface PostItem {
  id: string;
  title: string;
  slug: string;
  cat: string;
  tags: string[];
  cover: string;
  excerpt: string;
  paragraphs: Array<
    | { type: 'p'; text: string }
    | { type: 'h2'; text: string }
    | { type: 'ul'; items: string[] }
  >;
  publishAt: number;
  author: string;
}

export interface FaqItem {
  id: string;
  q: string;
  a: string;
}

export const ASSETS = {
  logo,
  heroArt,
  porto1,
  porto2,
  porto3,
  porto4,
  porto5,
  porto6,
  porto7,
  porto8,
};

export const SITE_SETTINGS = {
  heroEyebrow: 'Digital Analytics & Intelligence Consulting',
  heroTitlePrefix: 'Make your data',
  heroTitleAccent: 'work smarter',
  heroSub:
    'Palapa Digital helps businesses, government institutions, and academic organizations turn complex data into actionable intelligence with data analytics, business intelligence, and digital technology consulting.',
  heroCta: 'Discuss Your Data Challenge',
  heroCta2: 'Our Services',
  aboutTitle: 'We bridge the gap between data, technology, and decision-making',
  aboutText:
    'Palapa Digital works across the data lifecycle, from discovery and collection to processing, analysis, visualization, interpretation, and putting insights to work. We connect analytical work with your organizational context, so the result is a better decision, not just a technical output.',
  aboutPoints: [
    'Analytics interpreted for decisions, with recommendations and the limits of the data stated',
    'Technology designed around measurable problems, not trends',
    'Privacy, security, data quality, and transparent methods built into every engagement',
  ],
  bandTitle: 'From data to decisions. From intelligence to impact.',
  email: 'anggoro.pras11@gmail.com',
  phone: '',
  wa: '',
  address: '',
  company: '',
  linkedin: '',
  instagram: '',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', href: '#about', label: 'About Us' },
  { id: 'services', href: '#services', label: 'Services' },
  { id: 'portfolio', href: '#portfolio', label: 'Solutions' },
  { id: 'process', href: '#process', label: 'Method' },
  { id: 'insights', href: '#insights', label: 'Insights' },
  { id: 'contact', href: '#contact', label: 'Contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'analytics-bi',
    icon: 'dash',
    title: 'Data Analytics & Business Intelligence',
    desc: 'Understand performance, spot patterns, and decide with structured analysis, from data assessment and cleaning to KPI frameworks and interactive dashboards.',
    items: ['Data Assessment', 'Data Cleaning', 'KPI Framework', 'Dashboards', 'Analytical Reports'],
  },
  {
    id: 'data-science-ai',
    icon: 'bulb',
    title: 'Data Science & AI Solutions',
    desc: 'Forecasting, classification, clustering, and NLP for specific problems where the data and the expected value justify them, with evaluation and documentation.',
    items: ['Predictive Analytics', 'Forecasting', 'Machine Learning', 'NLP', 'Proof of Concept'],
  },
  {
    id: 'digital-platforms',
    icon: 'code',
    title: 'Digital Product & Platform Development',
    desc: 'Web platforms, management information systems, data portals, and workflow automation that put information and analytics to work every day.',
    items: ['Web Platforms', 'Information Systems', 'Data Portals', 'API Integration', 'MVP'],
  },
  {
    id: 'digital-strategy',
    icon: 'flow',
    title: 'Digital Strategy & Technology Consulting',
    desc: 'Plan technology and data initiatives that match your strategy: maturity assessment, data strategy and governance, process analysis, and a phased roadmap.',
    items: ['Maturity Assessment', 'Data Strategy', 'Data Governance', 'Roadmap'],
  },
  {
    id: 'research-training',
    icon: 'users',
    title: 'Research, Training & Data Ecosystem',
    desc: 'Applied data research, survey and spatial analytics, workshops, and capacity building that connect industry, government, and academia.',
    items: ['Applied Research', 'Survey Analytics', 'Geospatial', 'Workshops', 'Mentoring'],
  },
];

export const PROCESS_STEPS: StepItem[] = [
  {
    id: 'discover',
    title: 'Discover',
    desc: 'Understand your context, goals, stakeholders, and data environment. Output: discovery brief and problem statement.',
  },
  {
    id: 'diagnose',
    title: 'Diagnose',
    desc: 'Assess data quality, analytical readiness, processes, and risks, and define success metrics. Output: diagnostic report.',
  },
  {
    id: 'design',
    title: 'Design',
    desc: 'Design the analytical framework, data model, dashboards, and integration. Output: solution blueprint and plan.',
  },
  {
    id: 'develop',
    title: 'Develop',
    desc: 'Prepare data, analyze and model, build dashboards or software, and document. Output: the agreed solution.',
  },
  {
    id: 'validate',
    title: 'Validate',
    desc: 'Functional testing, data validation, model evaluation, and user acceptance. Output: validation report.',
  },
  {
    id: 'deliver',
    title: 'Deliver & Improve',
    desc: 'Deploy, train users, hand over documentation, and monitor results. Output: improvement roadmap.',
  },
];

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'data-intelligence-report',
    title: 'Data Intelligence Report',
    client: 'Business, government, academia',
    cat: 'Analytics',
    type: 'Report',
    img: porto1,
    desc: 'A structured analysis of your data that ends in findings and recommendations, not just charts. We assess the data, clean it, analyze patterns, and write up what it means for your decisions, including the limitations of the data.',
  },
  {
    id: 'executive-dashboard',
    title: 'Executive Dashboard',
    client: 'Business, government',
    cat: 'Analytics',
    type: 'Dashboard',
    img: porto2,
    desc: 'A management dashboard for the indicators your leaders actually review. We start from the decisions the dashboard should support, define the KPIs with you, then build the views, data refresh, and short interpretation notes beside each chart.',
  },
  {
    id: 'business-intelligence-system',
    title: 'Business Intelligence System',
    client: 'Business, institutions',
    cat: 'Analytics',
    type: 'BI System',
    img: porto3,
    desc: 'An integrated reporting environment that connects data from several sources into one model, so reports stop being rebuilt by hand. Includes data model and architecture, BI tooling, access control, and documentation for your team.',
  },
  {
    id: 'research-analytics-package',
    title: 'Research Analytics Package',
    client: 'Academia, research organizations',
    cat: 'Research',
    type: 'Research Support',
    img: porto4,
    desc: 'Data preparation, statistical analysis, and visualization for research projects and surveys. Methods and assumptions are documented so results can be traced, reviewed, and reproduced.',
  },
  {
    id: 'digital-transformation-roadmap',
    title: 'Digital Transformation Roadmap',
    client: 'Business, government',
    cat: 'Strategy',
    type: 'Roadmap',
    img: porto5,
    desc: 'An assessment of your digital and data maturity followed by a phased plan: priorities, technology recommendations, governance, and a monitoring framework that fits your budget and capacity.',
  },
  {
    id: 'data-science-poc',
    title: 'Data Science Proof of Concept',
    client: 'Business, government, academia',
    cat: 'Data Science',
    type: 'Proof of Concept',
    img: porto6,
    desc: 'A prototype for one clearly defined analytical use case, such as forecasting, classification, or text analysis. We only propose machine learning when the data, validation method, risks, and expected benefit are clear.',
  },
  {
    id: 'digital-information-platform',
    title: 'Digital Information Platform',
    client: 'Business, government',
    cat: 'Platform',
    type: 'Web Platform',
    img: porto7,
    desc: 'A web-based information or management system that puts data and workflows in one place: requirements, prototype, MVP, integration with existing systems, and a deployment and maintenance plan.',
  },
  {
    id: 'data-science-training',
    title: 'Data Science Training',
    client: 'Business, government, academia',
    cat: 'Training',
    type: 'Training',
    img: porto8,
    desc: "Practical workshops and mentoring in data analysis, business intelligence, and data science, adapted to your team's level and built around your own types of data and problems.",
  },
];

export const POSTS: PostItem[] = [
  {
    id: 'connect-dashboards-to-decisions',
    title: 'Connect Dashboards to Decisions',
    slug: 'connect-dashboards-to-decisions',
    cat: 'Insight',
    tags: ['Business Intelligence', 'Dashboard'],
    cover: porto2,
    excerpt:
      'Many dashboards are opened once and forgotten. Start from the decisions they should support, and add interpretation next to the charts.',
    paragraphs: [
      {
        type: 'p',
        text: 'Organizations generate more data than they can use. A dashboard can close that gap, but only when it is built around a decision, not around the data that happens to be available.',
      },
      { type: 'h2', text: 'Start from the decision' },
      {
        type: 'p',
        text: 'Before choosing charts, list the decisions the dashboard should support, who makes them, and how often. Each view should answer one of those questions.',
      },
      { type: 'h2', text: 'Add interpretation, not just visuals' },
      {
        type: 'ul',
        items: [
          'Write one line under each chart that says what changed and why it matters.',
          'Show when the data was last updated and who owns it.',
          'Keep indicator definitions visible next to each KPI.',
        ],
      },
      { type: 'h2', text: 'Measure whether it is used' },
      {
        type: 'p',
        text: 'Track whether the intended users actually open the dashboard and act on it. Adoption is a better signal of value than the number of charts.',
      },
      {
        type: 'p',
        text: 'This article is sample content written for Palapa Digital. Edit or delete it from the back office.',
      },
    ],
    publishAt: 1796565399479,
    author: 'Palapa Digital Team',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'who',
    q: 'Who do you work with?',
    a: 'Businesses and industry, government and public institutions, and universities and research organizations: any team that needs to understand its data and make better decisions with it.',
  },
  {
    id: 'dashboards',
    q: 'Do you only build dashboards?',
    a: 'No. A dashboard is one possible output. We start from the decisions you need to make, analyze the data behind them, and deliver interpretation and recommendations together with any dashboard or report.',
  },
  {
    id: 'ai-ml',
    q: 'Will you recommend AI or machine learning for our project?',
    a: 'Only when the use case, data quality, validation method, operational risks, and expected benefit are clear. Many problems are solved better with good data preparation and analysis.',
  },
  {
    id: 'data-handling',
    q: 'How do you handle our data?',
    a: 'We work only with data you authorize, agree on access and retention up front, use role-based access and secure transfer, and document analytical assumptions. Data stays yours.',
  },
  {
    id: 'pricing',
    q: 'How is a project priced?',
    a: 'Depending on scope: a fixed-fee package, milestone-based project fees, monthly professional services, or per participant for training. We propose the model after the discovery conversation.',
  },
  {
    id: 'start',
    q: 'How do we start?',
    a: 'Send a short description of your data challenge through the form. We will reply to schedule a discovery conversation and outline the next steps.',
  },
];

export const BUDGET_OPTIONS = [
  'Not sure yet',
  'Under Rp 100 million',
  'Rp 100–500 million',
  'Above Rp 500 million',
];
