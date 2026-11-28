import { Reveal } from "./reveal";

export function About() {
  return (
    <section id="about" className="py-12 scroll-mt-24">
      <h2 className="text-2xl md:text-4xl font-bold tracking-tight mb-6">
        About me
      </h2>
      <Reveal>
        <div className="space-y-4 text-lg text-[var(--text-muted)] font-medium leading-normal">
          <p>
            I&apos;m a Computer Science student at International Islamic
            University Malaysia (IIUM), specialising in Network and Security,
            with a CGPA of 3.68 and an expected graduation in 2027. I&apos;m
            looking for a six-month software engineering internship from February
            2027 in Melaka or Kuala Lumpur.
          </p>
          <ul className="list-disc list-outside pl-5 space-y-2">
            <li>
              I freelanced at DeTA Technologies from May 2025 to April 2026 —
              coordinating Agile sprints on a Laravel government application,
              debugging an ASP.NET Core Web API serving a Next.js app with
              active users, and contributing to a SvelteKit internship platform
              prototype.
            </li>
            <li>
              I ship end to end, with automated tests and CI/CD. Senabayu, my
              homestay booking system, deploys an ASP.NET Core API to Azure
              Container Apps through GitHub Actions, and this site runs on
              Cloudflare Workers after I migrated it off a DigitalOcean VPS.
            </li>
            <li>
              I&apos;m Project Manager (Technical Programme) and Technical
              Operations Officer at Motion U, where I run hands-on Git/GitHub
              and full-stack workshops for 40+ students. I&apos;ve also taught
              ESP32 programming to secondary school students as a Young Coders
              volunteer instructor.
            </li>
            <li>
              Awards: 3rd place at the MotionU Hackathon 2024 and Bronze at
              Innovatex 2025/26. Places We&apos;ve Been was also selected to
              showcase at JomLaunch 2026.
            </li>
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
