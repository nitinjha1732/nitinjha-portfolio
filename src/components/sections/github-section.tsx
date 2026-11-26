"use client";

import { useEffect, useState } from "react";

interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  followers: number;
  following: number;
  public_repos: number;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

export default function GitHubSection() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGitHubData() {
      try {
        setLoading(true);
        setError("");

        const [userResponse, repoResponse] = await Promise.all([
          fetch("https://api.github.com/users/nitinjha1732", {
            signal: controller.signal,
          }),
          fetch(
            "https://api.github.com/users/nitinjha1732/repos?sort=updated&per_page=6&type=owner",
            {
              signal: controller.signal,
            }
          ),
        ]);

        if (!userResponse.ok || !repoResponse.ok) {
          throw new Error("Unable to load GitHub information.");
        }

        const userData: GitHubUser = await userResponse.json();
        const repoData: GitHubRepo[] = await repoResponse.json();

        setUser(userData);

        setRepos(
          repoData
            .filter((repo) => repo.name)
            .sort(
              (a, b) =>
                new Date(b.updated_at).getTime() -
                new Date(a.updated_at).getTime()
            )
        );
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(
          "GitHub information is temporarily unavailable. Please visit my GitHub profile directly."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchGitHubData();

    return () => controller.abort();
  }, []);

  return (
    <section
      id="github"
      className="border-y border-white/[0.06] bg-white/[0.015] py-28"
    >
      <div className="container-custom">
        {/* SECTION HEADING */}
        <div className="mb-14">
          <p className="text-sm tracking-widest text-violet-400">
            05 / GITHUB
          </p>

          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
            GitHub & <span className="gradient-text">Code.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-gray-400">
            Explore my GitHub profile, development projects, and
            public repositories to see what I have been working on.
          </p>
        </div>

        {/* LOADING STATE */}
        {loading && (
          <div className="space-y-7">
            <div className="glass-card flex animate-pulse flex-col gap-5 rounded-2xl p-7 sm:flex-row sm:items-center">
              <div className="h-24 w-24 shrink-0 rounded-full bg-white/10" />

              <div className="flex-1 space-y-3">
                <div className="h-6 w-40 rounded bg-white/10" />
                <div className="h-4 w-28 rounded bg-white/10" />
                <div className="h-4 w-full max-w-md rounded bg-white/10" />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="glass-card h-48 animate-pulse rounded-xl p-6"
                >
                  <div className="h-5 w-32 rounded bg-white/10" />
                  <div className="mt-5 h-4 w-full rounded bg-white/10" />
                  <div className="mt-3 h-4 w-2/3 rounded bg-white/10" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ERROR STATE */}
        {!loading && error && (
          <div className="glass-card rounded-2xl p-8 text-center">
            <p className="text-red-400">{error}</p>

            <a
              href="https://github.com/nitinjha1732"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
            >
              Open GitHub Profile ↗
            </a>
          </div>
        )}

        {/* GITHUB PROFILE */}
        {!loading && !error && user && (
          <>
            <div className="glass-card relative overflow-hidden rounded-2xl p-7 sm:p-9">
              {/* BACKGROUND EFFECT */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-600/10 blur-[100px]" />

              <div className="relative flex flex-col gap-7 sm:flex-row sm:items-center">
                {/* AVATAR */}
                <img
                  src={user.avatar_url}
                  alt={`${user.login} GitHub profile`}
                  width={104}
                  height={104}
                  loading="lazy"
                  className="h-24 w-24 shrink-0 rounded-full border-2 border-violet-400/40 object-cover sm:h-28 sm:w-28"
                />

                {/* PROFILE INFORMATION */}
                <div className="min-w-0 flex-1">
                  <h3 className="text-2xl font-bold sm:text-3xl">
                    {user.name || user.login}
                  </h3>

                  <p className="mt-1 text-sm text-violet-300">
                    @{user.login}
                  </p>

                  <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400">
                    {user.bio || "Software Developer"}
                  </p>

                  {/* PROFILE STATS */}
                  <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 text-sm text-gray-400">
                    <span>
                      <strong className="text-white">
                        {user.public_repos}
                      </strong>{" "}
                      Public Repositories
                    </span>

                    <span>
                      <strong className="text-white">
                        {user.followers}
                      </strong>{" "}
                      Followers
                    </span>

                    <span>
                      <strong className="text-white">
                        {user.following}
                      </strong>{" "}
                      Following
                    </span>
                  </div>
                </div>

                {/* PROFILE BUTTON */}
                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-lg bg-violet-600 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-violet-500"
                >
                  View GitHub Profile ↗
                </a>
              </div>
            </div>

            {/* REPOSITORIES HEADING */}
            <div className="mb-7 mt-14 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                  Recent Activity
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  Public Repositories
                </h3>
              </div>

              <a
                href={user.html_url + "?tab=repositories"}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-violet-300 transition hover:text-white"
              >
                View All Repositories ↗
              </a>
            </div>

            {/* REPOSITORY CARDS */}
            {repos.length > 0 ? (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${repo.name} repository on GitHub`}
                    className="glass-card group flex min-h-[220px] flex-col rounded-xl p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40"
                  >
                    {/* REPOSITORY NAME */}
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="break-all text-lg font-semibold text-violet-300 transition group-hover:text-white">
                        {repo.name}
                      </h4>

                      <span className="shrink-0 text-gray-500 transition group-hover:text-violet-300">
                        ↗
                      </span>
                    </div>

                    {/* DESCRIPTION */}
                    <p className="mt-4 flex-1 text-sm leading-7 text-gray-400">
                      {repo.description || "No description available."}
                    </p>

                    {/* REPOSITORY DETAILS */}
                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 pt-5 text-xs text-gray-400">
                      <span className="flex items-center gap-1.5">
                        <span className="text-violet-400">●</span>
                        {repo.language || "Other"}
                      </span>

                      <span>
                        ★ {repo.stargazers_count}
                      </span>

                      <span>
                        Forks: {repo.forks_count}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="glass-card rounded-xl p-8 text-center">
                <p className="text-gray-400">
                  No public repositories are available right now.
                </p>
              </div>
            )}

            {/* BOTTOM CTA */}
            <div className="mt-10 text-center">
              <a
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-gray-300 transition hover:border-violet-400 hover:text-white"
              >
                Explore My GitHub
                <span>↗</span>
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}