import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { Reveal } from '../components/common/Reveal';
import { servicesData } from '../data/services';

export function Services() {
  return (
    <>
      <SEO
        title="Construction Services in Nashik | SACH Construction Mastery"
        description="Explore residential, villa, bungalow, commercial building, commercial floor, and civil construction services in Nashik, Igatpuri, and Dindori."
        canonicalPath="/services"
      />

      <section className="bg-[#171B20] pt-32 pb-20 text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#858B91]">
            <Link to="/" className="hover:text-[#E87832]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#F7F6F2]">Services</span>
          </nav>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
            Our Services
          </span>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-bold leading-tight sm:text-5xl">
            Residential, Commercial &amp; Civil Construction Services
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#858B91] sm:text-lg">
            Structured civil execution for villas, bungalows, residential
            buildings, commercial spaces, and site development works across Nashik
            and nearby areas.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F6F2] py-20">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {servicesData.map((service, index) => (
            <Reveal
              key={service.id}
              className="scroll-mt-28 border border-[#171B20]/10 bg-white"
            >
              <div id={service.slug} className="grid grid-cols-1 lg:grid-cols-12">
                <div
                  className={`lg:col-span-5 ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="h-full min-h-[280px] w-full object-cover"
                  />
                </div>

                <div
                  className={`p-8 sm:p-10 lg:col-span-7 ${
                    index % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
                    Service 0{index + 1}
                  </span>
                  <h2 className="mt-2 font-heading text-2xl font-bold text-[#171B20] sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#30343A]">
                    {service.overview}
                  </p>

                  <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#171B20]">
                        What It Includes
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm text-[#30343A]">
                        {service.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E87832]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#171B20]">
                        Typical Requirements
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm text-[#858B91]">
                        {service.typicalRequirements.map((req) => (
                          <li key={req}>• {req}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 border-t border-[#171B20]/10 pt-6 flex flex-wrap items-center justify-between gap-4">
                    <Link
                      to="/projects"
                      className="text-sm font-semibold text-[#171B20] hover:text-[#E87832]"
                    >
                      View Related Projects →
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 bg-[#171B20] px-5 py-2.5 text-sm font-semibold text-[#F7F6F2] transition-colors hover:bg-[#E87832]"
                    >
                      <span>Enquire About This Service</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
