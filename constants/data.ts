import { Stats } from "@/types/stats";

export const stats: Stats[] = [
  { value: "3+", label: "Years Experience" },
  { value: "15+", label: "Projects" },
  { value: "5+", label: "Stacks" },
];

export const expertiseColumns = [
  {
    title: "Frontend",
    items: [
      "HTML5 / CSS3",
      "JavaScript / TypeScript",
      "React / Next.js",
      "Accessibility & UI Engineering",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js / Express",
      "REST APIs",
      "Auth & Sessions",
      "AWS Elastic Beanstalk",
    ],
  },
  {
    title: "DevOps",
    items: [
      "Free-Tier Optimization",
      "Deployment Automation",
      "Log Management & Monitoring",
    ],
  },
];

export const trustedCompanies = [
  { label: "legion.co", href: "https://legion.co/" },
  { label: "xfuturum.com", href: "https://xfuturum.com/" },
  { label: "scale.com", href: "https://scale.com/" },
];

export const contactLinks = [
  {
    icon: "📧",
    label: "denistsimafeyenka@gmail.com",
    href: "mailto:denistsimafeyenka@gmail.com",
    external: false,
  },
  {
    icon: "🔗",
    label: "GitHub",
    href: "https://github.com/hardlywave",
    external: true,
  },
  {
    icon: "💼",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/denis-tsimafeyenka/",
    external: true,
  },
];
