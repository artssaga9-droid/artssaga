import { useEffect, useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import {
  GALLERY_PROJECTS,
  type GalleryCategory,
  type GalleryProject,
} from '../data/workshopData';
import { ResilientImage } from './ResilientImage';

const FILTER_TABS: GalleryCategory[] = [
  'All Work',
  'Vehicle Stickers',
  'Shop Signage',
  'Custom Stickers & Prints',
];

interface GallerySectionProps {
  onRequestSimilarProject: (project: GalleryProject) => void;
}

export function GallerySection({ onRequestSimilarProject }: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('All Work');
  const [selectedProject, setSelectedProject] = useState<GalleryProject | null>(null);

  const visibleProjects =
    activeFilter === 'All Work'
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((project) => project.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="gallery" className="border-b border-zinc-200 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#FF5500]">
              Workshop Showcase · Real Applications
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-tight tracking-tight text-[#0B0B0C] [text-wrap:balance]">
              Selected Stickers, Signage &amp; Print Work
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by work category"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-zinc-100 p-1"
          >
            {FILTER_TABS.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
                  className={`min-h-[38px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#0B0B0C] text-white'
                      : 'text-zinc-600 hover:text-[#0B0B0C]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-[#FAFAFA] transition-colors duration-150 hover:border-zinc-300"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-zinc-100 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF5500]"
                aria-label={`Inspect project: ${project.title}`}
              >
                <ResilientImage
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#0B0B0C]/80 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs font-medium text-zinc-500">
                    <span>{project.category}</span>
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    <span>{project.clientType}</span>
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight text-[#0B0B0C]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{project.summary}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-zinc-200 pt-3 text-xs">
                  <span className="truncate font-medium text-zinc-500">{project.finishSpec}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="ml-3 cursor-pointer font-semibold text-[#FF5500] transition-colors hover:text-[#0B0B0C] whitespace-nowrap shrink-0"
                  >
                    View Specs
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-zinc-100">
              <ResilientImage
                src={selectedProject.imageSrc}
                alt={selectedProject.imageAlt}
                fallbackTitle={selectedProject.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-3 top-3 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md bg-[#0B0B0C]/85 text-white transition-colors hover:bg-[#FF5500]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-xs font-medium text-zinc-500">
                <span>{selectedProject.category}</span>
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                <span>{selectedProject.clientType}</span>
              </p>
              <h3
                id="gallery-modal-title"
                className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B0B0C]"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">{selectedProject.summary}</p>

              <dl className="mt-5 grid grid-cols-1 gap-3 border-y border-zinc-200 py-4 text-xs sm:grid-cols-3">
                <div>
                  <dt className="font-semibold text-zinc-500">Material</dt>
                  <dd className="mt-1 font-medium text-[#0B0B0C]">{selectedProject.materialSpec}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-zinc-500">Finish</dt>
                  <dd className="mt-1 font-medium text-[#0B0B0C]">{selectedProject.finishSpec}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-zinc-500">Sizing</dt>
                  <dd className="mt-1 font-medium text-[#0B0B0C]">{selectedProject.dimensionsNote}</dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="min-h-[42px] cursor-pointer rounded-md border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 whitespace-nowrap"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const proj = selectedProject;
                    setSelectedProject(null);
                    onRequestSimilarProject(proj);
                  }}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-md bg-[#FF5500] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#E04B00] whitespace-nowrap"
                >
                  <span>Request Similar Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
