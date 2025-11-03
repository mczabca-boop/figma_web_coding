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
      "We developed a visually stunning and intuitive e-commerce experience with curated lookbooks, seamless checkout, and personalized recommendations that helped Chic Boutique lift conversion and repeat purchases.",
    image: "https://placehold.co/800x520?text=Fashion+Hub",
  },
  {
    category: "Mobile App for Food Delivery Service",
    client: "HungryBites",
    href: "https://www.hungrybites.com",
    description:
      "A streamlined ordering flow, live courier tracking, and localized offers made HungryBites the go-to delivery app for busy urban diners while reducing average delivery time by 18%.",
    image: "https://placehold.co/800x520?text=Food+Delivery",
  },
  {
    category: "Booking & Reservation System for Event Management",
    client: "EventMasters",
    href: "https://www.eventmasters.com",
    description:
      "We created a unified reservation dashboard with tiered ticketing, vendor coordination, and attendee messaging that empowers EventMasters to manage large-scale events effortlessly.",
    image: "https://placehold.co/800x520?text=Event+Platform",
  },
  {
    category: "Custom Software for Workflow Automation",
    client: "ProTech Solutions",
    href: "https://www.protechsolutions.com",
    description:
      "ProTech's automation suite now centralizes workflows, assigns tasks automatically, and reports progress in real time—saving teams an average of 12 hours per week.",
    image: "https://placehold.co/800x520?text=Workflow+Automation",
  },
  {
    category: "Web Portal for Real Estate Listings",
    client: "Dream Homes Realty",
    href: "https://www.dreamhomesrealty.com",
    description:
      "Advanced search filters, immersive property galleries, and agent collaboration tools help Dream Homes personalize every buyer journey.",
    image: "https://placehold.co/800x520?text=Real+Estate",
  },
  {
    category: "Mobile App for Fitness Tracking",
    client: "FitLife Tracker",
    href: "https://www.fitlifetracker.com",
    description:
      "FitLife motivates users with adaptive training plans, biometric insights, and social challenges, driving daily active usage up by 42%.",
    image: "https://placehold.co/800x520?text=Fitness+App",
  },
  {
    category: "Custom Software for Supply Chain Management",
    client: "Global Logistics Solutions",
    href: "https://www.globallogisticssolutions.com",
    description:
      "From supplier intake to final-mile delivery, Global Logistics now orchestrates every checkpoint through a predictive, data-rich control tower.",
    image: "https://placehold.co/800x520?text=Supply+Chain",
  },
  {
    category: "Educational Platform for Online Learning",
    client: "EduConnect",
    href: "https://www.educonnect.com",
    description:
      "Interactive lessons, real-time feedback loops, and cohort analytics equip EduConnect to deliver meaningful learning outcomes at scale.",
    image: "https://placehold.co/800x520?text=EdTech",
  },
  {
    category: "Mobile App for Travel Planning",
    client: "WanderWise",
    href: "https://www.wanderwise.com",
    description:
      "WanderWise combines smart itineraries, experience curation, and collaborative planning so travelers can discover the world with confidence.",
    image: "https://placehold.co/800x520?text=Travel+Planner",
  },
  {
    category: "Web Application for Customer Relationship Management",
    client: "ConnectCRM",
    href: "https://www.connectcrm.com",
    description:
      "Unified pipelines, integrated messaging, and actionable dashboards allow ConnectCRM users to nurture relationships from lead to loyal advocate.",
    image: "https://placehold.co/800x520?text=CRM+Platform",
  },
];

const contactItems: ContactItem[] = [
  { label: "Contact", value: "hello@squareup.com", href: "mailto:hello@squareup.com" },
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
    <div className="min-h-screen bg-zinc-900 text-neutral-200">
      <div className="mx-auto flex w-full max-w-screen-2xl flex-col font-barlow">
        <Header />
        <main className="flex-1 space-y-24 px-4 pb-24 pt-16 sm:px-6 lg:px-10">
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
  <header className="border-b border-neutral-800">
    <div className="mx-auto flex h-20 max-w-screen-2xl items-center justify-between px-4 sm:px-6 lg:px-10">
      <BrandMark />
      <nav className="hidden items-center gap-8 text-sm font-medium text-neutral-300 lg:flex">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={cn(
              "transition-colors duration-200",
              link.label === "Work" ? "text-white" : "hover:text-white"
            )}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <button className="rounded-xl bg-lime-400 px-5 py-3 text-sm font-medium text-neutral-900 transition-colors duration-200 hover:bg-lime-300">
          Contact Us
        </button>
        <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-800 text-white lg:hidden">
          <MenuIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  </header>
);

const Hero: React.FC = () => (
  <section className="relative overflow-hidden rounded-3xl border border-neutral-800 bg-lime-400/10 px-6 py-16 text-center sm:px-12 lg:px-32">
    <AccentGrid />
    <div className="relative z-10 space-y-4">
      <p className="text-sm uppercase tracking-[0.4em] text-lime-300/80">Our Work</p>
      <h1 className="text-4xl font-semibold text-white sm:text-5xl">Our Works</h1>
      <p className="mx-auto max-w-3xl text-base text-neutral-200 sm:text-lg">
        Discover a portfolio of visually stunning and strategically crafted digital
        products that showcase our creativity and expertise.
      </p>
    </div>
  </section>
);

const ProjectsSection: React.FC = () => (
  <section className="rounded-3xl border border-neutral-800 bg-neutral-900/60">
    <div className="space-y-12 px-6 py-14 sm:px-12 lg:px-20">
      <div className="space-y-8">
        <div className="space-y-4 text-left lg:max-w-3xl">
          <h2 className="text-4xl font-semibold text-white">At SquareUp</h2>
          <p className="text-lg text-neutral-200">
            We have had the privilege of working with a diverse range of clients and
            delivering exceptional digital products that drive success.
          </p>
        </div>
        <div className="inline-flex items-center gap-3 rounded-2xl border border-neutral-800 bg-neutral-900 px-5 py-3 text-sm text-white sm:text-base">
          <span className="inline-flex h-2 w-2 rounded-full bg-lime-400" />
          Here are ten examples of our notable works
        </div>
      </div>
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-x-12">
        {projects.map((project, index) => (
          <ProjectCard key={project.client} project={project} index={index} />
        ))}
      </div>
    </div>
  </section>
);

const ProjectCard: React.FC<{ project: Project; index: number }> = ({
  project,
  index,
}) => (
  <article
    className={cn(
      "flex flex-col gap-6 border-t border-neutral-800 pt-12",
      index < 2 ? "lg:border-t-0" : "",
      index % 2 === 0 ? "lg:pr-12" : "lg:border-l lg:border-neutral-800 lg:pl-12"
    )}
  >
    <header className="rounded-2xl border border-neutral-800 bg-neutral-900/80 px-6 py-5 text-center lg:text-left">
      <p className="text-lg font-medium text-neutral-400 sm:text-xl">
        {project.category}
      </p>
    </header>
    <img
      src={project.image}
      alt={`${project.client} project cover`}
      className="h-64 w-full rounded-2xl object-cover"
      loading="lazy"
    />
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-2xl font-semibold text-white">{project.client}</h3>
          <a
            href={project.href}
            className="mt-2 inline-flex items-center gap-2 rounded-xl bg-neutral-800 px-4 py-2 text-sm font-medium text-neutral-300 transition-colors duration-200 hover:text-white"
            target="_blank"
            rel="noreferrer"
          >
            {project.href.replace("https://", "")}
            <ArrowUpRightIcon className="h-4 w-4 text-lime-400" />
          </a>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-800">
          <ArrowUpRightIcon className="h-6 w-6 text-lime-400" />
        </div>
      </div>
      <p className="text-base leading-7 text-neutral-400">{project.description}</p>
    </div>
  </article>
);

const CtaSection: React.FC = () => (
  <section className="overflow-hidden rounded-3xl border border-neutral-800 bg-gradient-to-br from-lime-300/20 via-transparent to-lime-400/5 px-6 py-16 text-center sm:px-12 lg:px-32">
    <AccentGrid />
    <div className="relative z-10 space-y-6">
      <h2 className="text-3xl font-semibold text-white sm:text-4xl">
        Let us Bring your Ideas to Life in the Digital World.
      </h2>
      <p className="mx-auto max-w-2xl text-base text-neutral-200 sm:text-lg">
        No matter which services you choose, we are committed to delivering
        exceptional results that exceed your expectations. Our multidisciplinary
        team works closely together to ensure seamless collaboration and a unified
        vision for your digital product.
      </p>
      <div className="flex justify-center">
        <a
          href="#"
          className="inline-flex items-center gap-2 rounded-xl bg-lime-400 px-6 py-3 text-base font-medium text-zinc-900 transition-colors duration-200 hover:bg-lime-300"
        >
          Start Project
          <ArrowUpRightIcon className="h-5 w-5 text-zinc-900" />
        </a>
      </div>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="border-t border-neutral-800">
    <div className="mx-auto max-w-screen-2xl px-4 py-12 sm:px-6 lg:px-10">
      <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-6">
          <BrandMark />
          <p className="max-w-xs text-sm text-neutral-400">
            Stay Connected
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 transition-colors duration-200 hover:border-lime-300"
                aria-label={social.name}
              >
                <social.icon className="h-6 w-6 text-lime-400" />
              </a>
            ))}
          </div>
        </div>
        <div className="grid w-full gap-8 sm:grid-cols-2 sm:gap-12 lg:max-w-3xl lg:grid-cols-3">
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">Navigate</h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              {navLinks.map((link) => (
                <li key={`footer-${link.label}`}>
                  <a className="transition-colors duration-200 hover:text-white" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">Contact</h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              {contactItems.map((item) => (
                <li key={item.label}>
                  <span className="block text-neutral-500">{item.label}</span>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="transition-colors duration-200 hover:text-white"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span>{item.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">Newsletter</h4>
            <p className="text-sm text-neutral-400">
              Join our bi-weekly digest for curated product stories and insights.
            </p>
            <form className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="sr-only" htmlFor="newsletter">
                Email address
              </label>
              <input
                id="newsletter"
                type="email"
                placeholder="you@example.com"
                className="flex-1 rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-lime-400 focus:outline-none focus:ring-0"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-xl bg-lime-400 px-4 py-2 text-sm font-medium text-neutral-900 transition-colors duration-200 hover:bg-lime-300"
              >
                Join
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="mt-12 flex flex-col gap-4 border-t border-neutral-800 pt-6 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2023 SquareUp. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="transition-colors duration-200 hover:text-white">
            Privacy
          </a>
          <a href="#" className="transition-colors duration-200 hover:text-white">
            Terms
          </a>
          <a href="#" className="transition-colors duration-200 hover:text-white">
            Cookies
          </a>
        </div>
      </div>
    </div>
  </footer>
);

const BrandMark: React.FC = () => (
  <div className="flex items-center gap-4">
    <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-400">
      <span className="absolute inset-2 rounded-xl bg-zinc-900" />
      <span className="absolute bottom-2 right-3 h-4 w-6 rounded-lg bg-zinc-900/60" />
    </span>
    <span className="text-xl font-semibold text-white">SquareUp</span>
  </div>
);

const AccentGrid: React.FC = () => (
  <span
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(132,204,22,0.25),_transparent_60%)] opacity-80"
  />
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

