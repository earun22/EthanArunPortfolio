import Link from "next/link";
import { personalInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background-alt">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-foreground-dim sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {personalInfo.name}. Built with Next.js.
        </p>
        <div className="flex gap-6">
          <a href={`mailto:${personalInfo.email}`} className="hover:text-gold-bright transition-colors">
            Email
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold-bright transition-colors"
          >
            LinkedIn
          </a>
          <Link href="/contact" className="hover:text-gold-bright transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
