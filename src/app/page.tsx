"use client";

import { useState } from "react";

import AboutSection from "@/components/sections/about-section";
import SkillsSection from "@/components/sections/skills-section";
import ExperienceSection from "@/components/sections/experience-section";
import ProjectsSection from "@/components/sections/projects-section";
import GitHubSection from "@/components/sections/github-section";
import ContactSection from "@/components/sections/contact-section";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "GitHub", href: "#github" },
  { name: "Contact", href: "#contact" },
];

const resumeLink = "/resume/Nitin-Jha-Resume.pdf";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main>
      {/* NAVBAR */}
      <header className="fixed top-0 z-50 w-full border-b border-white/[0.07] bg-[#08090d]/90 backdrop-blur-xl">
        <nav className="container-custom relative flex h-[76px] items-center justify-between">
          {/* LOGO */}
          <a
            href="#home"
            onClick={closeMenu}
            className="shrink-0 text-xl font-bold tracking-tight"
          >
            NJ<span className="text-violet-400">.</span>
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-6 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm text-gray-400 transition hover:text-white"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* DESKTOP ACTIONS */}
          <div className="hidden shrink-0 items-center gap-3 sm:flex">
            <a
              href={resumeLink}
              download="Nitin-Jha-Resume.pdf"
              className="rounded-full border border-white/15 px-4 py-2.5 text-sm font-medium text-gray-300 transition hover:border-violet-400 hover:text-white"
            >
              Resume ↓
            </a>

            <a
              href="#contact"
              className="rounded-full border border-violet-400/40 bg-violet-500/10 px-5 py-2.5 text-sm font-medium text-violet-300 transition hover:bg-violet-500 hover:text-white"
            >
              Let's Talk ↗
            </a>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="flex items-center gap-3 sm:hidden">
            <a
              href={resumeLink}
              download="Nitin-Jha-Resume.pdf"
              className="rounded-full border border-white/15 px-3 py-2 text-xs font-medium text-gray-300 transition hover:border-violet-400 hover:text-white"
            >
              Resume ↓
            </a>

            {/* HAMBURGER BUTTON */}
            <button
              type="button"
              onClick={() => setMenuOpen((previous) => !previous)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-gray-300 transition hover:border-violet-400 hover:text-white"
            >
              <span className="sr-only">
                {menuOpen ? "Close menu" : "Open menu"}
              </span>

              <div className="flex w-5 flex-col gap-[5px]">
                <span
                  className={`h-0.5 w-full rounded-full bg-current transition duration-300 ${
                    menuOpen ? "translate-y-[7px] rotate-45" : ""
                  }`}
                />

                <span
                  className={`h-0.5 w-full rounded-full bg-current transition duration-300 ${
                    menuOpen ? "opacity-0" : ""
                  }`}
                />

                <span
                  className={`h-0.5 w-full rounded-full bg-current transition duration-300 ${
                    menuOpen ? "-translate-y-[7px] -rotate-45" : ""
                  }`}
                />
              </div>
            </button>
          </div>

          {/* MOBILE NAVIGATION MENU */}
          <div
            id="mobile-navigation"
            className={`absolute left-0 right-0 top-[76px] overflow-hidden border-b border-white/10 bg-[#08090d]/95 shadow-2xl backdrop-blur-xl transition-all duration-300 sm:hidden ${
              menuOpen
                ? "visible max-h-[480px] opacity-100"
                : "invisible max-h-0 opacity-0"
            }`}
          >
            <div className="container-custom flex flex-col py-4">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={closeMenu}
                  className="border-b border-white/[0.06] py-3.5 text-sm text-gray-300 transition hover:pl-2 hover:text-violet-300"
                >
                  {item.name}
                </a>
              ))}

              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-4 rounded-lg bg-violet-600 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-violet-500"
              >
                Let's Talk ↗
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative overflow-hidden pb-20 pt-32 sm:pb-24 sm:pt-36"
      >
        {/* BACKGROUND EFFECTS */}
        <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-violet-600/10 blur-[140px]" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-blue-600/10 blur-[140px]" />

        <div className="container-custom relative grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          {/* LEFT CONTENT */}
          <div className="pt-2">
            {/* AVAILABILITY BADGE */}
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-green-400/20 bg-green-400/[0.05] px-4 py-2">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>

              <span className="text-xs tracking-wide text-green-300">
                OPEN TO JUNIOR SOFTWARE DEVELOPER OPPORTUNITIES
              </span>
            </div>

            <p className="mb-4 text-lg text-gray-400">
              Hello, I'm
            </p>

            {/* NAME */}
            <h1 className="text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              Nitin Jha<span className="text-violet-400">.</span>
            </h1>

            {/* PROFESSIONAL HEADLINE */}
            <h2 className="gradient-text mt-5 text-2xl font-semibold leading-tight sm:text-3xl">
              Software Developer | Full Stack Developer
            </h2>

            {/* DESCRIPTION */}
            <p className="mt-7 max-w-xl text-base leading-8 text-gray-400">
              Computer Science graduate with professional experience
              in software development. I build modern web applications
              using React, Next.js, JavaScript and backend technologies,
              with a growing focus on DevOps and cloud infrastructure.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-500">
              Experienced in collaborative development environments,
              REST APIs, database operations and real-world application
              development.
            </p>

            {/* HERO BUTTONS */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <a
                href="#projects"
                className="w-full rounded-lg bg-violet-600 px-7 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-violet-500 sm:w-auto"
              >
                View My Projects ↗
              </a>

              <a
                href={resumeLink}
                download="Nitin-Jha-Resume.pdf"
                className="w-full rounded-lg border border-violet-400/40 bg-violet-500/10 px-7 py-3.5 text-center text-sm font-semibold text-violet-300 transition hover:bg-violet-500 hover:text-white sm:w-auto"
              >
                Download Resume ↓
              </a>

              <a
                href="#contact"
                className="w-full rounded-lg border border-white/15 px-7 py-3.5 text-center text-sm font-semibold text-white transition hover:border-violet-400 sm:w-auto"
              >
                Contact Me
              </a>
            </div>

            {/* SOCIAL LINKS */}
            <div className="mt-10 flex flex-wrap items-center gap-5 text-sm text-gray-400">
              <span>Connect with me</span>

              <a
                href="https://github.com/nitinjha1732"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/nitinjha1732/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                LinkedIn ↗
              </a>

              <a
                href="mailto:nitinjha1732@gmail.com"
                className="transition hover:text-white"
              >
                Email ↗
              </a>
            </div>
          </div>

          {/* RIGHT DEVELOPER CARD */}
          <div className="relative mx-auto w-full max-w-[420px] lg:mx-0 lg:mt-2">
            <div className="glass-card relative rounded-2xl p-6 shadow-2xl shadow-violet-950/30 sm:p-7">
              {/* CARD HEADER */}
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                </div>

                <span className="text-xs text-gray-500">
                  developer.ts
                </span>
              </div>

              {/* CODE CONTENT */}
              <div className="space-y-3 font-mono text-[13px] leading-6 sm:text-sm">
                <p className="text-gray-500">
                  {"// A little about me"}
                </p>

                <p>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-blue-300">developer</span> = {"{"}
                </p>

                <div className="space-y-2 pl-5">
                  <p>
                    <span className="text-gray-400">name:</span>{" "}
                    <span className="text-green-300">"Nitin Jha"</span>,
                  </p>

                  <p>
                    <span className="text-gray-400">role:</span>{" "}
                    <span className="text-green-300">
                      "Software Developer"
                    </span>
                    ,
                  </p>

                  <p>
                    <span className="text-gray-400">education:</span>{" "}
                    <span className="text-green-300">"B.Tech CSE"</span>,
                  </p>

                  <div>
                    <span className="text-gray-400">languages:</span> [
                    <div className="pl-5 text-green-300">
                      <p>"Python",</p>
                      <p>"JavaScript",</p>
                      <p>"TypeScript"</p>
                    </div>
                    ],
                  </div>

                  <div>
                    <span className="text-gray-400">development:</span> [
                    <div className="pl-5 text-green-300">
                      <p>"React & Next.js",</p>
                      <p>"Backend APIs",</p>
                      <p>"DevOps & Cloud"</p>
                    </div>
                    ],
                  </div>

                  <p>
                    <span className="text-gray-400">mindset:</span>{" "}
                    <span className="text-green-300">
                      "Always Learning"
                    </span>
                  </p>
                </div>

                <p>{"}"}</p>

                <p className="pt-2 text-purple-400">
                  // Ready for the next opportunity.
                </p>
              </div>

              {/* CARD FOOTER */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <span className="text-xs text-gray-500">
                  Available for opportunities
                </span>

                <span className="text-xs text-green-400">
                  ● Open to Work
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <AboutSection />

      {/* SKILLS SECTION */}
      <SkillsSection />

      {/* EXPERIENCE SECTION */}
      <ExperienceSection />

      {/* PROJECTS SECTION */}
      <ProjectsSection />

      {/* GITHUB SECTION */}
      <GitHubSection />

      {/* CONTACT SECTION */}
      <ContactSection />

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8">
        <div className="container-custom flex flex-col items-center justify-between gap-4 text-sm text-gray-500 sm:flex-row">
          <p>© 2026 Nitin Jha. All rights reserved.</p>

          <a
            href="#home"
            className="transition hover:text-white"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
  );
}