import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { Reveal } from '../components/common/Reveal';
import { locationsData } from '../data/locations';

export function ServiceAreas() {
  return (
    <>
      <SEO
        title="Construction Services in Nashik, Igatpuri & Dindori | SACH Construction Mastery"
        description="Residential and commercial construction contractor serving Nashik, Igatpuri, Dindori, and nearby locations within 30 km of Nashik."
        canonicalPath="/service-areas"
      />

      <section className="bg-[#171B20] pt-32 pb-20 text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#858B91]">
            <Link to="/" className="hover:text-[#E87832]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#F7F6F2]">Service Areas</span>
          </nav>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
            Where We Build
          </span>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-bold leading-tight sm:text-5xl">
            Construction Services in Nashik and Nearby Areas
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#858B91] sm:text-lg">
            We undertake residential, villa, bungalow, commercial, and civil
            construction projects across Nashik, Igatpuri, Dindori, and nearby
            towns, subject to site feasibility and project scope.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F6F2] py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {locationsData.map((loc, index) => (
            <Reveal
              key={loc.id}
              delay={index * 0.05}
              className="border border-[#171B20]/10 bg-white p-8 sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171B20]/10 pb-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
                    {loc.subtitle}
                  </span>
                  <h2 className="mt-1 flex items-center gap-2.5 font-heading text-2xl font-bold text-[#171B20] sm:text-3xl">
                    <MapPin className="h-6 w-6 text-[#E87832]" />
                    <span>Construction in {loc.name}</span>
                  </h2>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#171B20] px-5 py-2.5 text-sm font-semibold text-[#F7F6F2] transition-colors hover:bg-[#E87832]"
                >
                  <span>Enquire for {loc.name.split(' ')[0]}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <p className="mt-6 text-base leading-relaxed text-[#30343A]">
                {loc.description}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="bg-[#F7F6F2] p-5">
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#171B20]">
                    Residential Availability
                  </h3>
                  <p className="mt-2 text-sm text-[#30343A]">
                    {loc.residentialAvailability}
                  </p>
                </div>
                <div className="bg-[#F7F6F2] p-5">
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#171B20]">
                    Commercial Availability
                  </h3>
                  <p className="mt-2 text-sm text-[#30343A]">
                    {loc.commercialAvailability}
                  </p>
                </div>
                <div className="bg-[#F7F6F2] p-5">
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#171B20]">
                    Key Focus
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#30343A]">
                    {loc.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E87832]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
