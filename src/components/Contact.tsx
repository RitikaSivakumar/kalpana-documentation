import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MessageCircle, Info, CheckCircle2 } from 'lucide-react';
import GoldenDivider from './GoldenDivider';
import MagneticButton from './MagneticButton';
import SectionBeam from './SectionBeam';
import { BUSINESS_CONTACT, type Translations } from '../data/translations';
import { SERVICE_CATEGORIES } from '../data/services';
import type { Language } from '../hooks/useLanguage';
import type { SoundEffect } from '../hooks/useSound';

interface ContactProps {
  language: Language;
  t: Translations['contact'];
  onPlaySound?: (effect: SoundEffect) => void;
}

interface FormState {
  fullName: string;
  mobile: string;
  email: string;
  service: string;
  preferredLanguage: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  mobile?: string;
  email?: string;
}

export default function Contact({ language, t, onPlaySound }: ContactProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    mobile: '',
    email: '',
    service: '',
    preferredLanguage: language === 'ta' ? 'Tamil' : 'English',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [handoffSent, setHandoffSent] = useState(false);

  // Keep preferred language aligned when site language switches
  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      preferredLanguage: language === 'ta' ? 'Tamil' : 'English',
    }));
  }, [language]);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) {
      next.fullName = t.errors.nameRequired;
    }

    const digits = form.mobile.replace(/\D/g, '');
    const normalizedDigits =
      digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
    if (!digits) {
      next.mobile = t.errors.mobileRequired;
    } else if (!/^[6-9]\d{9}$/.test(normalizedDigits)) {
      next.mobile = t.errors.mobileInvalid;
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = t.errors.emailInvalid;
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      onPlaySound?.('click');
      setHandoffSent(false);
      return;
    }

    const serviceLabel =
      form.service || (language === 'ta' ? 'பொதுவான விசாரணை' : 'General Enquiry');
    const langLabel =
      form.preferredLanguage === 'Tamil' ? t.langOptions.tamil : t.langOptions.english;

    const composed =
      language === 'ta'
        ? [
            'வணக்கம் கல்பனா டாக்குமெண்டேஷன்,',
            `பெயர்: ${form.fullName.trim()}`,
            `மொபைல்: ${form.mobile.trim()}`,
            form.email.trim() ? `மின்னஞ்சல்: ${form.email.trim()}` : '',
            `சேவை: ${serviceLabel}`,
            `விருப்பமான மொழி: ${langLabel}`,
            form.message.trim() ? `செய்தி: ${form.message.trim()}` : '',
          ]
            .filter(Boolean)
            .join('\n')
        : [
            'Hello Kalpana Documentation,',
            `Name: ${form.fullName.trim()}`,
            `Mobile: ${form.mobile.trim()}`,
            form.email.trim() ? `Email: ${form.email.trim()}` : '',
            `Service: ${serviceLabel}`,
            `Preferred Language: ${langLabel}`,
            form.message.trim() ? `Message: ${form.message.trim()}` : '',
          ]
            .filter(Boolean)
            .join('\n');

    onPlaySound?.('whatsapp');
    const url = `https://wa.me/${BUSINESS_CONTACT.primaryWhatsapp}?text=${encodeURIComponent(
      composed
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setHandoffSent(true);
  };

  return (
    <motion.section
      id="contact"
      onViewportEnter={() => onPlaySound?.('reveal')}
      viewport={{ once: true, amount: 0.2 }}
      className="relative overflow-hidden soft-cream-drift py-12 sm:py-14 lg:py-16"
    >
      <SectionBeam subtle delay="2.5s" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-ui text-xs font-bold uppercase tracking-[0.16em] text-[#790D26]">
            {t.eyebrow}
          </p>
          <h2 className="font-heading section-heading mt-2.5 text-[#B5123A]">
            {t.heading}
          </h2>
          <GoldenDivider align="center" className="mt-5" />
          <p className="mt-5 text-[15px] leading-relaxed text-[#282323]/80 sm:text-base">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="mt-9 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left: Direct Contact Details (auto-height, zero blank space below email) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="self-start lg:col-span-5"
          >
            <div className="glass-sheen rounded-2xl border border-[#F4C542] bg-[#FFFFFF] p-6 shadow-soft transition-shadow duration-300 hover:shadow-goldGlow sm:p-7">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="font-heading text-2xl font-bold text-[#B5123A]">
                  {t.directInfoTitle}
                </h3>
                <div className="mt-2.5 h-0.5 w-12 rounded-full bg-[#F4C542]" />
              </motion.div>

              <div className="mt-5 space-y-4 text-sm">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-start gap-3.5 rounded-xl p-2 -mx-2 transition-colors duration-300 hover:bg-[#FFF9ED]/70"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F4C542] bg-[#FFF9ED] text-[#B5123A] transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_16px_rgba(244,197,66,0.5)]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-ui text-xs font-semibold uppercase tracking-wider text-[#790D26]">
                      {t.primaryPhoneLabel}
                    </p>
                    <a
                      href={`tel:${BUSINESS_CONTACT.primaryMobileE164}`}
                      onClick={() => onPlaySound?.('click')}
                      className="font-ui mt-0.5 inline-block text-lg font-bold text-[#B5123A] transition-all duration-200 hover:translate-x-0.5 hover:text-[#790D26] hover:underline"
                    >
                      +91 {BUSINESS_CONTACT.primaryMobileDisplay}
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.42, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-start gap-3.5 rounded-xl p-2 -mx-2 transition-colors duration-300 hover:bg-[#FFF9ED]/70"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F4C542]/70 bg-[#FFF9ED] text-[#790D26] transition-all duration-300 group-hover:scale-105 group-hover:border-[#F4C542] group-hover:text-[#B5123A] group-hover:shadow-[0_0_16px_rgba(244,197,66,0.5)]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-ui text-xs font-semibold uppercase tracking-wider text-[#790D26]">
                      {t.additionalPhonesLabel}
                    </p>
                    <div className="mt-1 flex flex-col gap-1">
                      {BUSINESS_CONTACT.additionalMobiles.map((m) => (
                        <a
                          key={m.tel}
                          href={`tel:${m.tel}`}
                          onClick={() => onPlaySound?.('click')}
                          className="font-ui inline-block w-fit font-semibold text-[#282323] transition-all duration-200 hover:translate-x-0.5 hover:text-[#B5123A]"
                        >
                          +91 {m.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.42, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-start gap-3.5 rounded-xl p-2 -mx-2 transition-colors duration-300 hover:bg-[#FFF9ED]/70"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F4C542]/70 bg-[#FFF9ED] text-[#790D26] transition-all duration-300 group-hover:scale-105 group-hover:border-[#F4C542] group-hover:text-[#B5123A] group-hover:shadow-[0_0_16px_rgba(244,197,66,0.5)]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-ui text-xs font-semibold uppercase tracking-wider text-[#790D26]">
                      {t.emailLabel}
                    </p>
                    <a
                      href={`mailto:${BUSINESS_CONTACT.email}`}
                      onClick={() => onPlaySound?.('click')}
                      className="font-ui mt-1 inline-block break-all font-semibold text-[#282323] transition-all duration-200 hover:translate-x-0.5 hover:text-[#B5123A]"
                    >
                      {BUSINESS_CONTACT.email}
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right: Single-Action Validated Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-sheen rounded-2xl border border-[#F4C542] bg-[#FFFFFF] p-6 shadow-soft transition-shadow duration-300 hover:shadow-goldGlow sm:p-7"
            >
              <h3 className="font-heading text-2xl font-bold text-[#B5123A]">{t.formTitle}</h3>
              <p className="mt-2 text-sm text-[#282323]/80">{t.formSubtitle}</p>

              <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#F4C542]/70 bg-[#FFF9ED] p-3.5 text-xs leading-relaxed text-[#790D26]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B5123A]" />
                <span>{t.formHonestNote}</span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-ui mb-1.5 block text-xs font-semibold text-[#790D26]"
                  >
                    {t.fields.fullName} <span className="text-[#B5123A]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder={t.fields.fullNamePlaceholder}
                    className={`w-full rounded-lg border bg-[#FFF9ED]/45 px-3.5 py-2.5 text-sm text-[#282323] transition-colors focus:bg-[#FFFFFF] focus:outline-none ${
                      errors.fullName
                        ? 'border-[#B5123A]'
                        : 'border-[#F4C542]/80 focus:border-[#B5123A]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-[#B5123A]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-mobile"
                    className="font-ui mb-1.5 block text-xs font-semibold text-[#790D26]"
                  >
                    {t.fields.mobile} <span className="text-[#B5123A]">*</span>
                  </label>
                  <input
                    id="contact-mobile"
                    type="tel"
                    required
                    value={form.mobile}
                    onChange={(e) => {
                      setForm({ ...form, mobile: e.target.value });
                      if (errors.mobile) setErrors({ ...errors, mobile: undefined });
                    }}
                    placeholder={t.fields.mobilePlaceholder}
                    className={`w-full rounded-lg border bg-[#FFF9ED]/45 px-3.5 py-2.5 text-sm text-[#282323] transition-colors focus:bg-[#FFFFFF] focus:outline-none ${
                      errors.mobile
                        ? 'border-[#B5123A]'
                        : 'border-[#F4C542]/80 focus:border-[#B5123A]'
                    }`}
                  />
                  {errors.mobile && (
                    <p className="mt-1 text-xs font-medium text-[#B5123A]">{errors.mobile}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-ui mb-1.5 block text-xs font-semibold text-[#790D26]"
                  >
                    {t.fields.email}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder={t.fields.emailPlaceholder}
                    className={`w-full rounded-lg border bg-[#FFF9ED]/45 px-3.5 py-2.5 text-sm text-[#282323] transition-colors focus:bg-[#FFFFFF] focus:outline-none ${
                      errors.email
                        ? 'border-[#B5123A]'
                        : 'border-[#F4C542]/80 focus:border-[#B5123A]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-[#B5123A]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-lang"
                    className="font-ui mb-1.5 block text-xs font-semibold text-[#790D26]"
                  >
                    {t.fields.preferredLanguage}
                  </label>
                  <select
                    id="contact-lang"
                    value={form.preferredLanguage}
                    onChange={(e) => setForm({ ...form, preferredLanguage: e.target.value })}
                    className="w-full rounded-lg border border-[#F4C542]/80 bg-[#FFF9ED]/45 px-3.5 py-2.5 text-sm text-[#282323] transition-colors focus:border-[#B5123A] focus:bg-[#FFFFFF] focus:outline-none"
                  >
                    <option value="English">{t.langOptions.english}</option>
                    <option value="Tamil">{t.langOptions.tamil}</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-service"
                    className="font-ui mb-1.5 block text-xs font-semibold text-[#790D26]"
                  >
                    {t.fields.service}
                  </label>
                  <select
                    id="contact-service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full rounded-lg border border-[#F4C542]/80 bg-[#FFF9ED]/45 px-3.5 py-2.5 text-sm text-[#282323] transition-colors focus:border-[#B5123A] focus:bg-[#FFFFFF] focus:outline-none"
                  >
                    <option value="">{t.fields.servicePlaceholder}</option>
                    {SERVICE_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.title[language]}>
                        {cat.title[language]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="font-ui mb-1.5 block text-xs font-semibold text-[#790D26]"
                  >
                    {t.fields.message}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={t.fields.messagePlaceholder}
                    className="w-full rounded-lg border border-[#F4C542]/80 bg-[#FFF9ED]/45 px-3.5 py-2.5 text-sm text-[#282323] transition-colors focus:border-[#B5123A] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>
              </div>

              {handoffSent && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#F4C542] bg-[#FFF9ED] p-3.5 text-xs font-medium text-[#790D26]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B5123A]" />
                  <span>{t.handoffNotice}</span>
                </motion.div>
              )}

              <div className="mt-6">
                <MagneticButton
                  as="button"
                  type="submit"
                  className="font-ui inline-flex items-center gap-2 rounded-lg bg-[#B5123A] px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#790D26]"
                >
                  <MessageCircle className="icon-heartbeat h-4 w-4 text-[#F4C542]" />
                  <span>{t.submitBtn}</span>
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
