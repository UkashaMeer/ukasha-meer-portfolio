import { Icons } from "@/components/icons";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import {
  Cloud,
  Database,
  FileDownIcon,
  HomeIcon,
  Server,
  Sparkles,
  Wifi,
} from "lucide-react";

export const DATA = {
  name: "Muhammad Ukasha",
  initials: "MU",
  url: "https://ukasha-meer-portfolio.vercel.app",
  location: "Karachi, Pakistan",
  locationLink: "https://www.google.com/maps/place/Karachi,+Pakistan",
  description:
    "Full stack engineer who ships production SaaS from database to deploy. Based in Karachi, Pakistan.",
  summary:
    "I'm a **full stack engineer** in Karachi who ships production SaaS from database to deploy. I built [Try Room](https://tryroom.tech) and [Denzif](https://denzif.com) — products where AI proposes output and humans stay in control, with quality checks before generation and audit trails on sensitive actions. My daily driver is **Cursor**; I review agent output and own tests plus production deploys. Seeking a hands-on **Full Stack AI Engineer** role in Karachi, on-site.",
  avatarUrl: "/me.jpg",
  skills: [
    { name: "TypeScript", icon: Icons.typescript },
    { name: "React", icon: Icons.react },
    { name: "Next.js", icon: Icons.nextjs },
    { name: "Node.js", icon: Nodejs },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Prisma", icon: Database },
    { name: "MongoDB", icon: Database },
    { name: "Redis", icon: Database },
    { name: "Express", icon: Server },
    { name: "Socket.IO", icon: Wifi },
    { name: "Tailwind CSS", icon: Icons.tailwindcss },
    { name: "Cursor", icon: Sparkles },
    { name: "OpenRouter", icon: Icons.openai },
    { name: "AWS S3", icon: Cloud },
    { name: "GitHub", icon: Icons.github },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    {
      href: "/Muhammad%20Ukasha.pdf",
      icon: FileDownIcon,
      label: "Resume",
    },
  ],
  contact: {
    email: "ukashacoder@gmail.com",
    tel: "+923168200581",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/UkashaMeer",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/muhammad-ukasha-a862a82a7/",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:ukashacoder@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  work: [
    {
      company: "Invenzee",
      href: "",
      badges: ["On-site"],
      location: "Karachi, Pakistan",
      title: "Web Developer",
      logoUrl: "",
      start: "May 2024",
      end: "Present",
      description:
        "Ship production web applications and client sites; collaborate with design, review implementation, and keep releases maintainable. Translate UI into responsive, cross-browser layouts and own delivery from build through handoff.",
    },
    {
      company: "Brand Steps",
      href: "",
      badges: [],
      location: "Karachi, Pakistan",
      title: "WordPress Developer",
      logoUrl: "",
      start: "Sep 2023",
      end: "Apr 2024",
      description:
        "Built and maintained business websites: plugins, responsive layout, mobile optimization, and ongoing client maintenance.",
    },
  ],
  education: [
    {
      school: "Karachi, Pakistan",
      href: "https://www.google.com/maps/place/Karachi,+Pakistan",
      degree: "Intermediate in Computer Science",
      logoUrl: "",
      start: "2022",
      end: "2024",
    },
  ],
  projects: [
    {
      title: "Try Room",
      href: "https://tryroom.tech/",
      dates: "Featured",
      active: true,
      description:
        "AI virtual try-on for clothing stores. Shoppers tap Try On on a product page, upload a photo, and see the garment on themselves. Live on Shopify and WordPress, with a merchant dashboard, usage billing, and a pose/quality check before generation.",
      technologies: [
        "TypeScript",
        "React 19",
        "Node.js",
        "PostgreSQL",
        "Prisma",
        "Redis",
        "Cursor",
      ],
      links: [
        {
          type: "Website",
          href: "https://tryroom.tech/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Shopify",
          href: "https://apps.shopify.com/try-room",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "/videos/web_develop.mp4",
    },
    {
      title: "Denzif",
      href: "https://denzif.com/",
      dates: "Featured",
      active: true,
      description:
        "Cloud software for US dental clinics: searchable patient records, appointments, treatments, USD billing, inventory, and WhatsApp reminders. AI voice on LiveKit plus clinic AI text assist via OpenRouter, with multi-tenant isolation and an audit trail on sensitive actions.",
      technologies: [
        "Next.js",
        "React",
        "Express",
        "MongoDB",
        "Socket.IO",
        "LiveKit",
        "AWS S3",
      ],
      links: [
        {
          type: "Website",
          href: "https://denzif.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "/videos/interface_design.mp4",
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
