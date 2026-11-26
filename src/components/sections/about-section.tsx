const highlights = [
  {
    number: "2025",
    label: "B.Tech Computer Science Graduate",
  },
  {
    number: "Full Stack",
    label: "Software Development",
  },
  {
    number: "DevOps & Cloud",
    label: "Infrastructure & Automation",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="container-custom py-28">
      <div className="mb-12">
        <p className="text-sm font-medium tracking-widest text-violet-400">
          01 / ABOUT ME
        </p>

        <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
          A little about <span className="gradient-text">my journey.</span>
        </h2>
      </div>

      <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-lg leading-9 text-gray-300">
            I am a Computer Science graduate and Software Developer
            passionate about building modern, scalable and user-focused
            web applications using contemporary technologies.
          </p>

          <p className="mt-6 leading-8 text-gray-400">
            I have professional experience as a Software Intern at
            Galaxy Weblinks Limited and Software Trainee at e-Biz
            Technocrats Pvt. Ltd., where I gained practical exposure
            to full-stack development, REST APIs, database operations
            and collaborative software development.
          </p>

          <p className="mt-6 leading-8 text-gray-400">
            My technical interests include Python, JavaScript,
            TypeScript, React.js, Next.js, Node.js, PHP, Laravel,
            MySQL and MongoDB. I also enjoy working with Docker,
            Kubernetes, AWS and CI/CD technologies.
          </p>

          <p className="mt-6 leading-8 text-gray-400">
            Currently, I am focused on strengthening my full-stack
            development skills while exploring DevOps, cloud
            infrastructure and automation through hands-on projects
            like NexusOps.
          </p>
        </div>

        <div className="grid gap-4">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="glass-card rounded-xl p-6 transition hover:border-violet-500/40"
            >
              <h3 className="text-2xl font-bold gradient-text">
                {item.number}
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}