import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/profile";

const actionClass =
  "inline-flex min-h-11 items-center justify-center rounded-lg px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

function About() {
  const currentRole = profile.experience[0];

  return (
    <div className="space-y-14">
      <section>
        <p className="text-sm font-medium text-blue-700">
          {profile.role} · {profile.location}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-gray-900">
          Hello, I am {profile.name}
        </h1>
        <div className="mt-5 max-w-prose space-y-4 text-base leading-relaxed text-gray-700">
          {profile.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            to="/experience"
            className={`${actionClass} bg-gray-900 text-white hover:bg-gray-800`}
          >
            See experience
          </Link>
          <Link
            to="/projects"
            className={`${actionClass} border border-gray-300 bg-white text-gray-900 hover:bg-gray-100`}
          >
            View projects
          </Link>
          <Link
            to="/contact"
            className={`${actionClass} border border-gray-300 bg-white text-gray-900 hover:bg-gray-100`}
          >
            Get in touch
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-sm font-medium tracking-wide text-gray-500 uppercase">
          Current role
        </h2>
        <Link
          to="/experience"
          className="group mt-3 flex items-start justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-gray-400 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <span>
            <span className="block text-sm text-gray-500">
              {currentRole.dates}
            </span>
            <span className="mt-1 block text-lg font-medium text-gray-900">
              {currentRole.role}
            </span>
            <span className="mt-1 block text-sm text-gray-600">
              {currentRole.organization}
            </span>
          </span>
          <span className="mt-1 inline-flex shrink-0 items-center gap-1 text-sm font-medium text-gray-900">
            Experience
            <ArrowUpRight
              size={16}
              aria-hidden
              className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </span>
        </Link>
      </section>

      <section>
        <h2 className="text-sm font-medium tracking-wide text-gray-500 uppercase">
          Technical skills
        </h2>
        <ul className="mt-3 grid gap-4 sm:grid-cols-2">
          {profile.skills.map((group) => (
            <li
              key={group.title}
              className="rounded-2xl border border-gray-200 bg-white p-4"
            >
              <h3 className="font-medium text-gray-900">{group.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-gray-100 px-2.5 py-1 text-sm text-gray-800"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div>
          <h2 className="text-sm font-medium tracking-wide text-gray-500 uppercase">
            Areas of expertise
          </h2>
          <ul className="mt-3 space-y-2 rounded-2xl border border-gray-200 bg-white p-4">
            {profile.expertise.map((item) => (
              <li key={item} className="text-sm text-gray-800">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-medium tracking-wide text-gray-500 uppercase">
            Languages
          </h2>
          <ul className="mt-3 space-y-2 rounded-2xl border border-gray-200 bg-white p-4">
            {profile.languages.map((language) => (
              <li
                key={language.name}
                className="flex items-baseline justify-between gap-4 text-sm"
              >
                <span className="text-gray-800">{language.name}</span>
                <span className="text-gray-500">{language.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default About;
