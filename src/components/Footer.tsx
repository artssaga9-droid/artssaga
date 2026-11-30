import { Facebook, Instagram, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/workshopData';

const FOOTER_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B0B0C] text-zinc-400">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-display text-xl font-extrabold tracking-tight text-white"
            >
              Kerson Art
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              Sticker workshop, vehicle graphics, shop signage, graphic design, and custom printing
              in {BUSINESS_INFO.locationFull}.
            </p>
            <div className="mt-4 flex items-center gap-4 text-sm">
              <a
                href={`tel:${BUSINESS_INFO.phoneInternational}`}
                className="inline-flex items-center gap-1.5 font-mono text-zinc-200 tabular-nums transition-colors hover:text-[#FF5500]"
              >
                <Phone className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <span aria-hidden="true" className="text-zinc-700">
                ·
              </span>
              <span className="text-xs text-zinc-400">{BUSINESS_INFO.hours}</span>
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Navigation
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-y-2 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Connect
            </h3>
            <div className="mt-3 flex items-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Kerson Art on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:border-[#FF5500] hover:bg-[#FF5500] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Kerson Art Facebook page placeholder"
                title="Facebook (Connect via Contact)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Kerson Art Instagram page placeholder"
                title="Instagram (Connect via Contact)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-3 text-xs text-zinc-500">
              WhatsApp direct · Social profiles linked upon workshop update
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Kerson Art · Pesalai, Mannar District, Sri Lanka.
          </p>
          <p>{BUSINESS_INFO.serviceArea}</p>
        </div>
      </div>
    </footer>
  );
}
