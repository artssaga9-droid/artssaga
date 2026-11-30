import { BUSINESS_INFO } from '../data/workshopData';
import { ResilientImage } from './ResilientImage';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Measurement & Brief',
    description:
      'Share your vehicle model, shopfront dimensions, or sticker quantity by visiting our Pesalai workshop or messaging 0779706616.',
  },
  {
    step: '02',
    title: 'Artwork & WhatsApp Proof',
    description:
      'We prepare clean layout artwork in Tamil, English, or Sinhala and send you a visual proof to confirm colors and spelling.',
  },
  {
    step: '03',
    title: 'Cut, Print & Finish',
    description:
      'Once approved, your vinyl decals, banners, or signage boards are precision-cut, laminated, and prepared for pickup or installation.',
  },
] as const;

export function AboutSection() {
  return (
    <section id="about" className="bg-[#0B0B0C] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="h-full min-h-[300px] overflow-hidden rounded-xl border border-white/10 bg-[#141416]">
              <ResilientImage
                src="/src/assets/images/about_workshop_craft_1796059489195.jpg"
                alt="Craftsman weeding precision orange vinyl lettering alongside design proofs at Kerson Art"
                fallbackTitle="Kerson Art Workshop Craftsmanship"
                darkSurface
                className="h-full w-full object-cover lg:h-full"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#FF5500]">
                About Kerson Art · {BUSINESS_INFO.locationShort}
              </p>
              <h2 className="mt-2 max-w-xl font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-tight tracking-tight text-white [text-wrap:balance]">
                A Dedicated Local Sticker &amp; Print Studio Built for Mannar.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-zinc-300">
                Located in Pesalai, Mannar District, Kerson Art combines practical sign-making
                craftsmanship with modern graphic design. Whether a local shopkeeper needs a crisp
                storefront board, a rider wants custom bike graphics, or a community organizer
                needs event banners at short notice, every job is handled directly inside our
                workshop.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                We focus on clean lettering, weather-resistant adhesive vinyls suited to Sri
                Lanka&apos;s coastal climate, and honest, transparent proofing before production
                begins.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
              {WORKFLOW_STEPS.map((item) => (
                <div key={item.step} className="rounded-lg border border-white/10 bg-[#141416] p-4">
                  <span className="font-mono text-xs font-medium text-[#FF5500] tabular-nums">
                    {item.step}.
                  </span>
                  <h3 className="mt-2 font-display text-sm font-bold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
