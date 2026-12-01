
const skillCategories = [
  {
    title: "Programming",
    skills: ["Python", "JavaScript", "SQL"],
  },
  {
    title: "Web Technologies",
    skills: ["HTML", "CSS", "React.js", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Django", "Flask", "Node.js", "REST APIs", "WebSocket"],
  },
  {
    title: "Database",
    skills: ["MySQL", "MongoDB"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code"],
  },
  {
    title: "Cloud",
    skills: ["AWS (Basics)"],
  },
  {
    title: "Concepts",
    skills: ["OOP", "Basic DSA", "API Integration", "File Handling"],
  },
  {
    title: "Artificial Intelligence",
    skills: ["AI/ML Basics", "LLM Basics", "Generative AI"],
  },
];

const projectModules = [
  "Employee Management",
  "Attendance & Leave",
  "Performance Management",
  "Project Management",
  "Task & Workflow",
  "Client & CRM",
  "Finance & Accounts",
  "Communication",
  "Reports & Analytics",
];

const technologies = [
  "Next.js",
  "React.js",
  "Tailwind CSS",
  "Python",
  "FastAPI",
  "MySQL",
  "SQLAlchemy",
  "JWT Authentication",
];

const contactLinks = {
  linkedin: "https://www.linkedin.com/in/yuvabalaji08/",
  email: "mailto:yuvabalajiofficial@gmail.com",
  phone: "tel:+917448753315",
  whatsapp: "https://wa.me/917448753315",
  github: "https://github.com/yuvabalaji-dev",
  resume: "/Yuva_Resume.pdf",
};

const educationDetails = [
  {
    qualification: "Bachelor of Engineering",
    specialization: "Information Technology",
    institution: "Rajalakshmi Engineering College",
    period: "2022 – 2026",
    score: "CGPA: 6.82",
    level: "Undergraduate",
  },
  {
    qualification: "Higher Secondary School",
    specialization: "12th Standard",
    institution: "Victoria Matriculation Higher Secondary School",
    period: "2022",
    score: "77.5%",
    level: "Higher Secondary",
  },
  {
    qualification: "Secondary School",
    specialization: "10th Standard",
    institution: "Victoria Matriculation Higher Secondary School",
    period: "2020",
    score: "85.8%",
    level: "SSLC",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080810] text-white selection:bg-violet-500/40">

      {/* NAVIGATION */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#080810]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a href="#home" className="text-2xl font-black tracking-widest">
            YUVA<span className="text-violet-400">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
            <a href="#home" className="transition hover:text-violet-400">Home</a>
            <a href="#about" className="transition hover:text-violet-400">About</a>
            <a href="#skills" className="transition hover:text-violet-400">Skills</a>
            <a href="#project" className="transition hover:text-violet-400">Project</a>
            <a href="#education" className="transition hover:text-violet-400">Education</a>
            <a href="#contact" className="transition hover:text-violet-400">Contact</a>
          </div>

          <a
            href="#contact"
            className="rounded-full border border-violet-400/50 px-5 py-2 text-sm font-semibold transition hover:bg-violet-600"
          >
            Let's Connect ↗
          </a>

        </div>
      </nav>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative mx-auto flex min-h-[680px] max-w-7xl items-center px-6 py-24"
      >

        <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-violet-600/20 blur-[120px]" />

        <div className="relative max-w-4xl">

          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-green-400/30 bg-green-500/10 px-4 py-2 text-sm text-green-300">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Open to Opportunities
          </div>

          <p className="mb-4 text-lg text-gray-400">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-black tracking-tight sm:text-7xl md:text-8xl">
            YUVA<span className="text-violet-400">.</span>
          </h1>

          <h2 className="mt-5 text-2xl font-semibold leading-relaxed text-gray-200 sm:text-3xl">
            Information Technology Graduate
            <br />
            <span className="text-violet-400">
              Aspiring Software Professional.
            </span>
          </h2>

          <p className="mt-7 max-w-2xl text-base leading-8 text-gray-400">
            I'm a 2026 B.Tech Information Technology graduate
            from Rajalakshmi Engineering College, actively
            seeking fresher opportunities. I enjoy building
            practical applications, solving problems and
            continuously learning new technologies.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#project"
              className="rounded-lg bg-violet-600 px-7 py-3.5 font-semibold transition hover:bg-violet-500"
            >
              View My Project ↗
            </a>

            <a
              href={contactLinks.resume}
              download="Yuva_Resume.pdf"
              className="rounded-lg border border-violet-400/50 px-7 py-3.5 font-semibold transition hover:bg-violet-600"
            >
              Download Resume ↓
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-white/20 px-7 py-3.5 font-semibold transition hover:border-violet-400 hover:text-violet-300"
            >
              Contact Me
            </a>

          </div>

          <div className="mt-16 flex flex-wrap gap-12 border-t border-white/10 pt-8">

            <div>
              <p className="text-3xl font-bold">2026</p>
              <p className="mt-1 text-sm text-gray-500">Graduate</p>
            </div>

            <div>
              <p className="text-3xl font-bold">1</p>
              <p className="mt-1 text-sm text-gray-500">Featured Project</p>
            </div>

            <div>
              <p className="text-3xl font-bold">8</p>
              <p className="mt-1 text-sm text-gray-500">Skill Categories</p>
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="border-y border-white/10 bg-[#0d0d18]">

        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
              Get to know me
            </p>

            <h2 className="text-4xl font-bold sm:text-5xl">
              About <span className="text-violet-400">Me.</span>
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-gray-400">

            <p>
              I am a 2026 B.Tech Information Technology graduate
              from Rajalakshmi Engineering College.
            </p>

            <p>
              I have an interest in programming, web technologies,
              backend development, databases and artificial intelligence.
            </p>

            <p>
              Through my academic and development experience,
              I have worked on an End-to-End ERP Management System
              using Next.js, FastAPI and MySQL.
            </p>

            <p>
              As a fresher, I am looking for an opportunity where
              I can apply my technical knowledge, learn from
              experienced professionals and contribute to
              real-world projects.
            </p>

          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="mx-auto max-w-7xl px-6 py-24">

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
          My technical knowledge
        </p>

        <h2 className="text-4xl font-bold sm:text-5xl">
          Technical <span className="text-violet-400">Skills.</span>
        </h2>

        <p className="mt-5 max-w-xl leading-7 text-gray-400">
          My technical skills and tools across programming,
          web development, backend technologies, databases
          and emerging technologies.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="rounded-2xl border border-white/10 bg-[#11111e] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/50"
            >

              <h3 className="mb-5 text-lg font-bold text-violet-300">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2">

                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-gray-300 transition hover:border-violet-400/40 hover:text-white"
                  >
                    {skill}
                  </span>
                ))}

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* FEATURED PROJECT */}
      <section id="project" className="border-y border-white/10 bg-[#0d0d18]">

        <div className="mx-auto max-w-7xl px-6 py-24">

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            My featured work
          </p>

          <h2 className="text-4xl font-bold sm:text-5xl">
            Featured <span className="text-violet-400">Project.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-7 text-gray-400">
            A practical software application developed to
            demonstrate my knowledge of full-stack development,
            database management and API integration.
          </p>

          <article className="group mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#11111e] transition duration-300 hover:border-violet-400/50">

            <div className="grid md:grid-cols-2">

              <div className="flex min-h-[350px] flex-col justify-center bg-gradient-to-br from-violet-950 via-[#17132c] to-[#10101b] p-8 md:p-12">

                <span className="text-sm font-semibold tracking-[0.25em] text-violet-300">
                  FEATURED PROJECT / 01
                </span>

                <h3 className="mt-8 text-3xl font-bold leading-tight sm:text-4xl">
                  Studio Lite LLP
                  <br />
                  <span className="text-violet-400">
                    ERP Management System
                  </span>
                </h3>

                <p className="mt-5 leading-7 text-gray-300">
                  End-to-End ERP Management System for an IT Company
                </p>

                <a
                  href="https://github.com/yuvabalaji-dev/StudioLite-ERP"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-9 inline-flex w-fit rounded-lg bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-500"
                >
                  View GitHub Repository ↗
                </a>

              </div>

              <div className="p-8 md:p-12">

                <p className="text-xs font-semibold tracking-[0.25em] text-violet-400">
                  PROJECT OVERVIEW
                </p>

                <h4 className="mt-5 text-2xl font-bold">
                  About the Project
                </h4>

                <p className="mt-5 leading-8 text-gray-400">
                  Developed an end-to-end ERP management application
                  for Studio Lite LLP to manage essential IT company
                  operations through a centralized platform.
                </p>

                <p className="mt-4 leading-8 text-gray-400">
                  The application includes employee management,
                  attendance, leave workflows, project and task
                  management, CRM, finance, communication and
                  reporting features.
                </p>

                <div className="mt-8">
                  <h4 className="font-semibold">Core Modules</h4>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {projectModules.map((module) => (
                      <span
                        key={module}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300"
                      >
                        {module}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <h4 className="font-semibold">Technology Stack</h4>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-2 text-xs text-violet-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </article>

        </div>
      </section>

      {/* CAREER OPPORTUNITIES */}
      <section className="mx-auto max-w-7xl px-6 py-24">

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-green-400">
          Career Opportunities
        </p>

        <h2 className="text-4xl font-bold sm:text-5xl">
          Ready for my first
          <span className="text-violet-400"> opportunity.</span>
        </h2>

        <p className="mt-6 max-w-2xl leading-8 text-gray-400">
          I am a 2026 Information Technology graduate actively
          seeking fresher opportunities. I am eager to apply my
          technical knowledge, learn new technologies, collaborate
          with teams and contribute to meaningful projects.
        </p>

      </section>

      {/* EDUCATION SECTION */}
      <section id="education" className="border-y border-white/10 bg-[#0d0d18]">

        <div className="mx-auto max-w-7xl px-6 py-24">

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            Academic background
          </p>

          <h2 className="text-4xl font-bold sm:text-5xl">
            Education<span className="text-violet-400">.</span>
          </h2>

          <p className="mt-5 max-w-xl leading-7 text-gray-400">
            My academic journey from school education to
            undergraduate studies.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {educationDetails.map((education) => (
              <article
                key={education.level}
                className="group rounded-2xl border border-white/10 bg-[#11111e] p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-400/50"
              >

                <div className="flex items-center justify-between gap-3">

                  <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-300">
                    {education.level}
                  </span>

                  <span className="text-sm font-semibold text-violet-400">
                    {education.period}
                  </span>

                </div>

                <h3 className="mt-7 text-xl font-bold leading-snug">
                  {education.qualification}
                </h3>

                <p className="mt-2 text-base text-violet-300">
                  {education.specialization}
                </p>

                <p className="mt-5 min-h-14 text-sm leading-6 text-gray-400">
                  {education.institution}
                </p>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-sm font-semibold text-white">
                    {education.score}
                  </p>
                </div>

              </article>
            ))}

          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="bg-[#080810]">

        <div className="mx-auto max-w-5xl px-6 py-24">

          <div className="text-center">

            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
              Let's connect
            </p>

            <h2 className="text-4xl font-black sm:text-6xl">
              Let's start my
              <br />
              <span className="text-violet-400">
                career journey.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl leading-8 text-gray-400">
              I'm actively looking for fresher opportunities.
              Feel free to contact me for professional connections
              and opportunities.
            </p>

          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2">

            {/* PHONE */}
            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-[#11111e] p-6 transition hover:border-violet-400/50">
              <div>
                <p className="text-sm text-violet-400">Phone</p>
                <h3 className="mt-3 text-lg font-semibold text-white">
                  +91 7448753315
                </h3>
              </div>

              <a
                href={contactLinks.phone}
                className="w-fit cursor-pointer rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-violet-500"
              >
                Call Me ↗
              </a>
            </div>

            {/* EMAIL */}
            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-[#11111e] p-6 transition hover:border-violet-400/50">
              <div>
                <p className="text-sm text-violet-400">Email</p>
                <h3 className="mt-3 break-all text-lg font-semibold text-white">
                  yuvabalajiofficial@gmail.com
                </h3>
              </div>

              <a
                href={contactLinks.email}
                className="w-fit cursor-pointer rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-violet-500"
              >
                Send Email ↗
              </a>
            </div>

            {/* LINKEDIN */}
            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-[#11111e] p-6 transition hover:border-violet-400/50">
              <div>
                <p className="text-sm text-violet-400">LinkedIn</p>
                <h3 className="mt-3 break-all text-lg font-semibold text-white">
                  linkedin.com/in/yuvabalaji08
                </h3>
              </div>

              <a
                href={contactLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-fit cursor-pointer rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-violet-500"
              >
                Visit Profile ↗
              </a>
            </div>

            {/* WHATSAPP */}
            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-[#11111e] p-6 transition hover:border-green-400/50">
              <div>
                <p className="text-sm text-green-400">WhatsApp</p>
                <h3 className="mt-3 text-lg font-semibold text-white">
                  +91 7448753315
                </h3>
              </div>

              <a
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="w-fit cursor-pointer rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-green-500"
              >
                Chat Now ↗
              </a>
            </div>

            {/* GITHUB */}
            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-[#11111e] p-6 transition hover:border-violet-400/50 sm:col-span-2">
              <div>
                <p className="text-sm text-violet-400">GitHub</p>
                <h3 className="mt-3 break-all text-lg font-semibold text-white">
                  github.com/yuvabalaji-dev
                </h3>
              </div>

              <a
                href={contactLinks.github}
                target="_blank"
                rel="noreferrer"
                className="w-fit cursor-pointer rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-violet-500"
              >
                View GitHub Profile ↗
              </a>
            </div>

          </div>

          {/* RESUME DOWNLOAD */}
          <div className="mt-12 text-center">

            <p className="mb-5 text-gray-400">
              Interested in my profile? You can download my resume.
            </p>

            <a
              href={contactLinks.resume}
              download="Yuva_Resume.pdf"
              className="inline-block cursor-pointer rounded-lg border border-violet-400/50 px-8 py-3.5 font-semibold text-violet-300 transition hover:bg-violet-600 hover:text-white"
            >
              Download My Resume ↓
            </a>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-gray-500 sm:flex-row">

          <p>
            © 2026 YUVA. All rights reserved.
          </p>

          <a
            href="#home"
            className="transition hover:text-violet-400"
          >
            Back to top ↑
          </a>

        </div>
      </footer>

    </main>
  );
}
