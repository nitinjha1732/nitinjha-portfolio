const skillCategories = [
  {
    title: "Programming Languages",
    description: "Writing application logic and developing software solutions.",
    skills: ["Python", "JavaScript", "TypeScript", "PHP", "SQL"],
  },
  {
    title: "Frontend Development",
    description: "Building modern and responsive user interfaces.",
    skills: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    description: "Building application logic, APIs and backend services.",
    skills: ["Node.js", "PHP", "Laravel", "REST APIs"],
  },
  {
    title: "Database & ORM",
    description: "Working with databases and data access technologies.",
    skills: ["MySQL", "MongoDB", "Prisma ORM"],
  },
  {
    title: "DevOps & Tools",
    description: "Application development workflows and infrastructure.",
    skills: ["Docker", "Kubernetes", "Git", "GitHub", "GitLab CI/CD", "Linux"],
  },
  {
    title: "Cloud & Infrastructure",
    description: "Working with cloud platforms and infrastructure automation.",
    skills: ["AWS", "Terraform"],
  },
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-y border-white/[0.06] bg-white/[0.015] py-28"
    >
      <div className="container-custom">
        <div className="mb-14">
          <p className="text-sm tracking-widest text-violet-400">
            02 / TECHNICAL SKILLS
          </p>

          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
            Technologies I <span className="gradient-text">work with.</span>
          </h2>

          <p className="mt-5 max-w-xl leading-8 text-gray-400">
            Technologies and tools across software development,
            databases, DevOps and cloud infrastructure.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="glass-card rounded-2xl p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-500/40"
            >
              <h3 className="text-xl font-semibold">
                {category.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                {category.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}