import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import {
  BUSINESS_INFO,
  INITIAL_SERVICE_OFFERINGS,
  buildWhatsAppUrl,
  type ServiceCategoryId,
} from '../data/workshopData';

interface ContactSectionProps {
  preselectedService: ServiceCategoryId;
  preselectedSpecNote: string;
}

interface FormState {
  fullName: string;
  phone: string;
  serviceId: ServiceCategoryId;
  artworkStatus: 'need-design' | 'have-file' | 'need-measurement';
  details: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  details?: string;
}

export function ContactSection({
  preselectedService,
  preselectedSpecNote,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    serviceId: preselectedService,
    artworkStatus: 'need-design',
    details: preselectedSpecNote,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedBrief, setSubmittedBrief] = useState<FormState | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      serviceId: preselectedService,
      details: preselectedSpecNote || prev.details,
    }));
    setSubmittedBrief(null);
  }, [preselectedService, preselectedSpecNote]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your name or shop name.';
    }
    const cleanDigits = form.phone.replace(/[\s\-()]/g, '');
    if (!/^(\+?\d{9,15})$/.test(cleanDigits)) {
      nextErrors.phone = 'Enter a valid phone or WhatsApp number (e.g. 0779706616).';
    }
    if (form.details.trim().length < 10) {
      nextErrors.details = 'Please describe the sticker size, quantity, or printing requirement.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedBrief({ ...form });
  };

  const selectedServiceTitle =
    INITIAL_SERVICE_OFFERINGS.find((s) => s.id === (submittedBrief ?? form).serviceId)?.title ??
    'Custom Print / Sticker Work';

  const whatsappSummaryMessage = submittedBrief
    ? `Hello Kerson Art, my name is ${submittedBrief.fullName.trim()} (${submittedBrief.phone.trim()}). I would like a quote for: ${selectedServiceTitle}. Artwork status: ${submittedBrief.artworkStatus.replace('-', ' ')}. Details: ${submittedBrief.details.trim()}`
    : undefined;

  return (
    <section id="contact" className="bg-[#FAFAFA] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#FF5500]">
                Contact &amp; Quote Requests
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-tight tracking-tight text-[#0B0B0C] [text-wrap:balance]">
                Start Your Sticker or Print Order
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
                Call directly, send artwork photos via WhatsApp, or submit your project brief here
                for fast workshop pricing from Kerson Art in Pesalai.
              </p>

              <div className="mt-8 space-y-4">
                <div className="rounded-xl border border-zinc-200 bg-white p-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#FF5500]/10 text-[#FF5500]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-zinc-500">Phone &amp; WhatsApp</p>
                      <a
                        href={`tel:${BUSINESS_INFO.phoneInternational}`}
                        className="mt-0.5 block font-mono text-lg font-bold text-[#0B0B0C] tabular-nums transition-colors hover:text-[#FF5500]"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      <p className="mt-1 text-xs text-zinc-500">
                        International format: {BUSINESS_INFO.phoneInternational}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-3 border-t border-zinc-100 pt-4">
                    <a
                      href={`tel:${BUSINESS_INFO.phoneInternational}`}
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-md border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B0B0C] transition-colors hover:bg-zinc-100 whitespace-nowrap"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-md bg-[#0B0B0C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#FF5500] whitespace-nowrap"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>

                <div className="rounded-xl border border-zinc-200 bg-white p-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-zinc-100 text-[#0B0B0C]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-zinc-500">Workshop Location</p>
                      <p className="mt-0.5 text-sm font-bold text-[#0B0B0C]">
                        {BUSINESS_INFO.locationFull}
                      </p>
                      <p className="mt-1 text-xs text-zinc-600">{BUSINESS_INFO.serviceArea}</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-zinc-200 bg-white p-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-zinc-100 text-[#0B0B0C]">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-zinc-500">Workshop Hours</p>
                      <p className="mt-0.5 text-sm font-bold text-[#0B0B0C]">{BUSINESS_INFO.hours}</p>
                      <p className="mt-1 text-xs text-zinc-600">
                        Urgent event &amp; shop opening orders accommodated on request
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8">
              {submittedBrief ? (
                <div role="status" aria-live="polite" className="py-4">
                  <div className="flex items-center gap-3 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      Inquiry Prepared · Ready to Send
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#0B0B0C]">
                    Thank you, {submittedBrief.fullName}.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    Your quote brief for <strong className="text-[#0B0B0C]">{selectedServiceTitle}</strong> has
                    been validated. Send it straight to our Pesalai workshop on WhatsApp for the
                    fastest reply, or call us at{' '}
                    <a
                      href={`tel:${BUSINESS_INFO.phoneInternational}`}
                      className="font-mono font-semibold text-[#FF5500] underline"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    .
                  </p>

                  <dl className="mt-6 space-y-2.5 rounded-lg border border-zinc-200 bg-[#FAFAFA] p-4 text-xs">
                    <div className="flex justify-between gap-4">
                      <dt className="font-semibold text-zinc-500">Contact Number</dt>
                      <dd className="font-mono font-medium text-[#0B0B0C] tabular-nums">
                        {submittedBrief.phone}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="font-semibold text-zinc-500">Service Offering</dt>
                      <dd className="font-medium text-[#0B0B0C]">{selectedServiceTitle}</dd>
                    </div>
                    <div className="border-t border-zinc-200 pt-2.5">
                      <dt className="font-semibold text-zinc-500">Project Brief</dt>
                      <dd className="mt-1 leading-relaxed text-zinc-700">
                        {submittedBrief.details}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(whatsappSummaryMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#FF5500] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E04B00] whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send This Brief on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedBrief(null);
                        setForm({
                          fullName: '',
                          phone: '',
                          serviceId: preselectedService,
                          artworkStatus: 'need-design',
                          details: '',
                        });
                      }}
                      className="min-h-[44px] cursor-pointer rounded-md border border-zinc-300 px-4 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 whitespace-nowrap"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="border-b border-zinc-100 pb-5">
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#0B0B0C]">
                      Request a Custom Quote
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500">
                      Share what you need printed or cut — we reply quickly with pricing and proof
                      options.
                    </p>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quote-name"
                        className="block text-xs font-semibold text-[#0B0B0C]"
                      >
                        Your Name or Business Name
                      </label>
                      <input
                        id="quote-name"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, fullName: e.target.value }));
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="e.g. Anton / Pesalai Sea Foods"
                        aria-invalid={Boolean(errors.fullName)}
                        className={`mt-1.5 w-full rounded-md border bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0B0B0C] placeholder:text-zinc-400 focus:bg-white focus:outline-none ${
                          errors.fullName
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-zinc-300 focus:border-[#FF5500]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="block text-xs font-semibold text-[#0B0B0C]"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="quote-phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="e.g. 077 123 4567"
                        aria-invalid={Boolean(errors.phone)}
                        className={`mt-1.5 w-full rounded-md border bg-[#FAFAFA] px-3.5 py-2.5 font-mono text-sm text-[#0B0B0C] placeholder:font-sans placeholder:text-zinc-400 focus:bg-white focus:outline-none ${
                          errors.phone
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-zinc-300 focus:border-[#FF5500]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quote-service"
                        className="block text-xs font-semibold text-[#0B0B0C]"
                      >
                        Service Offering
                      </label>
                      <select
                        id="quote-service"
                        name="serviceId"
                        value={form.serviceId}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            serviceId: e.target.value as ServiceCategoryId,
                          }))
                        }
                        className="mt-1.5 w-full rounded-md border border-zinc-300 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0B0B0C] focus:border-[#FF5500] focus:bg-white focus:outline-none"
                      >
                        {INITIAL_SERVICE_OFFERINGS.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.index}. {service.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-artwork"
                        className="block text-xs font-semibold text-[#0B0B0C]"
                      >
                        Design &amp; Sizing Status
                      </label>
                      <select
                        id="quote-artwork"
                        name="artworkStatus"
                        value={form.artworkStatus}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            artworkStatus: e.target.value as FormState['artworkStatus'],
                          }))
                        }
                        className="mt-1.5 w-full rounded-md border border-zinc-300 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0B0B0C] focus:border-[#FF5500] focus:bg-white focus:outline-none"
                      >
                        <option value="need-design">Need Kerson Art to design artwork</option>
                        <option value="have-file">I already have a logo / print file</option>
                        <option value="need-measurement">Need shop / vehicle measurement</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="quote-details"
                      className="block text-xs font-semibold text-[#0B0B0C]"
                    >
                      Dimensions, Quantity &amp; Custom Details
                    </label>
                    <textarea
                      id="quote-details"
                      name="details"
                      rows={4}
                      required
                      value={form.details}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, details: e.target.value }));
                        if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }));
                      }}
                      placeholder="Describe vehicle type, sticker size, banner width/height, label quantity, or preferred colors..."
                      aria-invalid={Boolean(errors.details)}
                      className={`mt-1.5 w-full rounded-md border bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0B0B0C] placeholder:text-zinc-400 focus:bg-white focus:outline-none ${
                        errors.details
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-zinc-300 focus:border-[#FF5500]'
                      }`}
                    />
                    {errors.details && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.details}</p>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-5">
                    <p className="text-xs text-zinc-500">
                      Or send photos directly to{' '}
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#0B0B0C] underline hover:text-[#FF5500]"
                      >
                        WhatsApp {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </p>

                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#FF5500] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#E04B00] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Quote Inquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
