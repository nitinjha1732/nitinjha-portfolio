const projects = [
  {
    number: "01",
    title: "NexusOps",
    subtitle: "AI-Powered DevOps Command Center",
    type: "PERSONAL PROJECT",
    description:
      "Developing an Internal Developer Platform to centralize application management, deployments, CI/CD workflows, and Kubernetes operations. The platform aims to simplify developer workflows through a unified interface for managing applications and infrastructure.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Prisma ORM",
      "MySQL",
      "Docker",
      "Kubernetes",
      "GitLab CI/CD",
    ],
    status: "Currently In Development",
    company: "Independent Project",
    liveUrl: null,
    featured: true,
  },
  {
    number: "02",
    title: "Snapture",
    subtitle: "Visual Bug Reporting & Team Collaboration Platform",
    type: "INTERNSHIP PROJECT",
    description:
      "Contributed to the development of a web platform and browser extension for visual bug reporting and team collaboration. The platform supports screenshot capture, video recording, visual annotations, issue classification, and task assignment across QA engineers, developers, and managers.",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Vite",
      "Prisma",
      "Browser Extension",
    ],
    status: "Professional Internship Work",
    company: "Galaxy Weblinks Limited",
    liveUrl: "https://snapture.galaxyweblinks.com/",
    featured: false,
  },
  {
    number: "03",
    title: "AiDocs",
    subtitle: "AI-Powered Developer Productivity & Analytics Platform",
    type: "INTERNSHIP PROJECT",
    description:
      "Contributed to an AI-powered developer productivity and efficiency platform. Gained practical experience working with developer and manager workflows, task tracking, reporting, and analytics-related functionality as part of the development team.",
    technologies: [
      "Next.js",
      "TypeScript",
      "MySQL",
      "Prisma ORM",
      "REST APIs",
      "Git",
      "Linux",
    ],
    status: "Professional Internship Work",
    company: "Galaxy Weblinks Limited",
    liveUrl: "https://aidocs.galaxyweblinks.com/dashboard",
    featured: false,
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-y border-white/[0.06] bg-white/[0.015] py-28"
    >
      <div className="container-custom">
        {/* Section Heading */}
        <div className="mb-14">
          <p className="text-sm tracking-widest text-violet-400">
            04 / MY WORK
          </p>

          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
            Projects & <span className="gradient-text">Experience.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-gray-400">
            Explore my personal development projects and professional
            internship contributions, showcasing my experience in full-stack
            development, web technologies, and DevOps.
          </p>
        </div>

        {/* Project Categories */}
        <div className="mb-9 flex flex-wrap gap-3">
          <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-xs font-medium text-violet-300">
            Personal Project
          </span>

          <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-medium text-blue-300">
            Professional Internship Work
          </span>
        </div>

        {/* Project Cards */}
        <div className="grid gap-7 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.number}
              className={`glass-card group relative overflow-hidden rounded-2xl p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-500/40 sm:p-9 ${
                project.featured ? "lg:col-span-2" : ""
              }`}
            >
              {/* Background Effect */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-600/10 blur-[100px] transition group-hover:bg-violet-600/20" />

              <div className="relative">
                {/* Project Number and Type */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-sm text-violet-400">
                    PROJECT_{project.number}
                  </span>

                  <span
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium ${
                      project.type === "PERSONAL PROJECT"
                        ? "border-violet-400/30 bg-violet-500/10 text-violet-300"
                        : "border-blue-400/30 bg-blue-500/10 text-blue-300"
                    }`}
                  >
                    {project.type}
                  </span>
                </div>

                {/* Project Information */}
                <div className="mt-9">
                  <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    {project.title}
                    <span className="text-violet-400">.</span>
                  </h3>

                  <h4 className="mt-2 text-lg font-medium text-gray-300">
                    {project.subtitle}
                  </h4>

                  <p className="mt-3 text-sm font-medium text-violet-300">
                    {project.company}
                  </p>
                </div>

                {/* Description */}
                <p className="mt-6 max-w-3xl text-sm leading-8 text-gray-400">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-8">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-500">
                    Technologies Used
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300 transition hover:border-violet-400/40 hover:text-white"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Footer */}
                <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <div>
                    <span
                      className={`inline-flex items-center gap-2 text-sm ${
                        project.featured
                          ? "text-amber-300"
                          : "text-gray-400"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          project.featured
                            ? "bg-amber-400"
                            : "bg-blue-400"
                        }`}
                      />
                      {project.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.title} project`}
                        className="text-sm font-semibold text-violet-300 transition hover:text-white"
                      >
                        Live Project ↗
                      </a>
                    ) : (
                      <span className="text-sm font-medium text-gray-500">
                        Coming Soon
                      </span>
                    )}

                    <span className="text-sm text-gray-500">
                      {project.featured
                        ? "Featured Project"
                        : "Team Contribution"}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}