import {
  ArrowUpRight,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { profile, type ProfileLinkLabel } from "../data/profile";

const linkIcons: Record<ProfileLinkLabel, typeof Linkedin> = {
  LinkedIn: Linkedin,
  GitHub: Github,
  "Google Scholar": GraduationCap,
};

function Contact() {
  return (
    <section>
      <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
        Contact
      </h1>

      <ul className="mt-8 space-y-3">
        <li className="rounded-2xl border border-gray-200 bg-white p-4">
          <a
            href={`mailto:${profile.email}`}
            className="flex min-h-11 min-w-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <Mail className="shrink-0 text-blue-700" size={20} aria-hidden />
            <span className="min-w-0">
              <span className="block text-sm text-gray-500">Email</span>
              <span className="block font-medium break-all text-gray-900">
                {profile.email}
              </span>
            </span>
          </a>
        </li>

        <li className="rounded-2xl border border-gray-200 bg-white p-4">
          <a
            href={`tel:${profile.phone}`}
            className="flex min-h-11 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <Phone className="shrink-0 text-blue-700" size={20} aria-hidden />
            <span>
              <span className="block text-sm text-gray-500">Phone</span>
              <span className="block font-medium text-gray-900">
                {profile.phoneDisplay}
              </span>
            </span>
          </a>
        </li>

        {profile.links.map((link) => {
          const Icon = linkIcons[link.label];
          return (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-16 items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-4 transition hover:border-gray-400 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Icon
                    className="shrink-0 text-blue-700"
                    size={20}
                    aria-hidden
                  />
                  <span className="min-w-0">
                    <span className="block font-medium text-gray-900">
                      {link.label}
                    </span>
                    <span className="block truncate text-sm text-gray-500">
                      {link.display}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="shrink-0" size={16} aria-hidden />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default Contact;
