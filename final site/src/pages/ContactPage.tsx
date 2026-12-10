import { FormEvent, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import submarkBlue from '../assets/submark-blue.png';
import cufflinkBannerImg from '../assets/cufflink-banner.jpg';
import { FIRM_INFO, REGULATORY_FAQS } from '../data/siteData';
import { ArrowGlyph, SectionHeader } from '../components/UI';

gsap.registerPlugin(ScrollTrigger);

interface FormState {
  name: string;
  type: string;
  organisation: string;
  email: string;
  interest: string;
  telephone: string;
  notes: string;
  popia: boolean;
}

const INITIAL_FORM: FormState = {
  name: '',
  type: '',
  organisation: '',
  email: '',
  interest: '',
  telephone: '',
  notes: '',
  popia: false,
};

export function ContactPage() {
  const { hash } = useLocation();
  const pageRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedMessage, setSubmittedMessage] = useState<string>('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  useEffect(() => {
    document.title =
      'Euclidean Capital: institutional contact and disclosures in Sandton';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.cufflink-parallax', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.cufflink-banner',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!hash) return;
    const cleanId = hash.replace('#', '');
    const matching = REGULATORY_FAQS.find((q) => q.id === cleanId);
    if (matching) {
      setOpenFaqId(matching.id);
    }
  }, [hash]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.name.trim()) nextErrors.name = 'Write the name the inquiry is under.';
    if (!form.type) nextErrors.type = 'Choose the classification that describes you.';
    if (!form.organisation.trim())
      nextErrors.organisation = 'Write the organisation the inquiry is for.';
    if (!form.email.trim() || !form.email.includes('@')) {
      nextErrors.email = 'Write an email address with an @, like name@example.com.';
    }
    if (!form.interest) nextErrors.interest = 'Choose the mandate you are asking about.';
    if (!form.popia)
      nextErrors.popia = 'Consent is required before the inquiry can be sent.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmittedMessage('');
      return;
    }

    setSubmittedMessage(
      'Your inquiry has been logged for review by the investment team. A partner replies within two working days.'
    );
    setForm(INITIAL_FORM);
  };

  return (
    <div ref={pageRef}>
      {/* 1. THE INQUIRY GATEWAY */}
      <section id="inquiry" aria-labelledby="inquiry-h" className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left column: Heading + White Business Card */}
            <div className="contact-reveal lg:col-span-5 flex flex-col gap-7">
              <SectionHeader
                id="inquiry-h"
                as="h1"
                title="Get In Touch"
                // lede="For institutional mandates, advisory partnerships and direct asset management enquiries, our executive team is the point of contact."
                align="left"
              />

              <div className="bg-white text-[#12182B] rounded-[10px] p-7 flex flex-col gap-5 max-w-[460px] shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <p className="font-display text-[26px] text-[#12182B]">
                    {FIRM_INFO.shortName}
                  </p>
                  <div className="w-12 h-11 rounded-[3px] overflow-hidden border border-[#12182B]/15 shrink-0">
                    <img
                      src={submarkBlue}
                      alt="EC monogram"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <dl className="flex flex-col gap-4">
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#6C7789] mb-1">
                      Registered head office
                    </dt>
                    <dd className="text-sm leading-[1.6] text-[#26304A]">
                      {FIRM_INFO.addressLines.map((line, i) => (
                        <span key={line}>
                          {line}
                          {i < FIRM_INFO.addressLines.length - 1 && <br />}
                        </span>
                      ))}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#6C7789] mb-1">
                      Direct contact lines
                    </dt>
                    <dd className="text-sm leading-[1.7] text-[#26304A] flex flex-col items-start">
                      {FIRM_INFO.phones.map((p) => (
                        <a
                          key={p.href}
                          href={p.href}
                          className="underline underline-offset-4 decoration-[#476B87]/50 hover:text-[#476B87]"
                        >
                          {p.display}
                        </a>
                      ))}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#6C7789] mb-1">
                      Email
                    </dt>
                    <dd className="text-sm leading-[1.6] text-[#26304A]">
                      <a
                        href={`mailto:${FIRM_INFO.email}`}
                        className="underline underline-offset-4 decoration-[#476B87]/50 hover:text-[#476B87]"
                      >
                        {FIRM_INFO.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right column: Dark Rounded Inquiry Form */}
            <div className="contact-reveal relative z-20 lg:col-span-7">
              <div className="border border-white/25 rounded-[22px] bg-[#0d1424]/60 p-6 sm:p-8 lg:p-9 flex flex-col gap-5">
                <div>
                  <h2 className="font-display font-normal text-[26px] text-white">
                    Investor inquiry
                  </h2>
                  <p className="mt-1.5 text-[15px] leading-[1.6] text-[#D5DEE8]">
                    Please complete the form below, and our team will respond within two
                    working days.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  <div>
                    <label
                      htmlFor="f-name"
                      className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#AEBDCD] mb-2"
                    >
                      Your name
                    </label>
                    <input
                      id="f-name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full min-h-[46px] px-4 py-2.5 text-[15px] text-[#12182B] bg-white rounded-[2px] border border-transparent focus:outline-2 focus:outline-[#749DCB]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#ffb3b3]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="f-type"
                      className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#AEBDCD] mb-2"
                    >
                      Institutional type
                    </label>
                    <select
                      id="f-type"
                      value={form.type}
                      onChange={(e) => setForm({ ...form, type: e.target.value })}
                      className="w-full min-h-[46px] px-4 py-2.5 text-[15px] text-[#12182B] bg-white rounded-[2px] border border-transparent focus:outline-2 focus:outline-[#749DCB]"
                    >
                      <option value="">Choose one</option>
                      <option>Institutional retirement or pension fund</option>
                      <option>Asset consultant or multi-manager</option>
                      <option>Family office or endowment</option>
                      <option>Qualified private investor</option>
                      <option>Corporate or unlisted partner</option>
                    </select>
                    {errors.type && (
                      <p className="mt-1.5 text-xs text-[#ffb3b3]">{errors.type}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="f-org"
                      className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#AEBDCD] mb-2"
                    >
                      Firm / organisation
                    </label>
                    <input
                      id="f-org"
                      type="text"
                      autoComplete="organization"
                      value={form.organisation}
                      onChange={(e) => setForm({ ...form, organisation: e.target.value })}
                      className="w-full min-h-[46px] px-4 py-2.5 text-[15px] text-[#12182B] bg-white rounded-[2px] border border-transparent focus:outline-2 focus:outline-[#749DCB]"
                    />
                    {errors.organisation && (
                      <p className="mt-1.5 text-xs text-[#ffb3b3]">
                        {errors.organisation}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="f-email"
                      className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#AEBDCD] mb-2"
                    >
                      Email address
                    </label>
                    <input
                      id="f-email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full min-h-[46px] px-4 py-2.5 text-[15px] text-[#12182B] bg-white rounded-[2px] border border-transparent focus:outline-2 focus:outline-[#749DCB]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#ffb3b3]">{errors.email}</p>
                    )}
                  </div>

                  {/* <div>
                    <label
                      htmlFor="f-interest"
                      className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#AEBDCD] mb-2"
                    >
                      Investment category
                    </label>
                    <select
                      id="f-interest"
                      value={form.interest}
                      onChange={(e) => setForm({ ...form, interest: e.target.value })}
                      className="w-full min-h-[46px] px-4 py-2.5 text-[15px] text-[#12182B] bg-white rounded-[2px] border border-transparent focus:outline-2 focus:outline-[#749DCB]"
                    >
                      <option value="">Choose one</option>
                      <option>Public securities strategy</option>
                      <option>Unlisted capital and direct real assets</option>
                      <option>Institutional co-investment opportunities</option>
                      <option>Geoeconomic and sovereign research access</option>
                    </select>
                    {errors.interest && (
                      <p className="mt-1.5 text-xs text-[#ffb3b3]">{errors.interest}</p>
                    )}
                  </div> */}

                  <div>
                    <label
                      htmlFor="f-tel"
                      className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#AEBDCD] mb-2"
                    >
                      Direct contact line
                    </label>
                    <input
                      id="f-tel"
                      type="tel"
                      autoComplete="tel"
                      value={form.telephone}
                      onChange={(e) => setForm({ ...form, telephone: e.target.value })}
                      className="w-full min-h-[46px] px-4 py-2.5 text-[15px] text-[#12182B] bg-white rounded-[2px] border border-transparent focus:outline-2 focus:outline-[#749DCB]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="f-notes"
                      className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#AEBDCD] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="f-notes"
                      rows={4}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className="w-full px-4 py-3 text-[15px] text-[#12182B] bg-white rounded-[2px] border border-transparent focus:outline-2 focus:outline-[#749DCB] resize-y"
                    />
                  </div>

                  <div className="sm:col-span-2 pt-1">
                    <label className="grid grid-cols-[20px_1fr] gap-3 items-start text-xs leading-[1.55] text-[#AEBDCD] cursor-pointer">
                      <input
                        id="f-popia"
                        type="checkbox"
                        checked={form.popia}
                        onChange={(e) => setForm({ ...form, popia: e.target.checked })}
                        className="w-[18px] h-[18px] mt-0.5 accent-[#749DCB]"
                      />
                      <span>
                        I consent to {FIRM_INFO.legalName} processing my personal
                        information to respond to this inquiry in accordance with the
                        Protection of Personal Information Act (POPIA, Act 4 of 2013).
                      </span>
                    </label>
                    {errors.popia && (
                      <p className="mt-1.5 text-xs text-[#ffb3b3]">{errors.popia}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2 pt-2">
                    <button
                      type="submit"
                      className="ec-arrow-btn w-full h-12 px-6 rounded-[2px] bg-white text-[#12182B] hover:bg-[#749DCB] font-medium text-[13px] tracking-[0.08em] uppercase inline-flex items-center justify-center gap-3 transition-colors cursor-pointer"
                    >
                      <span>Submit institutional inquiry</span>
                      <ArrowGlyph />
                    </button>
                  </div>

                  {submittedMessage && (
                    <p
                      role="status"
                      className="sm:col-span-2 text-sm text-[#749DCB] pt-1"
                    >
                      {submittedMessage}
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CUFFLINK EDITORIAL BANNER */}
      <section
        aria-label="Euclidean Capital institutional stewardship"
        className="cufflink-banner relative w-full h-[56svh] min-h-[340px] max-h-[560px] -mt-16 sm:-mt-24 lg:-mt-28 overflow-hidden isolate flex items-end"
      >
        <img
          src={cufflinkBannerImg}
          alt="Engraved EC silver cufflink on bespoke suit sleeve"
          className="cufflink-parallax absolute -top-[12%] inset-x-0 w-full h-[124%] object-cover object-center -z-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-[#12182B]/60 via-[#12182B]/20 to-[#12182B]/80"
        />
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 w-full pb-8">
          {/* <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#D5DEE8]/90">
            Sandton, Johannesburg &middot; Fiduciary precision
          </p> */}
        </div>
      </section>

      {/* 3. FREQUENTLY ASKED QUESTIONS / REGULATORY DISCLOSURES */}
      {/* <section id="disclosures" aria-labelledby="disclosures-h" className="py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16">
          <SectionHeader
            id="disclosures-h"
            title="Frequently asked questions"
            align="center"
            withRule
          />

          <div className="mt-10 flex flex-col gap-3 max-w-4xl mx-auto">
            {REGULATORY_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  id={faq.id}
                  className="scroll-mt-24 rounded-[24px] bg-white text-[#12182B] overflow-hidden transition-shadow"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full grid grid-cols-[34px_1fr_20px] sm:grid-cols-[44px_1fr_auto_24px] items-center gap-3 sm:gap-4 px-5 sm:px-7 py-4 text-left hover:bg-[#e8eef6] transition-colors cursor-pointer"
                  >
                    <span className="text-xs font-medium text-[#7C8798]">{faq.num}</span>
                    <span className="text-[15px] font-medium leading-[1.35] text-[#12182B]">
                      {faq.title}
                    </span>
                    <span className="hidden sm:inline text-[11px] tracking-[0.1em] uppercase text-[#7C8798] whitespace-nowrap">
                      {faq.badge}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#7C8798] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${faq.id}`}
                      className="px-5 sm:px-7 pb-6 pt-2 border-t border-[#12182B]/10 text-sm leading-[1.7] text-[#26304A] flex flex-col gap-3"
                    >
                      <p className="font-medium text-[#12182B]">{faq.summary}</p>
                      {faq.details.map((detail) => (
                        <p key={detail}>{detail}</p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section> */}
    </div>
  );
}
