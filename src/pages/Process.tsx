import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { Reveal } from '../components/common/Reveal';
import { detailedProcessSteps } from '../data/process';

export function Process() {
  return (
    <>
      <SEO
        title="Our Construction Process | SACH Construction Mastery"
        description="Understand how SACH Construction Mastery approaches residential and commercial construction—from initial consultation and site visit to execution and handover."
        canonicalPath="/process"
      />

      <section className="bg-[#171B20] pt-32 pb-20 text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#858B91]">
            <Link to="/" className="hover:text-[#E87832]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#F7F6F2]">Our Process</span>
          </nav>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
            How We Execute
          </span>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-bold leading-tight sm:text-5xl">
            From First Discussion to Final Structure
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#858B91] sm:text-lg">
            A clear, structured construction workflow designed to keep scope,
            site execution, and communication transparent. Actual stages and
            responsibilities depend on the agreed project scope.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F6F2] py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative space-y-8 border-l-2 border-[#171B20]/15 pl-8 sm:pl-10">
            {detailedProcessSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.05} className="relative">
                <span className="absolute -left-[41px] top-0 flex h-8 w-8 items-center justify-center bg-[#E87832] font-heading text-xs font-bold text-white sm:-left-[49px]">
                  {step.number}
                </span>
                <div className="border border-[#171B20]/10 bg-white p-6 sm:p-8">
                  <h2 className="font-heading text-xl font-bold text-[#171B20] sm:text-2xl">
                    {step.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#E87832]">
                    {step.shortDescription}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#30343A] sm:text-base">
                    {step.details}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 border border-[#171B20]/10 bg-[#171B20] p-8 text-[#F7F6F2] sm:flex sm:items-center sm:justify-between sm:p-10">
            <div>
              <h3 className="font-heading text-2xl font-bold">
                Ready to discuss your project?
              </h3>
              <p className="mt-2 text-sm text-[#858B91]">
                Share your plot location and requirements to schedule an initial
                discussion.
              </p>
            </div>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 bg-[#E87832] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d46724] sm:mt-0"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
