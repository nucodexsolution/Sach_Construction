import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Info, MapPin, X } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { projectsData } from '../data/projects';

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((p) => p.slug === slug);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  if (!project) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F7F6F2] px-4 pt-24 text-center">
        <h1 className="font-heading text-3xl font-bold text-[#171B20]">
          Project Not Found
        </h1>
        <p className="mt-3 text-sm text-[#858B91]">
          The requested project entry could not be found.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 bg-[#171B20] px-6 py-3 text-sm font-semibold text-[#F7F6F2] hover:bg-[#E87832]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>
      </section>
    );
  }

  const related = projectsData.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <>
      <SEO
        title={`${project.title} | SACH Construction Mastery`}
        description={project.shortDescription}
        canonicalPath={`/projects/${project.slug}`}
      />

      {/* Cover */}
      <section className="relative bg-[#171B20] pt-28 pb-16 text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#858B91]">
            <Link to="/" className="hover:text-[#E87832]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link to="/projects" className="hover:text-[#E87832]">
              Projects
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#F7F6F2]">{project.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-white/10 px-3 py-1 text-xs font-medium text-[#F7F6F2]">
              {project.category}
            </span>
            <span className="bg-[#E87832] px-3 py-1 text-xs font-semibold text-white">
              {project.status}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#858B91]">
              <MapPin className="h-3.5 w-3.5 text-[#E87832]" />
              {project.location}
            </span>
          </div>

          <h1 className="mt-4 font-heading text-3xl font-bold sm:text-5xl">
            {project.title}
          </h1>
        </div>
      </section>

      <section className="bg-[#F7F6F2] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {project.isDemo && (
            <div className="mb-8 flex items-start gap-3 border border-[#E87832]/30 bg-[#E87832]/10 p-4 text-sm text-[#171B20]">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#E87832]" />
              <p>
                <strong>Demo Project Entry:</strong> This is a sample
                portfolio template. Replace with actual project photographs and
                specifications in <code>src/data/projects.ts</code>.
              </p>
            </div>
          )}

          <div className="overflow-hidden bg-[#171B20]">
            <img
              src={project.coverImage}
              alt={project.title}
              className="aspect-[16/9] max-h-[560px] w-full object-cover"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="font-heading text-2xl font-bold text-[#171B20]">
                Project Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#30343A]">
                {project.overview}
              </p>

              <h3 className="mt-10 font-heading text-xl font-bold text-[#171B20]">
                Scope of Work
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#30343A]">
                {project.scopeOfWork.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E87832]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Gallery */}
              <h3 className="mt-12 font-heading text-xl font-bold text-[#171B20]">
                Project Gallery
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.gallery.map((img) => (
                  <button
                    key={img.url}
                    type="button"
                    onClick={() => setLightboxImage(img.url)}
                    className="group overflow-hidden border border-[#171B20]/10 bg-white text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87832]"
                  >
                    <img
                      src={img.url}
                      alt={img.alt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {img.caption && (
                      <p className="px-3 py-2 text-xs text-[#858B91]">
                        {img.caption}
                      </p>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="border border-[#171B20]/10 bg-white p-6 sm:p-8">
                <h3 className="font-heading text-lg font-bold text-[#171B20]">
                  Project Summary
                </h3>
                {project.specifications && (
                  <dl className="mt-4 divide-y divide-[#171B20]/10 text-sm">
                    {project.specifications.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex justify-between py-3"
                      >
                        <dt className="text-[#858B91]">{spec.label}</dt>
                        <dd className="font-medium text-[#171B20]">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                <div className="mt-6">
                  <Link
                    to="/contact"
                    className="flex w-full items-center justify-center gap-2 bg-[#E87832] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d46724]"
                  >
                    <span>Discuss a Similar Project</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Projects */}
          {related.length > 0 && (
            <div className="mt-20 border-t border-[#171B20]/10 pt-12">
              <h3 className="font-heading text-2xl font-bold text-[#171B20]">
                More Portfolio Entries
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    to={`/projects/${item.slug}`}
                    className="group flex items-center gap-5 border border-[#171B20]/10 bg-white p-4 transition-colors hover:border-[#E87832]"
                  >
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      loading="lazy"
                      className="h-24 w-32 shrink-0 object-cover"
                    />
                    <div>
                      <span className="text-xs font-medium text-[#E87832]">
                        {item.category}
                      </span>
                      <h4 className="mt-1 font-heading text-lg font-bold text-[#171B20] group-hover:text-[#E87832]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs text-[#858B91]">
                        {item.location}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Project image preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close image preview"
            className="absolute top-6 right-6 p-2 text-white hover:text-[#E87832]"
          >
            <X className="h-7 w-7" />
          </button>
          <img
            src={lightboxImage}
            alt="Enlarged project view"
            className="max-h-[90vh] max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
