import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/workshopData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

const CAPABILITY_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Plotter-Cut Vinyl Precision',
    detail: 'Clean decals for bikes, vans & three-wheelers',
  },
  {
    index: '02',
    title: 'Weatherproof Outdoor Grade',
    detail: 'UV-stable media built for coastal Mannar sun',
  },
  {
    index: '03',
    title: 'Shopfront & Event Branding',
    detail: 'Custom fascia signs, flex banners & labels',
  },
  {
    index: '04',
    title: 'Direct Workshop Support',
    detail: `WhatsApp & call ${BUSINESS_INFO.phoneDisplay}`,
  },
] as const;

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  return (
    <section id="home" className="bg-[#0B0B0C] text-white">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-400">
                {BUSINESS_INFO.locationShort}
                <span aria-hidden="true" className="mx-2 text-[#FF5500]">
                  ·
                </span>
                Sticker &amp; Printing Workshop
              </p>

              <h1 className="mt-4 max-w-xl font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-extrabold leading-[1.06] tracking-tight text-white [text-wrap:balance]">
                Precision Stickers, Signage &amp; Print Craft.
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-300 sm:text-[17px]">
                Kerson Art designs, cuts, and prints custom vehicle graphics, storefront signage,
                waterproof vinyl stickers, and commercial print work for businesses, vehicle
                owners, and event organizers across Pesalai and the Mannar District.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#FF5500] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#E04B00] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
              >
                <span>Request Workshop Quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-white/40 hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
              >
                <MessageCircle className="h-4 w-4 text-[#FF5500]" aria-hidden="true" />
                <span>WhatsApp {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-sm text-zinc-400">
              <a
                href={`tel:${BUSINESS_INFO.phoneInternational}`}
                className="inline-flex items-center gap-2 font-mono text-zinc-200 tabular-nums transition-colors hover:text-[#FF5500]"
              >
                <Phone className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <span aria-hidden="true" className="hidden text-zinc-700 sm:inline">
                /
              </span>
              <span>{BUSINESS_INFO.hours}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-white/10 bg-[#141416] sm:min-h-[360px]">
              <ResilientImage
                src="/src/assets/images/hero_sticker_workshop_1796059486804.jpg"
                alt="Precision vinyl cutter plotter producing vibrant orange and matte black custom decals inside the Kerson Art workshop"
                fallbackTitle="Kerson Art Vinyl Cutting & Print Studio"
                darkSurface
                className="h-full w-full object-cover lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/85 via-[#0B0B0C]/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs font-medium text-zinc-300">
                  In-House Production · Pesalai Studio
                </p>
                <p className="mt-1 font-display text-lg font-bold tracking-tight text-white">
                  Plotter Vinyl Cutting, Signage &amp; Digital Print Proofs
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITY_HIGHLIGHTS.map((item) => (
            <div
              key={item.index}
              className="rounded-lg border border-white/10 bg-[#141416] p-5 transition-colors hover:border-white/20"
            >
              <span className="font-mono text-xs font-medium text-[#FF5500] tabular-nums">
                {item.index}.
              </span>
              <h2 className="mt-2 font-display text-base font-bold tracking-tight text-white">
                {item.title}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-zinc-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
