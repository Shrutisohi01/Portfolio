import { Code2, Compass, Figma, LayoutTemplate, Megaphone, Sparkles, Store, WandSparkles } from 'lucide-react';
import type { IconType } from 'react-icons';
import { FaGithub, FaLinkedinIn, FaEnvelope } from 'react-icons/fa';

export const brand = {
  name: 'Shruti Sohi',
  headline: 'Software engineer crafting premium digital experiences that help ambitious businesses grow.',
  intro:
    'I design and build modern web experiences for founders, small businesses, and teams that want a thoughtful partner who can translate goals into clear, polished product work.',
  availability: 'Open for select freelance projects',
  location: 'Based in India, working globally',
  resumeHref: 'https://drive.google.com/file/d/1K3l4dopg_wbumg-350Oh-jxK6MuDPsh4/view?usp=sharing',
  email: 'shrutisohi43@gmail.com',
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/Shrutisohi01', icon: FaGithub },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shruti-sohi', icon: FaLinkedinIn },
    { label: 'Email', href: 'mailto:shrutisohi43@gmail.com', icon: FaEnvelope },
  ],
};

export type TimelineItem = {
  title: string;
  timeframe: string;
  summary: string;
};

export const engineerTimeline: TimelineItem[] = [
  {
    title: 'Started with client websites',
    timeframe: 'Early career',
    summary:
      'Built fast, responsive websites for independent businesses and learned how to turn vague ideas into clear interfaces and dependable delivery.',
  },
  {
    title: 'Moved into product-minded React work',
    timeframe: 'Next chapter',
    summary:
      'Focused on interfaces that balance brand expression, business goals, and practical engineering so the final product feels premium and useful.',
  },
  {
    title: 'Collaborate directly with clients',
    timeframe: 'Today',
    summary:
      'Work closely with founders and stakeholders throughout discovery, design, build, and iteration so the final result reflects real priorities, not assumptions.',
  },
  {
    title: 'Keep leveling up',
    timeframe: 'Continuous',
    summary:
      'Study motion, UX patterns, accessibility, and modern React practices so the work stays current, maintainable, and visually sharp.',
  },
];

export type ServiceCard = {
  title: string;
  description: string;
  icon: IconType;
  cta: string;
};

export const services: ServiceCard[] = [
  {
    title: 'React Web Applications',
    description: 'Custom app experiences with careful interaction design, clean state handling, and a polished product feel.',
    icon: Code2,
    cta: 'Build with React',
  },
  {
    title: 'UI Development',
    description: 'High-fidelity front-end execution from design system details to refined component behavior.',
    icon: WandSparkles,
    cta: 'Polish the UI',
  },
  {
    title: 'Website Optimization',
    description: 'Performance, accessibility, and UX improvements that make a site feel faster and more trustworthy.',
    icon: Sparkles,
    cta: 'Tune performance',
  },
  {
    title: 'API Integration',
    description: 'Reliable integration of external services, data sources, and third-party tools into the user experience.',
    icon: Code2,
    cta: 'Connect systems',
  },
  {
    title: 'Website Maintenance',
    description: 'Ongoing updates, refinements, and support so the site remains healthy after launch.',
    icon: Figma,
    cta: 'Stay supported',
  },
  {
    title: 'Business Websites',
    description: 'Premium sites that communicate credibility, explain value clearly, and guide visitors toward action.',
    icon: Megaphone,
    cta: 'Plan a site',
  },
  {
    title: 'Landing Pages',
    description: 'Campaign pages that pair sharp messaging, visual hierarchy, and conversion-focused structure.',
    icon: Compass,
    cta: 'Launch faster',
  },
  {
    title: 'WordPress Development',
    description: 'Flexible content-driven websites with sensible editor workflows and a modern visual layer.',
    icon: LayoutTemplate,
    cta: 'Customize WordPress',
  },
  {
    title: 'Shopify Development',
    description: 'Refined storefronts and theme adjustments designed to present products with confidence and clarity.',
    icon: Store,
    cta: 'Improve commerce',
  },
  
];

export const expertise = {
  webDevelopment: ['React','Node.js','Next.js','HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Bootstrap', 'Tailwind CSS', 'Responsive Design','API Integration','MySQL','Couchbase','NoSQL'],
  cmsCommerce: ['WordPress','WooCommerce','Elementor','E-commerce', 'Custom Plugin Development','Shopify', 'Theme Customization'],
  tools: ['Git', 'GitHub', 'VS Code', 'Firebase', 'Postman', 'Figma', 'Vite'],
  aiWorkflow: ['Claude Code', 'Codex', 'Cursor', 'ChatGPT'],
  exploring: ['Video Editing', 'Motion Design', 'Advanced React Animations'],
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  year: string;
  problem: string;
  solution: string;
  technologies: string[];
  features: string[];
  screenshots: string[];
  challenges: string[];
  lessons: string[];
  liveUrl: string;
  githubUrl: string;
  previewVideo?: string;
  previewPoster?: string;
};

export const featuredProjects: Project[] = [
  {
    slug: 'OXYEM',
    title: 'OXYEM',
    summary: 'All-in-one employee management system built for modern businesses. From HR operations to payroll and performance insights, OXYEM helps you run your workforce with clarity, control, and confidence.',
    category: 'CRM Platform [SaaS Application]',
    year: '2026',
    problem: `Organizations, especially growing companies, often manage HR operations across multiple disconnected tools or spreadsheets. Attendance, leave requests, payroll, employee records, reimbursements, performance reviews, and approvals are handled manually or through different systems, leading to:

- Time-consuming HR processes
- Human errors in payroll and attendance
- Lack of transparency for employees
- Delayed approvals
- Difficulty tracking employee performance
- Scattered employee information
- Increased administrative workload for HR teams

As organizations scale, these inefficiencies become even more significant.

Our goal was to build a centralized Employee Management CRM that digitizes and automates these HR operations within a single platform.`,
    solution: `We developed a comprehensive Employee Management CRM that serves as a centralized platform for HR and employees.

The platform provides role-based access where Admins and Employees have different permissions. Some of the key modules include:

- Employee Management
- Attendance Management
- Leave Management
- Payroll Management
- Claim/Reimbursement Management
- Performance Management
- Document Management
- Role & Permission Management
- Notifications & Approval Workflows
- HR Dashboard with analytics and reports

Instead of managing multiple HR processes separately, the platform automates the complete employee lifecycle — from onboarding to payroll, performance evaluation, reimbursements, and daily HR operations. This significantly reduces manual work while improving accuracy and transparency.`,  
  technologies: ['React', 'Node.js', 'NestJS', 'JavaScript','Couchbase', 'MySQL', 'Bootstrap'],
    features: ['Complete HR Ecosystem', 'Automation', 'Role-Based Experience', 'Centralized Data'],
    screenshots: ['Hero concept', 'Services overview', 'Process timeline'],
    challenges: ['Role-Based Access Control Since Admins and Employees have different permissions, designing secure role-based authorization was critical.', 'Managing Multiple HR Modules Each module (attendance, leave, payroll, claims, performance) has its own workflow, but they also depend on each other.','Workflow Automation Automating approval processes such as: Leave Requests, Expense Claims, Payroll Generation required designing workflows that reduced manual intervention while maintaining flexibility for administrato'],
    lessons: ['I was responsible for developing responsive and reusable frontend components, implementing role-based interfaces for Admin and Employee portals, integrating APIs, managing application state, handling authentication flows, and ensuring a smooth user experience across various HR modules such as attendance, leave management, payroll, claims, and performance management. I also focused on optimizing performance, maintaining clean component architecture, and collaborating closely with backend developers to ensure seamless integration.'],
    liveUrl: 'https://www.oxyem.io/home',
    githubUrl: 'https://github.com/example/OXYEM',
    previewVideo: '/videos/crm-preview.mp4',
    previewPoster: '/public/images/crm-poster.png',
  },
  {
  slug: 'INKJET-WORLD',
  title: 'Inkjet World',
  summary: 'E-commerce platform for custom printing solutions and printing products. Built on WordPress and WooCommerce with custom plugins that automated product management workflows and enhanced the overall shopping experience.',
  category: 'E-commerce Platform',
  year: '2026',

  problem: `Managing a large catalog of printing products manually was slow and repetitive. Product information was received in raw CSV files that were not compatible with WooCommerce's import format. Additionally, product images were hosted externally, requiring manual downloads and uploads for every product.

The business also required several frontend customizations to improve navigation and product browsing while maintaining an easy-to-manage WordPress backend.

Our goal was to automate product management, reduce repetitive administrative work, and deliver a smooth shopping experience for customers.`,

  solution: `We developed a WooCommerce-based e-commerce platform tailored for custom printing products.

Alongside building the storefront, we created custom WordPress plugins that automated repetitive product management tasks.

Key improvements included:

- CSV Conversion Plugin to transform raw supplier CSV files into WooCommerce-compatible import files.
- Product Image Import Plugin that automatically fetched product images from URLs within the CSV and attached them during product import.
- Custom WooCommerce and Elementor enhancements for product pages and user experience.
- Navigation, layout, and interface improvements through custom code and WordPress customization.

These automations significantly reduced the time required to onboard new products while minimizing manual errors.`,

  technologies: [
    'WordPress',
    'WooCommerce',
    'PHP',
    'Elementor',
    'JavaScript',
    'HTML',
    'CSS',
    'MySQL'
  ],

  features: [
    'Custom Product Automation',
    'WooCommerce Store',
    'CSV Import Automation',
    'Image Import Automation',
    'Custom UI Enhancements',
    'Responsive Design'
  ],

  screenshots: [
    'Homepage',
    'Product Listing',
    'Product Detail',
    'Custom Printing Services'
  ],

  challenges: [
    'Developed a custom plugin to convert supplier-provided raw CSV files into WooCommerce-compatible import files, eliminating manual data formatting.',
    'Built a plugin that automatically downloaded and attached product images from image URLs provided in the CSV, streamlining bulk product imports.',
    'Implemented WooCommerce customizations including custom product layouts, zoom functionality, menu enhancements, and frontend behavior while maintaining compatibility with existing plugins.',
    'Ensured seamless integration between custom plugins, WooCommerce, and Elementor without affecting website performance.'
  ],

  lessons: [
    'I worked extensively on WordPress and WooCommerce customization, developing custom plugins, implementing PHP-based business logic, customizing WooCommerce templates, enhancing the frontend with HTML, CSS, and JavaScript, and optimizing the overall user experience. This project strengthened my understanding of WordPress plugin development, WooCommerce architecture, automation workflows, and maintaining scalable custom solutions within the WordPress ecosystem.'
  ],

  liveUrl: 'https://staginginkjet.oxytalapps.com/', // replace with actual URL

  githubUrl: '', // Private if unavailable

  previewVideo: '/videos/inkjetworld.mp4',

  previewPoster: '/public/images/inkjet-poster.png',
}
  // {
  //   slug: 'pulse-notes',
  //   title: 'Pulse Notes',
  //   summary: 'A product landing page and dashboard concept for a note-taking app with a modern SaaS feel.',
  //   category: 'Product Site',
  //   year: '2025',
  //   problem: 'The product needed a sharper story that would make new visitors quickly understand the value proposition.',
  //   solution:
  //     'Designed a layered interface with tight copy, strong visual rhythm, and modular sections that can scale into a larger product ecosystem.',
  //   technologies: ['React', 'TypeScript', 'Lucide Icons'],
  //   features: ['Feature storytelling', 'Pricing cards', 'Feature comparison', 'Animated interface states'],
  //   screenshots: ['Landing page', 'Feature cards', 'Pricing view'],
  //   challenges: ['Making the product feel differentiated without overcrowding the page'],
  //   lessons: ['A concise product story outperforms long explanations', 'Motion should clarify state changes'],
  //   liveUrl: 'https://example.com',
  //   githubUrl: 'https://github.com/example/pulse-notes',
  // },
  // {
  //   slug: 'aster-commerce',
  //   title: 'Aster Commerce',
  //   summary: 'A Shopify storefront refresh focused on premium merchandising and clear product discovery.',
  //   category: 'Commerce',
  //   year: '2025',
  //   problem: 'The store had the right products but poor visual structure, which made browsing feel transactional instead of curated.',
  //   solution:
  //     'Reworked the homepage, collection presentation, and mobile buying experience to better showcase products and reduce friction.',
  //   technologies: ['Shopify', 'Theme Customization', 'Responsive Design'],
  //   features: ['Curated collections', 'Mobile-first product grid', 'Quick-add interaction', 'Trust badges'],
  //   screenshots: ['Homepage', 'Collection grid', 'Product detail'],
  //   challenges: ['Preserving brand warmth while improving conversion behavior'],
  //   lessons: ['Commerce pages need stronger visual pacing than simple catalogs', 'Mobile-first polish matters most in retail'],
  //   liveUrl: 'https://example.com',
  //   githubUrl: 'https://github.com/example/aster-commerce',
  // },
  // {
  //   slug: 'clearline-health',
  //   title: 'Clearline Health',
  //   summary: 'A landing page concept for a service business that needed to communicate credibility and simplicity.',
  //   category: 'Landing Page',
  //   year: '2024',
  //   problem: 'Potential customers needed more confidence before reaching out, but the previous page was visually flat and vague.',
  //   solution:
  //     'Built a clean narrative with focused content, reassuring detail, and a calm visual system that supports contact intent.',
  //   technologies: ['WordPress', 'React', 'Accessibility'],
  //   features: ['Service explanation', 'FAQ module', 'Contact pathway', 'Trust-focused layout'],
  //   screenshots: ['Intro section', 'FAQ block', 'Lead capture'],
  //   challenges: ['Making a service page feel premium without becoming noisy'],
  //   lessons: ['Trust comes from clarity as much as aesthetics', 'A calm interface can feel more expensive than a flashy one'],
  //   liveUrl: 'https://example.com',
  //   githubUrl: 'https://github.com/example/clearline-health',
  // },
];

export const processSteps = [
  {
    title: 'Discover',
    detail: 'We clarify the business goal, audience, and scope so the work is grounded before anything is designed or built.',
  },
  {
    title: 'Shape',
    detail: 'I turn the requirements into a structured concept, content direction, and interface strategy that feels aligned with the brand.',
  },
  {
    title: 'Build',
    detail: 'I implement the site with clean components, responsive behavior, and careful motion so it stays elegant on every device.',
  },
  {
    title: 'Refine',
    detail: 'We review the details together, polish edge cases, and prepare the launch handoff with confidence.',
  },
];

export const githubStatsFallback = {
  stars: 0,
  repos: 0,
  openSourceLabel: 'Open source snapshot appears here once a GitHub username is configured.',
};
