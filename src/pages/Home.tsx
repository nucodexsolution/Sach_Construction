import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { Reveal } from '../components/common/Reveal';
import { servicesData } from '../data/services';
import { projectsData } from '../data/projects';
import { homeProcessSteps } from '../data/process';
import { getWhatsAppUrl } from '../config/contact';
import { siteConfig } from '../config/site';

const projectFilters = [
  'All Projects',
  'Villas & Bungalows',
  'Residential',
  'Commercial',
] as const;

export function Home() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof projectFilters)[number]>('All Projects');

  const filteredProjects =
    activeFilter === 'All Projects'
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  const whatsappUrl = getWhatsAppUrl();

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    areaServed: ['Nashik', 'Igatpuri', 'Dindori'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Nashik',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    sameAs: [siteConfig.instagramUrl],
  };

  return (
    <>
      <SEO
        title="SACH Construction Mastery | Residential & Commercial Construction in Nashik"
        description="SACH Construction Mastery is a residential, commercial, and civil construction contractor serving Nashik, Igatpuri, Dindori, and nearby Maharashtra locations."
        canonicalPath="/"
        structuredData={localBusinessSchema}
      />

      {/* Section 2: Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#101418] pt-20 text-[#F7F6F2]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
            alt="Modern luxury villa architecture"
            className="h-full w-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#101418]/75 via-[#101418]/55 to-[#101418]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F7F6F2] backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-[#E87832]" />
              <span>Nashik, Maharashtra</span>
            </div>

            <h1 className="font-heading text-4xl font-bold leading-[1.1] tracking-tight text-[#F7F6F2] sm:text-5xl lg:text-6xl">
              Building Your Vision.
              <span className="mt-2 block text-[#E87832]">
                Creating Structures That Last.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F7F6F2]/85 sm:text-lg">
              From thoughtfully designed homes to modern commercial spaces, we
              bring construction expertise, quality craftsmanship and attention
              to detail to every project.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#E87832] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#d46724] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Start Your Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-[#F7F6F2] backdrop-blur-sm transition-colors hover:border-[#E87832] hover:bg-white/10"
              >
                <span>Explore Our Projects</span>
              </Link>
            </div>
          </motion.div>
        </div>

        <a
          href="#about-preview"
          aria-label="Scroll to introduction"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#F7F6F2]/70 transition-colors hover:text-[#E87832]"
        >
          <ChevronDown className="h-6 w-6 animate-bounce" />
        </a>
      </section>

      {/* Section 3: Introduction / About Preview */}
      <section id="about-preview" className="bg-[#F7F6F2] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <div className="relative overflow-hidden bg-[#171B20]">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
                  alt="Civil and structural construction work"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
                About SACH Construction Mastery
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-[#171B20] sm:text-4xl">
                Building with Purpose. Constructing with Confidence.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#30343A]">
                Every successful construction project starts with a clear vision
                and the right execution. SACH Construction Mastery focuses on
                delivering quality-driven construction solutions for residential
                and commercial requirements across Nashik and surrounding areas.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#171B20]/10 pt-8 sm:grid-cols-3">
                {[
                  {
                    title: 'Quality',
                    desc: 'Disciplined material & workmanship standards.',
                  },
                  {
                    title: 'Execution',
                    desc: 'Structured site coordination & supervision.',
                  },
                  {
                    title: 'Commitment',
                    desc: 'Clear communication from start to handover.',
                  },
                ].map((item) => (
                  <div key={item.title}>
                    <div className="flex items-center gap-2 font-heading text-base font-bold text-[#171B20]">
                      <CheckCircle2 className="h-4 w-4 text-[#E87832]" />
                      <span>{item.title}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#858B91]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-[#171B20] transition-colors hover:text-[#E87832]"
                >
                  <span>Read More About Us</span>
                  <ArrowRight className="h-4 w-4 text-[#E87832]" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 4: Services */}
      <section className="bg-[#171B20] py-20 text-[#F7F6F2] lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
                Our Capabilities
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold leading-tight sm:text-4xl">
                Construction Solutions for Every Vision
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E87832] hover:underline"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service, index) => (
              <Reveal
                key={service.id}
                delay={index * 0.06}
                className={`group flex flex-col border border-white/10 bg-[#101418] ${
                  index === 0 ? 'lg:col-span-2 lg:flex-row' : ''
                }`}
              >
                <div
                  className={`overflow-hidden ${
                    index === 0 ? 'lg:w-1/2' : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                    index === 0 ? 'lg:w-1/2' : ''
                  }`}
                >
                  <div>
                    <h3 className="font-heading text-xl font-bold text-[#F7F6F2]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#858B91]">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link
                      to={`/services#${service.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#E87832] transition-colors hover:text-white"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Featured Projects */}
      <section className="bg-[#F7F6F2] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
                Portfolio Showcase
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold text-[#171B20] sm:text-4xl">
                Work That Speaks for Itself.
              </h2>
              <p className="mt-2 text-base text-[#858B91]">
                Explore our residential and commercial construction work.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#171B20] hover:text-[#E87832]"
            >
              <span>View Full Portfolio</span>
              <ArrowRight className="h-4 w-4 text-[#E87832]" />
            </Link>
          </Reveal>

          {/* Filter Tabs */}
          <div className="mt-10 flex flex-wrap gap-2">
            {projectFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  activeFilter === filter
                    ? 'bg-[#171B20] text-[#F7F6F2]'
                    : 'border border-[#171B20]/15 bg-white text-[#30343A] hover:border-[#E87832]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <Reveal
                key={project.id}
                delay={index * 0.05}
                className="group overflow-hidden border border-[#171B20]/10 bg-white"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#171B20]">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-[#171B20]/90 px-3 py-1 text-xs font-medium text-[#F7F6F2]">
                      {project.category}
                    </span>
                    <span className="bg-[#E87832] px-3 py-1 text-xs font-semibold text-white">
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#858B91]">
                    <MapPin className="h-3.5 w-3.5 text-[#E87832]" />
                    <span>{project.location}</span>
                  </div>
                  <h3 className="mt-2 font-heading text-xl font-bold text-[#171B20]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#30343A]">
                    {project.shortDescription}
                  </p>
                  <div className="mt-5">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#171B20] transition-colors group-hover:text-[#E87832]"
                    >
                      <span>View Project</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Why Choose Us */}
      <section className="border-t border-[#171B20]/10 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
              Our Commitment
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-[#171B20] sm:text-4xl">
              Why Choose SACH Construction Mastery?
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Quality-Focused Execution',
                desc: 'Attention to construction quality and project requirements at every stage.',
              },
              {
                title: 'Practical Construction Approach',
                desc: 'Solutions guided by the actual needs of each project and site.',
              },
              {
                title: 'Transparent Communication',
                desc: 'Clear discussions about project scope, expectations, and progress.',
              },
              {
                title: 'Local Project Understanding',
                desc: 'Serving Nashik and nearby locations with an understanding of local construction requirements.',
              },
            ].map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 0.06}
                className="border-t-2 border-[#171B20] pt-6"
              >
                <ShieldCheck className="h-6 w-6 text-[#E87832]" />
                <h3 className="mt-4 font-heading text-lg font-bold text-[#171B20]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#858B91]">
                  {item.desc}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Our Construction Process */}
      <section className="bg-[#171B20] py-20 text-[#F7F6F2] lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
                How We Work
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
                From First Discussion to Final Structure.
              </h2>
            </div>
            <Link
              to="/process"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E87832] hover:underline"
            >
              <span>Explore Detailed Process</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-5">
            {homeProcessSteps.map((step, index) => (
              <Reveal
                key={step.number}
                delay={index * 0.06}
                className="border border-white/10 bg-[#101418] p-6"
              >
                <span className="font-heading text-3xl font-bold text-[#E87832]">
                  {step.number}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#F7F6F2]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#858B91]">
                  {step.shortDescription}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Service Areas */}
      <section className="bg-[#F7F6F2] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
                Service Coverage
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold text-[#171B20] sm:text-4xl">
                Serving Nashik and Surrounding Areas
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#30343A]">
                Providing construction services across Nashik and nearby
                locations, depending on project scope and feasibility.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  'Nashik',
                  'Igatpuri',
                  'Dindori',
                  'Nearby areas within approx. 30 km of Nashik',
                ].map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-3 border border-[#171B20]/10 bg-white p-4"
                  >
                    <MapPin className="h-5 w-5 shrink-0 text-[#E87832]" />
                    <span className="font-heading text-sm font-semibold text-[#171B20]">
                      {area}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#171B20] px-6 py-3 text-sm font-semibold text-[#F7F6F2] transition-colors hover:bg-[#E87832]"
                >
                  <span>Discuss Your Location</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/service-areas"
                  className="inline-flex items-center gap-2 border border-[#171B20]/20 px-6 py-3 text-sm font-semibold text-[#171B20] transition-colors hover:border-[#E87832]"
                >
                  <span>View Area Details</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="border border-[#171B20]/10 bg-[#171B20] p-8 text-[#F7F6F2] sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
                  Regional Coverage
                </p>
                <h3 className="mt-3 font-heading text-2xl font-bold">
                  Nashik District &amp; Surroundings
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#858B91]">
                  Whether your plot is within Nashik city limits, in the
                  scenic Igatpuri belt, in Dindori, or within roughly 30 km of
                  Nashik, we assess site feasibility and project requirements
                  before committing.
                </p>
                <div className="mt-8 border-t border-white/10 pt-6 text-xs text-[#858B91]">
                  Primary Base: Nashik, Maharashtra, India
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 9: Testimonials (Honest Placeholder) */}
      <section className="border-t border-[#171B20]/10 bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
              Client Feedback
            </span>
            <h2 className="mt-3 font-heading text-2xl font-bold text-[#171B20] sm:text-3xl">
              What Our Clients Say
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#858B91]">
              Verified client testimonials and project reviews will be published
              here as they are shared by our clients.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Section 10: Strong CTA */}
      <section className="relative overflow-hidden bg-[#101418] py-24 text-[#F7F6F2]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=80"
            alt="Architectural concrete and residential exterior"
            loading="lazy"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-[#101418]/75" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl lg:text-5xl">
              Planning Your Next Construction Project?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#F7F6F2]/80">
              Let&apos;s discuss your ideas and explore how we can bring your
              construction vision to life.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#E87832] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#d46724]"
              >
                <span>Get a Project Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-[#F7F6F2] transition-colors hover:border-[#E87832]"
                >
                  <MessageCircle className="h-4 w-4 text-[#E87832]" />
                  <span>WhatsApp Us</span>
                </a>
              ) : null}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
