import { Icons } from "@/components/icons";
import { FileDownIcon, HomeIcon } from "lucide-react";

export const DATA = {
  name: "Muhammad Ukasha",
  initials: "MU",
  url: "https://ukasha-meer-portfolio.vercel.app",
  location: "Karachi, Pakistan",
  locationLink: "https://www.google.com/maps/place/Karachi,+Pakistan",
  description:
    "Full Stack AI Engineer in Karachi. I ship production SaaS from the database to deploy, and keep humans in control of the AI.",
  summary:
    "I'm **Muhammad Ukasha**, a full stack engineer in Karachi who owns the path from schema to production. I design the data model, write the APIs, ship the product UI, and run the deploys — then I stay on the hook for tests and incidents.\n\nI built [Try Room](https://tryroom.tech), an AI virtual try-on product for clothing stores on Shopify and WordPress, [Denzif](https://denzif.com), a multi-tenant dental clinic platform with AI voice, WhatsApp workflows, and an audit trail on sensitive actions, and [Food SaaS](https://foodsaas-frontend.vercel.app), a restaurant ordering platform with Stripe checkout, rider dispatch, and an admin dashboard. The AI products treat the model as a proposal, not a decision: quality checks before generation, and a human in the loop when it matters.\n\nMy daily driver is **Cursor**. I review agent output, keep the interesting work, and throw out the rest. At **Invenzee** I shipped [SoCal Truck Trade](https://socaltrucktrade.com), a live marketplace for buying and selling trucks in Southern California. Before this I built client sites at **Brand Steps**, including [Carlazbell](https://carlazbell.com). I'm looking for a hands-on Full Stack AI Engineer role in Karachi, on-site.",
  avatarUrl: "/me.jpg",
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
    { name: "LiveKit", image: "/skills/livekit.png", invertOnDark: false },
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
      logoUrl: "",
      start: "May 2024",
      end: "Present",
      description:
        "Ship production web applications and client sites, including SoCal Truck Trade — a live Southern California marketplace for buying and selling trucks, with listings, offers, chat, and admin. Collaborate with design, review implementation, and keep releases maintainable.",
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
      image: "/projects/tryroom-hero.png",
      video: "",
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
      image: "/projects/denzif-hero.png",
      video: "",
    },
    {
      title: "Food SaaS",
      href: "https://foodsaas-frontend.vercel.app/",
      dates: "Featured",
      active: true,
      description:
        "Restaurant ordering platform with a public storefront, cart, Stripe checkout, rider dispatch, and an admin dashboard for menu, orders, and riders. Next.js frontend plus an Express/Mongo API with JWT auth, Cloudinary uploads, and Leaflet maps for delivery.",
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
      image: "/projects/foodsaas-hero.jpg",
      video: "",
    },
    {
      title: "SoCal Truck Trade",
      href: "https://socaltrucktrade.com/",
      dates: "Featured",
      active: true,
      description:
        "Marketplace for buying and selling trucks in Southern California. Listings, offers, favorites, live chat, and admin — Next.js/TypeScript frontend with GSAP motion, backed by an Express API, MongoDB, Socket.IO, JWT, and Cloudinary.",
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
      image: "/projects/socaltruck-hero.jpg",
      video: "",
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
      image: "/projects/carlazbell-hero.png",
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
