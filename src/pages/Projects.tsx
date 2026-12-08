import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, MapPin } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { Reveal } from '../components/common/Reveal';
import { projectsData } from '../data/projects';

const categories = [
  'All Projects',
  'Villas & Bungalows',
  'Residential',
  'Commercial',
] as const;

export function Projects() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof categories)[number]>('All Projects');

  const filtered =
    selectedCategory === 'All Projects'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <>
      <SEO
        title="Construction Projects Portfolio | SACH Construction Mastery"
        description="Explore residential, villa, bungalow, and commercial construction portfolio entries by SACH Construction Mastery in Nashik."
        canonicalPath="/projects"
      />

      <section className="bg-[#171B20] pt-32 pb-20 text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#858B91]">
            <Link to="/" className="hover:text-[#E87832]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#F7F6F2]">Projects</span>
          </nav>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
            Portfolio
          </span>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-bold leading-tight sm:text-5xl">
            Our Projects
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#858B91] sm:text-lg">
            Explore residential, villa, and commercial construction projects.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F6F2] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Demo Notice */}
          <div className="mb-10 flex items-start gap-3 border border-[#E87832]/30 bg-[#E87832]/10 p-4 text-sm text-[#171B20]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#E87832]" />
            <p>
              <strong>Sample Portfolio Entries:</strong> The projects below are
              demonstration entries with sample imagery. They are clearly marked
              as <em>Demo Project</em> and will be replaced with actual SACH
              Construction Mastery project photographs and details.
            </p>
          </div>

          {/* Filter */}
          <div className="mb-10 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#171B20] text-[#F7F6F2]'
                    : 'border border-[#171B20]/15 bg-white text-[#30343A] hover:border-[#E87832]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {filtered.map((project, index) => (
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
                  <h2 className="mt-2 font-heading text-2xl font-bold text-[#171B20]">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#30343A]">
                    {project.shortDescription}
                  </p>
                  <div className="mt-6">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#171B20] transition-colors group-hover:text-[#E87832]"
                    >
                      <span>View Project Details</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
