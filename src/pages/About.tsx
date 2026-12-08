import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { Reveal } from '../components/common/Reveal';

export function About() {
  return (
    <>
      <SEO
        title="About Us | SACH Construction Mastery — Nashik"
        description="Learn about SACH Construction Mastery, our construction philosophy, residential and commercial capabilities, and service locations in Nashik, Igatpuri, and Dindori."
        canonicalPath="/about"
      />

      {/* Page Header */}
      <section className="bg-[#171B20] pt-32 pb-20 text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#858B91]">
            <Link to="/" className="hover:text-[#E87832]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#F7F6F2]">About Us</span>
          </nav>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
            Who We Are
          </span>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-bold leading-tight sm:text-5xl">
            About SACH Construction Mastery
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#858B91] sm:text-lg">
            A dedicated residential, commercial, and civil construction
            contractor serving Nashik, Igatpuri, Dindori, and nearby areas in
            Maharashtra.
          </p>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="bg-[#F7F6F2] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
                alt="Architectural planning and construction execution"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6">
              <h2 className="font-heading text-3xl font-bold text-[#171B20]">
                Focused on Practical, Quality-Driven Construction
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#30343A]">
                SACH Construction Mastery works with homeowners, landowners, and
                commercial property owners who value dependable execution,
                clear communication, and attention to construction quality.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#30343A]">
                From custom villas and independent bungalows to residential
                buildings, commercial floors, and civil works, we approach every
                site with disciplined planning and hands-on coordination.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Philosophy, Mission & Vision */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <Reveal className="border border-[#171B20]/10 bg-[#F7F6F2] p-8">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
                Philosophy
              </span>
              <h3 className="mt-3 font-heading text-xl font-bold text-[#171B20]">
                Construction Philosophy
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#30343A]">
                Strong structures come from getting the fundamentals right—from
                foundation and reinforcement to curing, waterproofing, and
                finishing.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="border border-[#171B20]/10 bg-[#F7F6F2] p-8">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
                Mission
              </span>
              <h3 className="mt-3 font-heading text-xl font-bold text-[#171B20]">
                Our Mission
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#30343A]">
                To deliver reliable residential and commercial construction
                through transparent scope discussions, practical site execution,
                and consistent workmanship.
              </p>
            </Reveal>

            <Reveal delay={0.16} className="border border-[#171B20]/10 bg-[#F7F6F2] p-8">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
                Vision
              </span>
              <h3 className="mt-3 font-heading text-xl font-bold text-[#171B20]">
                Our Vision
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#30343A]">
                To be a trusted local construction partner in Nashik and
                surrounding regions, known for honest communication and durable
                structures.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Capabilities & Service Locations */}
      <section className="bg-[#171B20] py-20 text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <Reveal>
              <h2 className="font-heading text-3xl font-bold">
                Construction Capabilities
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-[#F7F6F2]/90">
                {[
                  'Villa & Bungalow Construction',
                  'Independent Houses & Residential Buildings',
                  'Commercial Building Construction',
                  'Commercial Floors & Spaces',
                  'Civil Construction Works',
                ].map((cap) => (
                  <li key={cap} className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E87832]" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="font-heading text-3xl font-bold">
                Service Locations
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#858B91]">
                We serve clients across Nashik and nearby locations, subject to
                project scope and site feasibility:
              </p>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  'Nashik',
                  'Igatpuri',
                  'Dindori',
                  'Locations within ~30 km of Nashik',
                ].map((loc) => (
                  <div
                    key={loc}
                    className="flex items-center gap-2.5 border border-white/10 bg-[#101418] p-3.5 text-sm"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-[#E87832]" />
                    <span>{loc}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#E87832] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d46724]"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
