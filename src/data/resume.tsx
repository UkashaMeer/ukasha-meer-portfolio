import { Icons } from "@/components/icons";
import {
  Box,
  Code2,
  FileDownIcon,
  HomeIcon,
  Palette,
  Sparkles,
  Wrench,
} from "lucide-react";

export const DATA = {
  name: "Ukasha Meer",
  initials: "UM",
  url: "https://ukasha-meer-portfolio.vercel.app",
  location: "Pakistan",
  locationLink: "https://www.google.com/maps/place/Pakistan",
  description:
    "Web expert creating high-quality websites. Developer and designer based in Pakistan.",
  summary:
    "I'm a web **developer** and **designer** based in Pakistan. With **4 years** of experience, I specialize in creating stunning, high-performance websites using **clean code** and **modern design**. From ecommerce stores to agency, events, and real estate sites, I help clients ship work that looks sharp and performs.",
  avatarUrl: "/me.jpg",
  skills: [
    { name: "Web development", icon: Code2 },
    { name: "Web designing", icon: Palette },
    { name: "3D web designing", icon: Box },
    { name: "Creative coding", icon: Sparkles },
    { name: "Web engineering", icon: Wrench },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    {
      href: "/Ukasha%20Meer.pdf",
      icon: FileDownIcon,
      label: "Resume",
    },
  ],
  contact: {
    email: "hello@example.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/UkashaMeer",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/muhammad-ukasha-975a85318/",
        icon: Icons.linkedin,
        navbar: true,
      },
      Facebook: {
        name: "Facebook",
        url: "https://web.facebook.com/profile.php?id=61553737201788",
        icon: Icons.facebook,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "#contact",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  work: [
    {
      company: "Freelance",
      href: "https://ukasha-meer-portfolio.vercel.app",
      badges: ["Remote"],
      location: "Pakistan",
      title: "Web Developer & Designer",
      logoUrl: "/me.jpg",
      start: "2021",
      end: "Present",
      description:
        "Building high-performance websites for clients using clean code and modern design. Delivered ecommerce, agency, events, and real estate sites — including Billzstore, Prime, W3master, and Carlazbell.",
    },
    {
      company: "Billzstore",
      href: "https://billzstore.com/",
      badges: ["Client"],
      location: "Remote",
      title: "Ecommerce WordPress Website",
      logoUrl: "/cursor-img.png",
      start: "2024",
      end: "Present",
      description:
        "Designed and developed a full ecommerce WordPress store at billzstore.com, focused on product browsing, performance, and a clean shopping experience.",
    },
    {
      company: "Prime",
      href: "https://prime-five-alpha.vercel.app/",
      badges: ["Client"],
      location: "Remote",
      title: "Agency Website",
      logoUrl: "/cursor-img.png",
      start: "2024",
      end: "Present",
      description:
        "Built a modern agency website with a strong visual identity, clear service presentation, and a fast, responsive layout.",
    },
    {
      company: "W3master",
      href: "https://w3master.co.uk/wp-working/",
      badges: ["Client"],
      location: "Remote",
      title: "Online Events Website",
      logoUrl: "/cursor-img.png",
      start: "2023",
      end: "Present",
      description:
        "Created an online events website for W3master, covering event discovery, content structure, and WordPress-based publishing.",
    },
    {
      company: "Carlazbell",
      href: "https://carlazbell.com/",
      badges: ["Client"],
      location: "Remote",
      title: "Real Estate Website",
      logoUrl: "/cursor-img.png",
      start: "2023",
      end: "Present",
      description:
        "Developed a real estate website for Carlazbell with listing-focused pages, modern design, and a clear path for property inquiries.",
    },
  ],
  education: [] as {
    school: string;
    href: string;
    degree: string;
    logoUrl: string;
    start: string;
    end: string;
  }[],
  projects: [
    {
      title: "Billzstore",
      href: "https://billzstore.com/",
      dates: "Selected work",
      active: true,
      description:
        "Ecommerce WordPress website for Billzstore — a full storefront built for product browsing, checkout, and a polished shopping experience.",
      technologies: ["WordPress", "Ecommerce", "Web development"],
      links: [
        {
          type: "Website",
          href: "https://billzstore.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "/videos/web_develop.mp4",
    },
    {
      title: "Prime",
      href: "https://prime-five-alpha.vercel.app/",
      dates: "Selected work",
      active: true,
      description:
        "Agency website for Prime — a modern marketing site with a strong visual identity and fast, responsive layout.",
      technologies: ["Web design", "Agency", "Frontend"],
      links: [
        {
          type: "Website",
          href: "https://prime-five-alpha.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "/videos/interface_design.mp4",
    },
    {
      title: "W3master",
      href: "https://w3master.co.uk/wp-working/",
      dates: "Selected work",
      active: true,
      description:
        "Online events website for W3master — event-focused pages and content structure on WordPress.",
      technologies: ["WordPress", "Events", "Web development"],
      links: [
        {
          type: "Website",
          href: "https://w3master.co.uk/wp-working/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "/videos/photo_01.mp4",
    },
    {
      title: "Carlazbell",
      href: "https://carlazbell.com/",
      dates: "Selected work",
      active: true,
      description:
        "Real estate website for Carlazbell — listing-focused pages, modern design, and a clear inquiry path for property clients.",
      technologies: ["Web design", "Real estate", "Frontend"],
      links: [
        {
          type: "Website",
          href: "https://carlazbell.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "/videos/solid_engineering.mp4",
    },
    {
      title: "Beast",
      href: "https://github.com/UkashaMeer",
      dates: "Coming soon",
      active: false,
      description:
        "Beast is a new project currently in progress. Stay tuned — more coming soon.",
      technologies: ["Creative coding", "Web engineering"],
      links: [],
      image: "",
      video: "/videos/3d_web_experiences.mp4",
    },
    {
      title: "More on GitHub",
      href: "https://github.com/UkashaMeer",
      dates: "Ongoing",
      active: true,
      description:
        "See more of my work, experiments, and code on GitHub.",
      technologies: ["GitHub", "Open source"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/UkashaMeer",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "/videos/creative_coding.mp4",
    },
  ],
  hackathons: [] as {
    title: string;
    dates: string;
    location: string;
    description: string;
    image: string;
    links: {
      title: string;
      icon: React.ReactNode;
      href: string;
    }[];
  }[],
} as const;
