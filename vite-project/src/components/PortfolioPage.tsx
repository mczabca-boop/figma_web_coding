import React from "react";

type NavLink = {
  label: string;
  href: string;
};

type Project = {
  category: string;
  client: string;
  href: string;
  description: string;
  image: string;
  screenshotAlt: string;
};

type ContactItem = {
  label: string;
  value: string;
  href?: string;
};

type SocialLink = {
  name: string;
  href: string;
  icon: React.FC<{ className?: string }>;
};

const navLinks: NavLink[] = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#" },
  { label: "Work", href: "#" },
  { label: "Process", href: "#" },
  { label: "About", href: "#" },
  { label: "Careers", href: "#" },
];

const projects: Project[] = [
  {
    category: "E-Commerce Platform for Fashion Hub",
    client: "Chic Boutique",
    href: "https://www.chicboutique.com",
    description:
      "We developed a visually striking storefront with curated lookbooks, contextual bundles, and a frictionless checkout that lifted conversion and repeat purchases.",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80",
    screenshotAlt: "Chic Boutique ecommerce screens",
  },
  {
    category: "Mobile App for Food Delivery Service",
    client: "HungryBites",
    href: "https://www.hungrybites.com",
    description:
      "A streamlined ordering flow, live courier tracking, and localized offers made HungryBites the go-to delivery app for busy urban diners.",
    image:
      "https://images.unsplash.com/photo-1484980972926-edee96e0960d?auto=format&fit=crop&w=1600&q=80",
    screenshotAlt: "HungryBites delivery app screens",
  },
  {
    category: "Booking & Reservation System for Event Management",
    client: "EventMasters",
    href: "https://www.eventmasters.com",
    description:
      "Unified registration, tiered ticketing, and vendor coordination in a single workspace so EventMasters can orchestrate large-scale events effortlessly.",
    image:
      "https://images.unsplash.com/photo-1511576661531-b34d7da5d0bb?auto=format&fit=crop&w=1600&q=80",
    screenshotAlt: "EventMasters booking system visuals",
  },
  {
    category: "Custom Software for Workflow Automation",
    client: "ProTech Solutions",
    href: "https://www.protechsolutions.com",
    description:
      "A modular automation suite that centralizes workflows, assigns tasks intelligently, and surfaces live progress dashboards across teams.",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1600&q=80",
    screenshotAlt: "ProTech automation platform",
  },
  {
    category: "Web Portal for Real Estate Listings",
    client: "Dream Homes Realty",
    href: "https://www.dreamhomesrealty.com",
    description:
      "Precision search filters, cinematic property galleries, and agent collaboration tools help buyers find the perfect listing faster.",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
    screenshotAlt: "Dream Homes Realty listing portal",
  },
  {
    category: "Mobile App for Fitness Tracking",
    client: "FitLife Tracker",
    href: "https://www.fitlifetracker.com",
    description:
      "Adaptive training plans, biometric insights, and social challenges increased daily active users by 42% within the first quarter.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1600&q=80",
    screenshotAlt: "FitLife fitness tracking app",
  },
  {
    category: "Custom Software for Supply Chain Management",
    client: "Global Logistics Solutions",
    href: "https://www.globallogisticssolutions.com",
    description:
      "Predictive inventory controls and live milestone tracking now orchestrate every checkpoint, reducing operating costs across the network.",
    image:
      "https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?auto=format&fit=crop&w=1600&q=80",
    screenshotAlt: "Global logistics dashboard",
  },
  {
    category: "Educational Platform for Online Learning",
    client: "EduConnect",
    href: "https://www.educonnect.com",
    description:
      "Interactive classrooms, rich media lesson plans, and cohort analytics equip educators to deliver meaningful outcomes at scale.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80",
    screenshotAlt: "EduConnect learning interface",
  },
  {
    category: "Mobile App for Travel Planning",
    client: "WanderWise",
    href: "https://www.wanderwise.com",
    description:
      "Smart itineraries, experience recommendations, and collaborative planning tools make it simple for travelers to explore with confidence.",
    image:
      "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1600&q=80",
    screenshotAlt: "WanderWise travel companion",
  },
  {
    category: "Web Application for Customer Relationship Management",
    client: "ConnectCRM",
    href: "https://www.connectcrm.com",
    description:
      "Unified pipelines, integrated messaging, and actionable analytics enable ConnectCRM users to nurture every relationship from lead to loyal advocate.",
    image:
      "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=1600&q=80",
    screenshotAlt: "ConnectCRM relationship workspace",
  },
];

const contactItems: ContactItem[] = [
  { label: "Email", value: "hello@squareup.com", href: "mailto:hello@squareup.com" },
  { label: "Phone", value: "+91 91813 23 2309", href: "tel:+9191813232309" },
  { label: "Office", value: "Somewhere in the World" },
];

const socialLinks: SocialLink[] = [
  { name: "Behance", href: "#", icon: (props) => <BehanceIcon {...props} /> },
  { name: "Dribbble", href: "#", icon: (props) => <DribbbleIcon {...props} /> },
  { name: "LinkedIn", href: "#", icon: (props) => <LinkedInIcon {...props} /> },
];

const cn = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(" ");

const PortfolioPage: React.FC = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b0b0d] text-neutral-200">
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,_rgba(163,230,53,0.12),_transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 -z-30 bg-[linear-gradient(180deg,_#111113_0%,_#09090b_55%,_#060607_100%)]" />
      <div className="mx-auto flex min-h-screen w-full max-w-[1180px] flex-col gap-16 px-4 pb-16 font-barlow sm:px-6 lg:px-0">
        <Header />
        <main className="flex-1 space-y-20">
          <Hero />
          <ProjectsSection />
          <CtaSection />
        </main>
        <Footer />
      </div>
    </div>
  );
};

const Header: React.FC = () => (
  <header className="mt-10 rounded-[20px] border border-neutral-800/70 bg-[#111113]/80 px-6 py-4 shadow-[0_12px_45px_rgba(4,4,6,0.45)] backdrop-blur">
    <div className="flex items-center justify-between gap-4">
      <BrandMark />
      <nav className="hidden items-center gap-6 text-sm font-medium text-neutral-400 lg:flex">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={cn(
              "rounded-full px-4 py-2 transition-all duration-200",
              link.label === "Work"
                ? "bg-lime-400/15 text-white shadow-[0_0_18px_rgba(163,230,53,0.35)]"
                : "hover:text-white"
            )}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <button className="rounded-xl bg-lime-400 px-5 py-2.5 text-sm font-semibold text-neutral-900 shadow-[0_12px_35px_rgba(163,230,53,0.35)] transition-transform duration-200 hover:scale-[1.02] hover:bg-lime-300">
          Contact Us
        </button>
        <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-800 text-white lg:hidden">
          <MenuIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  </header>
);

const Hero: React.FC = () => (
  <section className="relative overflow-hidden rounded-[24px] border border-neutral-800/70 bg-[#111113]/90">
    <div className="pointer-events-none absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=60')] bg-cover bg-center opacity-25" />
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(163,230,53,0.22)_0%,_rgba(12,12,14,0.92)_65%)]" />
    <div className="relative z-10 flex flex-col items-center gap-5 px-6 py-24 text-center sm:px-12 lg:px-28">
      <span className="inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-[#111113]/80 px-5 py-1.5 text-xs font-semibold uppercase tracking-[0.32em] text-lime-300/90">
        Our Work
      </span>
      <h1 className="text-4xl font-semibold text-white sm:text-5xl">Our Works</h1>
      <p className="max-w-3xl text-base font-inter text-neutral-300 sm:text-lg">
        Discover a portfolio of visually immersive and strategy-led digital products that showcase how we combine design craftsmanship with product thinking.
      </p>
    </div>
  </section>
);

const ProjectsSection: React.FC = () => (
  <section className="space-y-12">
    <header className="space-y-4">
      <h2 className="text-3xl font-semibold text-white sm:text-4xl">At SquareUp</h2>
      <p className="max-w-2xl text-lg leading-8 font-inter text-neutral-300">
        We have had the privilege of collaborating with ambitious teams to launch products that delight users and move the metrics that matter.
      </p>
      <div className="inline-flex items-center gap-3 rounded-[18px] border border-lime-400/30 bg-[#111113]/80 px-4 py-2 text-sm font-inter text-neutral-100 shadow-[0_10px_28px_rgba(8,8,10,0.45)]">
        <span className="inline-flex h-2 w-2 rounded-full bg-lime-400 shadow-[0_0_12px_rgba(163,230,53,0.55)]" />
        Here are ten examples of our notable works
      </div>
    </header>
    <div className="grid gap-12 lg:grid-cols-2">
      {projects.map((project, index) => (
        <ProjectCard key={project.client} project={project} index={index} />
      ))}
    </div>
  </section>
);

const ProjectCard: React.FC<{ project: Project; index: number }> = ({
  project,
  index,
}) => (
  <article
    className={cn(
      "group relative flex h-full flex-col gap-6 overflow-hidden rounded-[30px] border border-neutral-800/70 bg-[#0f0f11]/85 p-8 shadow-[0_16px_48px_rgba(6,6,8,0.55)] transition-transform duration-200 hover:-translate-y-1.5 hover:border-lime-400/50",
      index % 2 === 0 ? "lg:mt-8" : ""
    )}
  >
    <div className="pointer-events-none absolute -top-28 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(163,230,53,0.16)_0%,_transparent_70%)] blur-[60px] opacity-0 transition-opacity duration-300 group-hover:opacity-80" />
    <header className="relative z-10 flex flex-col gap-3">
      <div className="rounded-[18px] border border-neutral-800/70 bg-[#121214]/90 px-5 py-3 font-inter">
        <span className="text-sm font-semibold uppercase font-barlow tracking-[0.2em] text-neutral-100">
          {project.category}
        </span>
      </div>
      <div className="relative overflow-hidden rounded-[20px] border border-lime-400/20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(163,230,53,0.22),_transparent_70%)] opacity-70" />
        <img
          src={project.image}
          alt={project.screenshotAlt}
          className="relative h-60 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>
    </header>
    <div className="relative z-10 flex flex-1 flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <h3 className="text-2xl font-semibold text-white">{project.client}</h3>
          <a
            href={project.href}
            className="inline-flex items-center gap-2 rounded-full border border-neutral-800/70 bg-[#111113] px-4 py-2 text-sm text-neutral-300 transition-all duration-200 hover:border-lime-400/60 hover:text-white"
            target="_blank"
            rel="noreferrer"
          >
            {project.href.replace("https://", "")}
            <ArrowUpRightIcon className="h-4 w-4 text-lime-400" />
          </a>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-lime-400/30 bg-[#111113]/80 text-lime-300 transition-transform duration-200 group-hover:rotate-45">
          <ArrowUpRightIcon className="h-4 w-4" />
        </div>
      </div>
      <p className="text-base leading-7 text-neutral-400">{project.description}</p>
    </div>
  </article>
);

const CtaSection: React.FC = () => (
  <section className="relative overflow-hidden rounded-[24px] border border-neutral-800/70 bg-[#111113]/90 px-6 py-20 text-center sm:px-12 lg:px-24">
    <div className="pointer-events-none absolute inset-0 bg-[url('https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1800&q=60')] bg-cover bg-center opacity-25" />
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,_rgba(163,230,53,0.2)_0%,_rgba(9,9,11,0.95)_65%)]" />
    <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6">
      <div className="flex h-14 w-14 items-center justify-center rounded-[16px] border border-lime-400/40 bg-[#111113]/80 text-lime-300 shadow-[0_18px_60px_rgba(163,230,53,0.4)]">
        <ArrowUpRightIcon className="h-6 w-6" />
      </div>
      <h2 className="text-3xl font-semibold text-white sm:text-4xl">
        Let us Bring your Ideas to Life in the Digital World.
      </h2>
      <p className="text-lg font-inter text-neutral-300">
        No matter which services you choose, we stay committed to delivering experiences that exceed expectations. Our multidisciplinary team collaborates closely so every launch ships with clarity, craft, and measurable impact.
      </p>
      <a
        href="#"
        className="inline-flex items-center gap-2 rounded-xl bg-lime-400 px-6 py-3 text-base font-semibold text-neutral-900 shadow-[0_15px_40px_rgba(163,230,53,0.45)] transition-transform duration-200 hover:scale-[1.02] hover:bg-lime-300"
      >
        Start Project
        <ArrowUpRightIcon className="h-5 w-5 text-neutral-900" />
      </a>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="rounded-[20px] border border-neutral-800/70 bg-[#111113]/85 px-6 py-12 shadow-[0_-10px_35px_rgba(6,6,8,0.45)]">
    <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
      <div className="flex flex-col gap-6">
        <BrandMark />
        <p className="max-w-xs text-sm font-inter text-neutral-400">
          We craft digital experiences that balance aesthetics, usability, and measurable business impact.
        </p>
        <div className="flex items-center gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-800/70 bg-[#0f0f11] transition-colors duration-200 hover:border-lime-400/60"
              aria-label={social.name}
            >
              <social.icon className="h-5 w-5 text-lime-300" />
            </a>
          ))}
        </div>
      </div>
      <div className="grid w-full gap-8 sm:grid-cols-2 lg:max-w-3xl lg:grid-cols-3">
        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-neutral-100">
            Navigate
          </h4>
          <ul className="space-y-2 text-sm font-inter text-neutral-400">
            {navLinks.map((link) => (
              <li key={`footer-${link.label}`}>
                <a className="transition-colors duration-200 hover:text-white" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-neutral-100">
            Contact
          </h4>
          <ul className="space-y-3 text-sm font-inter text-neutral-300">
            {contactItems.map((item) => (
              <li key={item.label}>
                <span className="block text-xs uppercase tracking-[0.3em] text-neutral-500">
                  {item.label}
                </span>
                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-1 inline-flex items-center gap-2 text-white transition-colors duration-200 hover:text-lime-300"
                  >
                    {item.value}
                    <ArrowUpRightIcon className="h-3.5 w-3.5 text-lime-300" />
                  </a>
                ) : (
                  <span className="mt-1 block text-white">{item.value}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-neutral-100">
            Stay Updated
          </h4>
          <p className="text-sm font-inter text-neutral-400">
            Join our bi-weekly digest for curated case studies, product stories, and insights.
          </p>
          <form className="flex flex-col gap-3 font-inter">
            <label className="sr-only" htmlFor="newsletter">
              Email address
            </label>
            <input
              id="newsletter"
              type="email"
              placeholder="you@example.com"
              className="rounded-xl border border-neutral-800 bg-[#0f0f11] px-4 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-lime-400 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-lime-400 px-4 py-2 text-sm font-semibold text-neutral-900 shadow-[0_12px_30px_rgba(163,230,53,0.35)] transition-transform duration-200 hover:scale-[1.01] hover:bg-lime-300"
            >
              Join
            </button>
          </form>
        </div>
      </div>
    </div>
    <div className="mt-10 flex flex-col gap-4 border-t border-neutral-800/70 pt-6 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-3 text-xs font-inter uppercase tracking-[0.3em] text-neutral-600">
        <span>hello@squareup.com</span>
        <span>•</span>
        <span>+91 91813 23 2309</span>
        <span>•</span>
        <span>Somewhere in the World</span>
      </div>
      <p className="text-xs text-neutral-600">© 2023 SquareUp. All rights reserved.</p>
    </div>
  </footer>
);

const BrandMark: React.FC = () => (
  <div className="flex items-center gap-3">
    <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-[18px] border border-lime-400/50 bg-lime-400/20 shadow-[0_10px_26px_rgba(163,230,53,0.35)]">
      <span className="absolute inset-2 rounded-xl bg-[#0b0b0d]" />
      <span className="relative inline-flex h-4 w-4 items-center justify-center rounded-md bg-lime-400 text-[#0b0b0d]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-3 w-3"
        >
          <path d="M5 10h10M10 5v10" />
        </svg>
      </span>
    </span>
    <span className="text-lg font-semibold text-white">SquareUp</span>
  </div>
);

const ArrowUpRightIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="7 7 17 7 17 17" />
    <line x1="7" y1="17" x2="17" y2="7" />
  </svg>
);

const MenuIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    className={className}
  >
    <line x1="4" y1="6" x2="20" y2="6" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="18" x2="20" y2="18" />
  </svg>
);

const BehanceIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    className={className}
  >
    <path d="M3.8 7.5H8c1.8 0 2.8 1 2.8 2.3 0 .9-.5 1.5-1.2 1.8 1 .3 1.6 1 1.6 2.2 0 1.6-1.2 2.7-3.1 2.7H3.8V7.5Zm2.8 3.4c.8 0 1.3-.4 1.3-1s-.5-1-1.3-1H5.3v2h1.3Zm.3 3.8c.9 0 1.4-.4 1.4-1.1s-.5-1.1-1.4-1.1H5.3v2.2h1.6ZM14.2 11.9c0-2.6 1.6-4.5 4.1-4.5 2.3 0 3.9 1.5 4.1 3.7H19c-.1-.9-.7-1.5-1.6-1.5-1.1 0-1.8.9-1.8 2.3 0 1.5.7 2.4 1.8 2.4.9 0 1.5-.6 1.6-1.5h3.4c-.3 2.1-1.9 3.7-4.1 3.7-2.5 0-4.1-1.9-4.1-4.6ZM14.1 7.5h5.1v1.2h-5.1V7.5Z" />
  </svg>
);

const DribbbleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M12 21c4.971 0 9-4.029 9-9s-4.029-9-9-9-9 4.029-9 9 4.029 9 9 9Z"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M3.9 9.75c2.346.287 4.593.27 6.741-.049 1.152-.172 2.289-.415 3.408-.728M20.1 14.25a17.86 17.86 0 0 0-8.64-1.395c-1.674.16-3.3.566-4.878 1.218M13.65 3.51c1.764 2.67 2.925 5.67 3.483 9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M9.141 3.894c2.646 2.889 4.305 6.27 4.977 10.143"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const LinkedInIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className={className}
  >
    <path d="M4.98 3.5a1.73 1.73 0 1 1-.02 3.46 1.73 1.73 0 0 1 .02-3.46Z" />
    <path d="M3.75 8.25h2.46V20.5H3.75V8.25Z" />
    <path d="M9.5 8.25h2.36v1.68h.03c.33-.63 1.15-1.3 2.36-1.3 2.52 0 2.98 1.66 2.98 3.81v7.06h-2.46v-6.27c0-1.5-.03-3.42-2.08-3.42-2.09 0-2.41 1.63-2.41 3.31v6.38H9.5V8.25Z" />
  </svg>
);

export default PortfolioPage;