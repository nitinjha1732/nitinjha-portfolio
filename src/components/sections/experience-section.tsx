const experiences = [
  {
    company: "Galaxy Weblinks Limited",
    role: "Software Intern",
    period: "March 2026 – June 2026",
    description:
      "Worked on web application development using Next.js, TypeScript, PHP and Laravel. Contributed to REST API development, backend business logic, MySQL database operations, and collaborative software development workflows using Git and GitLab.",
    type: "Internship",
  },
  {
    company: "e-Biz Technocrats Pvt. Ltd.",
    role: "Software Trainee",
    period: "July 2026 – October 2026",
    description:
      "Worked on LPWala, a web application built using PHP, Laravel and Blade. Contributed to REST API development, backend functionality, MySQL database operations, CRUD features, and version control using Git and GitHub.",
    type: "Professional Experience",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="container-custom py-28">
      <div className="mb-14">
        <p className="text-sm tracking-widest text-violet-400">
          03 / EXPERIENCE
        </p>

        <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
          My professional <span className="gradient-text">journey.</span>
        </h2>
      </div>

      <div className="relative space-y-6 border-l border-violet-500/30 pl-7">
        {experiences.map((experience) => (
          <div
            key={experience.company}
            className="glass-card relative rounded-2xl p-7"
          >
            <span className="absolute -left-[34px] top-9 h-3 w-3 rounded-full border-2 border-violet-400 bg-[#08090d]" />

            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm text-violet-400">
                  {experience.type}
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  {experience.company}
                </h3>

                <p className="mt-2 text-gray-400">
                  {experience.role}
                </p>
              </div>

              <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-gray-400">
                {experience.period}
              </span>
            </div>

            <p className="mt-6 max-w-2xl leading-8 text-gray-400">
              {experience.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}