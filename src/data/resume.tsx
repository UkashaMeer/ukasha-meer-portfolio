import { Icons } from "@/components/icons";
import { FileDownIcon, HomeIcon } from "lucide-react";

export const DATA = {
  name: "Muhammad Ukasha",
  initials: "MU",
  url: "https://ukasha-meer-portfolio.vercel.app",
  location: "Karachi, Pakistan",
  locationLink: "https://www.google.com/maps/place/Karachi,+Pakistan",
  description:
    "I build production web apps and AI products in Karachi.",
  summary:
    "I'm **Muhammad Ukasha**, a full stack engineer in Karachi. I design the data model, write the APIs, build the UI, and run the deploys. When something breaks, I fix it.\n\nAt **Invenzee** I built [SoCal Truck Trade](https://socaltrucktrade.com) and other client work. Before that I was at **Brand Steps**, where I built sites like [Carlazbell](https://carlazbell.com). On my own I launched [Try Room](https://tryroom.tech) and [Denzif](https://denzif.com), and I also built [Food SaaS](https://foodsaas-frontend.vercel.app).\n\nI use **Cursor** day to day. I'm looking for an on-site Full Stack AI Engineer role in Karachi.",
  avatarUrl: "/profile.webp",
  skills: [
    { name: "TypeScript", image: "/skills/typescript.svg", invertOnDark: false },
    { name: "JavaScript", image: "/skills/javascript.svg", invertOnDark: false },
    { name: "React", image: "/skills/react.svg", invertOnDark: false },
    { name: "Next.js", image: "/skills/nextjs.svg", invertOnDark: true },
    { name: "Node.js", image: "/skills/nodejs.svg", invertOnDark: false },
    { name: "PostgreSQL", image: "/skills/postgresql.svg", invertOnDark: false },
    { name: "Prisma", image: "/skills/prisma.svg", invertOnDark: true },
    { name: "MongoDB", image: "/skills/mongodb.svg", invertOnDark: false },
    { name: "Redis", image: "/skills/redis.svg", invertOnDark: false },
    { name: "Express", image: "/skills/express.svg", invertOnDark: true },
    { name: "Socket.IO", image: "/skills/socketio.svg", invertOnDark: true },
    { name: "Tailwind CSS", image: "/skills/tailwindcss.svg", invertOnDark: false },
    { name: "TanStack Query", image: "/skills/reactquery.svg", invertOnDark: false },
    { name: "Zod", image: "/skills/zod.svg", invertOnDark: false },
    { name: "Cursor", image: "/skills/cursor.svg", invertOnDark: true },
    { name: "OpenRouter", image: "/skills/openrouter.svg", invertOnDark: false },
    { name: "LiveKit", image: "/skills/livekit.webp", invertOnDark: false },
    { name: "WhatsApp API", image: "/skills/whatsapp.svg", invertOnDark: false },
    { name: "AWS S3", image: "/skills/amazons3.svg", invertOnDark: false },
    { name: "GitHub", image: "/skills/github.svg", invertOnDark: true },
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
      logoUrl: "/companies/invenzee.webp",
      start: "May 2024",
      end: "Present",
      description:
        "I build production web applications and client sites, including SoCal Truck Trade. I work with design, review the implementation, and keep releases maintainable.",
    },
    {
      company: "Brand Steps",
      href: "",
      badges: [],
      location: "Karachi, Pakistan",
      title: "WordPress Developer",
      logoUrl: "/companies/brand-steps.webp",
      start: "Sep 2023",
      end: "Apr 2024",
      description:
        "I built and maintained business websites, including plugins, responsive layout, mobile optimization, and ongoing client maintenance.",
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
        "Clothing stores on Shopify and WordPress use this so shoppers can tap Try On, upload a photo, and see the garment on themselves. I built the merchant dashboard and usage billing, plus a pose and quality check before generation, and photos auto-delete after 72 hours.",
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
      image: "/projects/tryroom-hero.webp",
      video: "",
    },
    {
      title: "Denzif",
      href: "https://denzif.com/",
      dates: "Featured",
      active: true,
      description:
        "US dental clinics use this for searchable patient records, appointments, treatments, USD billing, inventory, and WhatsApp reminders. I added AI voice on LiveKit and text assist via OpenRouter, with multi-tenant isolation and an audit trail on sensitive actions.",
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
      image: "/projects/denzif-hero.webp",
      video: "",
    },
    {
      title: "Food SaaS",
      href: "https://foodsaas-frontend.vercel.app/",
      dates: "Featured",
      active: true,
      description:
        "Restaurants use this to take orders from a public storefront with a cart and Stripe checkout. I built rider dispatch with Leaflet delivery maps and an admin dashboard for menu, orders, and riders.",
      technologies: [
        "Next.js",
        "React",
        "Express",
        "MongoDB",
        "Stripe",
        "Cloudinary",
        "TanStack Query",
      ],
      links: [
        {
          type: "Website",
          href: "https://foodsaas-frontend.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Frontend",
          href: "https://github.com/UkashaMeer/foodsaas_frontend",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Backend",
          href: "https://github.com/UkashaMeer/foodsaas_backend",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/foodsaas-hero.webp",
      video: "",
    },
    {
      title: "SoCal Truck Trade",
      href: "https://socaltrucktrade.com/",
      dates: "Featured",
      active: true,
      description:
        "People use this to buy and sell trucks in Southern California. Sellers can post a listing, and buyers can send an offer, save a favorite, or chat in real time, with an admin panel behind it.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Express",
        "MongoDB",
        "Socket.IO",
        "GSAP",
        "Zod",
      ],
      links: [
        {
          type: "Website",
          href: "https://socaltrucktrade.com/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Frontend",
          href: "https://github.com/Invenzee/socal_frontend",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Backend",
          href: "https://github.com/Invenzee/socal_backend",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/socaltruck-hero.webp",
      video: "",
    },
    {
      title: "Carlazbell",
      href: "https://carlazbell.com/",
      dates: "Selected work",
      active: true,
      description:
        "Real estate website for Carlazbell, with listing-focused pages for property clients. There's a clear inquiry path when someone wants to get in touch.",
      technologies: ["Web design", "Real estate", "Frontend"],
      links: [
        {
          type: "Website",
          href: "https://carlazbell.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/carlazbell-hero.webp",
      video: "",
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
