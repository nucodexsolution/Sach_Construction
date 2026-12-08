import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { contactConfig } from '../../config/contact';
import { siteConfig } from '../../config/site';

function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#101418] text-[#F7F6F2] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block">
              <span className="font-heading text-xl font-bold tracking-tight text-[#F7F6F2]">
                SACH <span className="text-[#E87832]">Construction</span>
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#858B91] mt-1">
                Mastery
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#858B91]">
              Residential, commercial, and civil construction contractor serving
              Nashik, Igatpuri, Dindori, and surrounding areas in Maharashtra.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={contactConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SACH Construction Mastery on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#F7F6F2] transition-colors hover:border-[#E87832] hover:text-[#E87832]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#F7F6F2]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#858B91]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#E87832]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#E87832]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#E87832]">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/projects" className="transition-colors hover:text-[#E87832]">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/process" className="transition-colors hover:text-[#E87832]">
                  Our Process
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#E87832]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services & Locations */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#F7F6F2]">
              Services &amp; Areas
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#858B91]">
              <li>
                <Link to="/services" className="transition-colors hover:text-[#E87832]">
                  Villa &amp; Bungalow Construction
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#E87832]">
                  Residential Construction
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#E87832]">
                  Commercial Construction
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#E87832]">
                  Civil Construction Works
                </Link>
              </li>
              <li className="pt-2">
                <Link
                  to="/service-areas"
                  className="font-medium text-[#F7F6F2] transition-colors hover:text-[#E87832]"
                >
                  Nashik · Igatpuri · Dindori
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#F7F6F2]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#858B91]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E87832]" />
                <span>{siteConfig.primaryLocation}</span>
              </li>
              {contactConfig.phoneDisplay && contactConfig.phoneHref ? (
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#E87832]" />
                  <a
                    href={contactConfig.phoneHref}
                    className="transition-colors hover:text-[#E87832]"
                  >
                    {contactConfig.phoneDisplay}
                  </a>
                </li>
              ) : null}
              {contactConfig.email ? (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#E87832]" />
                  <a
                    href={`mailto:${contactConfig.email}`}
                    className="transition-colors hover:text-[#E87832]"
                  >
                    {contactConfig.email}
                  </a>
                </li>
              ) : null}
              <li className="pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center text-sm font-medium text-[#E87832] hover:underline"
                >
                  Send Project Enquiry →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#858B91] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-[#F7F6F2]">
              Privacy Policy
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 text-[#F7F6F2] transition-colors hover:text-[#E87832]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
