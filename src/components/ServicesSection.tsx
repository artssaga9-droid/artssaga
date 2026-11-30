import { useState } from 'react';
import { ArrowRight, Check, SlidersHorizontal } from 'lucide-react';
import {
  INITIAL_SERVICE_OFFERINGS,
  type ServiceCategoryId,
  type ServiceOffering,
} from '../data/workshopData';

interface ServicesSectionProps {
  onSelectOfferingForQuote: (serviceId: ServiceCategoryId, option: string, customNote: string) => void;
}

export function ServicesSection({ onSelectOfferingForQuote }: ServicesSectionProps) {
  const [offerings, setOfferings] = useState<ServiceOffering[]>(INITIAL_SERVICE_OFFERINGS);
  const [selectedOptions, setSelectedOptions] = useState<Record<ServiceCategoryId, string>>({
    'vehicle-stickers': INITIAL_SERVICE_OFFERINGS[0].configurableOptions[0],
    'shop-branding': INITIAL_SERVICE_OFFERINGS[1].configurableOptions[0],
    'custom-vinyl': INITIAL_SERVICE_OFFERINGS[2].configurableOptions[0],
    'banners-labels': INITIAL_SERVICE_OFFERINGS[3].configurableOptions[0],
    'graphic-design': INITIAL_SERVICE_OFFERINGS[4].configurableOptions[0],
  });
  const [editingId, setEditingId] = useState<ServiceCategoryId | null>(null);
  const [draftNote, setDraftNote] = useState('');

  const handleOpenEditor = (service: ServiceOffering) => {
    setEditingId(service.id);
    setDraftNote(service.offeringNote);
  };

  const handleSaveNote = (id: ServiceCategoryId) => {
    const trimmed = draftNote.trim();
    if (trimmed) {
      setOfferings((prev) =>
        prev.map((item) => (item.id === id ? { ...item, offeringNote: trimmed } : item)),
      );
    }
    setEditingId(null);
  };

  return (
    <section id="services" className="border-b border-zinc-200 bg-[#FAFAFA] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#FF5500]">
              Workshop Capabilities · Customizable Offerings
            </p>
            <h2 className="mt-2 max-w-2xl font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-tight tracking-tight text-[#0B0B0C] [text-wrap:balance]">
              Tailored Sticker, Signage &amp; Print Services
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600">
            Every job is quoted and produced to your exact dimensions, material finish, and quantity.
            Select an option below or customize an offering note to pre-fill your workshop quote.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-6">
          {offerings.map((service, idx) => {
            const isFeatured = idx === 0 || idx === 1;
            const colSpanClass = isFeatured ? 'md:col-span-3' : 'md:col-span-2';
            const activeOption = selectedOptions[service.id];
            const isEditing = editingId === service.id;

            return (
              <article
                key={service.id}
                className={`${colSpanClass} flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 transition-colors duration-150 hover:border-zinc-300 sm:p-7`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-xs font-medium text-[#FF5500] tabular-nums">
                      {service.index}.
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        isEditing ? handleSaveNote(service.id) : handleOpenEditor(service)
                      }
                      className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 text-xs font-medium text-zinc-500 transition-colors hover:text-[#0B0B0C] whitespace-nowrap shrink-0"
                    >
                      {isEditing ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
                          <span>Save Note</span>
                        </>
                      ) : (
                        <>
                          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Customize Brief</span>
                        </>
                      )}
                    </button>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0B0B0C]">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-zinc-500">{service.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    {service.description}
                  </p>

                  {isEditing ? (
                    <div className="mt-4">
                      <label htmlFor={`note-${service.id}`} className="sr-only">
                        Custom offering note for {service.title}
                      </label>
                      <input
                        id={`note-${service.id}`}
                        type="text"
                        value={draftNote}
                        onChange={(e) => setDraftNote(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            handleSaveNote(service.id);
                          }
                        }}
                        className="w-full rounded-md border border-zinc-300 bg-[#FAFAFA] px-3 py-2 text-xs text-[#0B0B0C] focus:border-[#FF5500] focus:outline-none"
                      />
                    </div>
                  ) : (
                    <p className="mt-4 border-t border-zinc-100 pt-3 text-xs text-zinc-500">
                      {service.offeringNote}
                    </p>
                  )}

                  <div className="mt-5">
                    <p className="text-xs font-semibold text-zinc-700">{service.specsLabel}</p>
                    <div
                      role="group"
                      aria-label={`${service.title} material options`}
                      className="mt-2 flex flex-wrap gap-1.5 rounded-lg bg-zinc-100 p-1"
                    >
                      {service.configurableOptions.map((option) => {
                        const isSelected = activeOption === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() =>
                              setSelectedOptions((prev) => ({ ...prev, [service.id]: option }))
                            }
                            aria-pressed={isSelected}
                            className={`min-h-[34px] flex-1 cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                              isSelected
                                ? 'bg-white text-[#0B0B0C] shadow-xs'
                                : 'text-zinc-600 hover:text-[#0B0B0C]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-zinc-100 pt-4">
                  <span className="truncate text-xs text-zinc-500">
                    {service.applications.join(' · ')}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectOfferingForQuote(service.id, activeOption, service.offeringNote)
                    }
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-md bg-[#0B0B0C] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#FF5500] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
                  >
                    <span>Quote This</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
