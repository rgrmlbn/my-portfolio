// Projects.jsx
import internfloPreview from "../../assets/images/projects/internflo/internfloprev.png";
import dentalPreview from "../../assets/images/projects/dentalcare/dentalprev.png";
import portfolioPreview from "../../assets/images/projects/portfolio/portfolioprev.png";
import roomancePreview from "../../assets/images/projects/roomance/roomanceprev.png";
import pimsPreview from "../../assets/images/projects/pims/pimsprev.png";
import {
  FaGithub,
  FaReact,
  FaPhp,
  FaDocker,
  FaExternalLinkAlt,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaNetworkWired,
  FaBell,
  FaFileAlt,
} from "react-icons/fa";
import {
  SiSpring,
  SiMysql,
  SiGooglecloud,
  SiRedis,
  SiJsonwebtokens,
  SiTailwindcss,
  SiCloudinary,
  SiResend,
} from "react-icons/si";

const projects = [
    {
    image: pimsPreview,
    alt: "PIMS logo",
    title: "PIMS — Point of Sale and Inventory Management System",
    description:
      "POS and Inventory Management System for managing products, categories, stock, sales, purchases, and user accounts with real-time notifications, barcode generation, cross-device barcode scanning, and exportable reports.",
    techStack: [
      { name: "Spring Boot", icon: SiSpring },
      { name: "React", icon: FaReact },
      { name: "MySQL", icon: SiMysql },
      { name: "JasperReports", icon: FaFileAlt },
      { name: "Redis", icon: SiRedis },
      { name: "WebSocket", icon: FaNetworkWired },
      { name: "STOMP.js", icon: FaBell },
      { name: "JWT", icon: SiJsonwebtokens },
      { name: "Cloudinary", icon: SiCloudinary },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Docker", icon: FaDocker },
    ],
    demoUrl: "https://pims-inventory.vercel.app/",
    githubUrl: "https://github.com/rgrmlbn/POS-Inventory-System",
  },
  {
    image: dentalPreview,
    alt: "Dental Appointment System Preview",
    title: "DentalCare — Dental Appointment System",
    description:
      "Dental appointment platform for patients to book visits and clinic staff to manage doctor profiles, schedules, and bookings, with automated emails to keep patients informed about appointment changes and confirmations.",
    techStack: [
      { name: "Spring Boot", icon: SiSpring },
      { name: "React", icon: FaReact },
      { name: "MySQL", icon: SiMysql },
      { name: "Redis", icon: SiRedis },
      { name: "JWT", icon: SiJsonwebtokens },
      { name: "Resend", icon: SiResend },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Docker", icon: FaDocker },
    ],
    demoUrl: "https://dentalcare-appointment.vercel.app/",
    githubUrl: "https://github.com/rgrmlbn/Dental-Appointment-System",
  },



  {
    image: roomancePreview,
    alt: "Roomance Staycation Booking System Preview",
    title: "Roomance — Staycation Booking System",
    description:
      "Staycation booking platform where hosts manage property listings and reservations while guests discover available stays, compare details, and book online through a responsive interface designed to make planning simple.",
    techStack: [
      { name: "Spring Boot", icon: SiSpring },
      { name: "React", icon: FaReact },
      { name: "MySQL", icon: SiMysql },
      { name: "Redis", icon: SiRedis },
      { name: "JWT", icon: SiJsonwebtokens },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Docker", icon: FaDocker },
    ],
    demoUrl: "https://roomance-booking.vercel.app/",
    githubUrl: "https://github.com/rgrmlbn/Staycation-Booking-System",
  },
  {
    image: portfolioPreview,
    alt: "Portfolio Preview",
    title: "Portfolio — Personal Website",
    description:
      "Personal portfolio website showcasing my development skills, projects, and experience, with a contact form that lets visitors send inquiries directly. Submissions are validated and saved for follow-up with each sender.",
    techStack: [
      { name: "Spring Boot", icon: SiSpring },
      { name: "React", icon: FaReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "MySQL", icon: SiMysql },
      { name: "Docker", icon: FaDocker },
    ],
    demoUrl: "https://portfolio-roger-malabanan.vercel.app/",
    githubUrl: "https://github.com/rgrmlbn/portfolio",
  },
  {
    image: internfloPreview,
    alt: "Internflo Preview",
    title: "Internflo — Internship Portal",
    description:
      "Internship Portal that connects University of Caloocan City students with internships matching their courses and skills, including an OJT Monitoring System for advisors to track student progress.",
    techStack: [
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "JavaScript", icon: FaJs },
      { name: "PHP", icon: FaPhp },
      { name: "MySQL", icon: SiMysql },
      { name: "Google Cloud", icon: SiGooglecloud },
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/rgrmlbn/Internflo-Capstone-Thesis-",
  },
];

function ProjectCard({
  image,
  alt,
  title,
  description,
  techStack,
  demoUrl,
  githubUrl,
}) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded border border-[var(--color-ink-dark)]/8 bg-[var(--color-white)] transition-all duration-[350ms] ease-out hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
      <img
        src={image}
        alt={alt}
        className="block aspect-video w-full cursor-zoom-in object-cover transition-opacity duration-150 hover:opacity-90"
      />

      <div className="flex flex-1 flex-col bg-[var(--color-white)] px-5 pb-6 pt-5 md:px-6 md:pb-[1.6rem] md:pt-[1.4rem] ">
        <h3 className="mb-2 font-[var(--font-display)] text-[1.05rem] font-bold text-[var(--color-ink)] md:text-[1.2rem]">
          {title}
        </h3>

        <p className="mb-3 text-[0.82rem] leading-[1.6] text-[var(--color-graph)] md:mb-4 md:text-[0.88rem] md:leading-[1.65]">
          {description}
        </p>

        <div className="mb-5 flex flex-wrap gap-x-4 gap-y-2 md:mb-[1.2rem]">
          {techStack.map(({ name, icon: Icon }) => (
            <span
              key={name}
              className="flex items-center gap-1.5 text-[0.72rem] font-semibold text-[var(--color-muted)] md:text-[0.78rem]"
            >
              <Icon className="text-[0.95rem] md:text-[1.05rem]" />
              {name}
            </span>
          ))}
        </div>

        <div className="mt-auto flex gap-3">
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-[0.4rem] rounded border-none bg-[var(--color-ink)] px-4 py-[0.55rem] text-center font-[var(--font-body)] text-[0.72rem] font-bold uppercase tracking-[0.07em] text-[var(--color-white)] shadow-[0_4px_14px_rgba(0,0,0,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.05)] md:px-4 md:py-[0.6rem] md:text-[0.78rem]"
          >
            <FaExternalLinkAlt className="shrink-0 text-[0.68rem] md:text-[0.72rem]" />
            View
          </a>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-[0.4rem] rounded border-2 border-[var(--color-ink-dark)] bg-transparent px-4 py-[0.55rem] font-[var(--font-body)] text-[0.72rem] font-bold uppercase tracking-[0.07em] text-[var(--color-ink-dark)] shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.05)] md:px-4 md:py-[0.6rem] md:text-[0.78rem]"
          >
            <FaGithub className="shrink-0 text-[0.85rem] md:text-[0.95rem]" />
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}

export default function ProjectSection() {
  return (
    <section id="projects" className="bg-[var(--color-taste)] py-16 md:py-24">
      <div className="container">
        <div className="mb-14 text-center">
          <p className="mb-[0.6rem] text-[0.70rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)] md:text-[0.78rem]">
            My Work
          </p>
          <h2 className="font-[var(--font-display)] text-[clamp(2rem,4vw,3rem)] font-black tracking-[-0.02em] text-[var(--color-ink)]">
            Projects
          </h2>
          <div className="mx-auto mt-4 h-[3px] w-30 rounded bg-[var(--color-ink)]" />
        </div>

        <div className="grid w-full grid-cols-1 items-stretch gap-6 md:max-w-[1200px] md:mx-auto md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
