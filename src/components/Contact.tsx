import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Phone,
  Briefcase,
  Wallet,
  FileText,
  Loader2,
  CheckCircle2,
  CircleAlert,
  Send,
  ArrowRight,
} from 'lucide-react';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const ACCESS_KEY = '80509979-5727-494b-ab99-2ec316053a03';
const SUBJECT = 'New Project Inquiry — DAMMYMITE LABS';
const BUSINESS_EMAIL = 'dammymitelabs@gmail.com';

const services = [
  'Website Design',
  'Website Development',
  'UI/UX Design',
  'E-commerce Website',
  'Landing Page',
  'Website Redesign',
  'Other',
];

const budgets = [
  'Under $1,000',
  '$1,000 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
  'Not sure yet',
];

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  details: string;
  honeypot: string;
};

const emptyForm: FormState = {
  fullName: '',
  email: '',
  phone: '',
  service: services[0],
  budget: budgets[0],
  details: '',
  honeypot: '',
};

type Errors = Partial<Record<keyof FormState, string>>;

interface IconInputProps {
  icon: typeof User;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
}

function IconInput({
  icon: Icon,
  label,
  value,
  onChange,
  error,
  required,
  type = 'text',
  placeholder,
}: IconInputProps) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-white/70">
        {label}
        {required && <span className="text-[#00C8F5]"> *</span>}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className={`w-full rounded-xl border bg-white/5 py-3 pl-11 pr-4 text-sm text-white placeholder-white/30 outline-none transition-colors focus:bg-white/[0.07] ${
            error
              ? 'border-red-400/40 focus:border-red-400/60'
              : 'border-white/10 focus:border-[#00C8F5]/70'
          }`}
        />
      </div>
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}

function SelectInput({
  icon: Icon,
  label,
  value,
  onChange,
  options,
  required,
}: {
  icon: typeof User;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-white/70">
        {label}
        {required && <span className="text-[#00C8F5]"> *</span>}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className="w-full appearance-none rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white outline-none transition-colors focus:border-[#00C8F5]/70 focus:bg-white/[0.07]"
        >
          {options.map((option) => (
            <option key={option} value={option} className="bg-[#0A1020]">
              {option}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    setSuccess('');
    setError('');
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.service) next.service = 'Please select a service.';
    if (!form.details.trim()) next.details = 'Please add some project details.';
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSuccess('');
    setError('');

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          access_key: ACCESS_KEY,
          subject: SUBJECT,
          email: form.email.trim(),
          from_name: form.fullName.trim(),
          fullName: form.fullName.trim(),
          phone: form.phone.trim(),
          service: form.service,
          budget: form.budget,
          details: form.details.trim(),
          botcheck: form.honeypot,
        }).toString(),
      });

      const data = await response.json();

      if (data.success === true) {
        setSuccess(
          'Thank you! Your message has been sent successfully. We will get back to you within 24 hours.',
        );
        setForm(emptyForm);
      } else {
        setError(
          data?.message ||
            'Your message could not be sent. Please try again in a moment.',
        );
      }
    } catch {
      setError(
        'Network error — your message could not be sent. Please check your connection and try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28"
      style={{
        background:
          'radial-gradient(ellipse 50% 60% at 20% 30%, rgba(8,123,255,0.10), transparent 60%), radial-gradient(ellipse 50% 60% at 90% 70%, rgba(0,200,245,0.08), transparent 60%), #05070D',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left: invitation + email button */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#087BFF]/30 bg-[#087BFF]/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[#00C8F5]">
              Get In Touch
            </span>
            <h2 className="mt-5 font-family-[Space_Grotesk],sans-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let&apos;s Build Your Next Digital Experience
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/55 sm:text-lg">
              Tell us about your project and we will get back to you within 24
              hours with a tailored plan to bring your vision to life.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#087BFF] to-[#00C8F5] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#087BFF]/30 transition-all hover:shadow-[#00C8F5]/50"
              >
                <Mail className="h-4 w-4" />
                Email Us
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/70 backdrop-blur transition-colors hover:border-[#00C8F5]/50 hover:text-[#00C8F5]"
              >
                <Mail className="h-4 w-4" />
                {BUSINESS_EMAIL}
              </a>
            </div>

            <p className="mt-6 text-xs text-white/40">
              Prefer email? Send us a message directly and we will reply as soon
              as possible.
            </p>
          </motion.div>

          {/* Right: contact form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#0C1530] to-[#070C1A] p-6 shadow-2xl shadow-[#087BFF]/10 sm:p-8"
            >
              {/* Web3Forms config + honeypot */}
              <input type="hidden" name="access_key" value={ACCESS_KEY} readOnly />
              <input type="hidden" name="subject" value={SUBJECT} readOnly />
              <input
                type="text"
                name="botcheck"
                value={form.honeypot}
                onChange={(e) => update('honeypot', e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <h3 className="font-family-[Space_Grotesk],sans-serif text-lg font-semibold text-white">
                Send us a project inquiry
              </h3>
              <p className="mt-1 text-sm text-white/45">
                Fields marked with * are required.
              </p>

              <div className="mt-6 space-y-5">
                <IconInput
                  icon={User}
                  label="Full Name"
                  value={form.fullName}
                  onChange={(v) => update('fullName', v)}
                  error={errors.fullName}
                  required
                  placeholder="John Doe"
                />
                <IconInput
                  icon={Mail}
                  label="Email Address"
                  value={form.email}
                  onChange={(v) => update('email', v)}
                  error={errors.email}
                  required
                  type="email"
                  placeholder="john@example.com"
                />
                <IconInput
                  icon={Phone}
                  label="Phone Number (optional)"
                  value={form.phone}
                  onChange={(v) => update('phone', v)}
                  type="tel"
                  placeholder="+234 800 000 0000"
                />
                <SelectInput
                  icon={Briefcase}
                  label="Service Required"
                  value={form.service}
                  onChange={(v) => update('service', v)}
                  options={services}
                  required
                />
                <SelectInput
                  icon={Wallet}
                  label="Project Budget (optional)"
                  value={form.budget}
                  onChange={(v) => update('budget', v)}
                  options={budgets}
                />
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-white/70">
                    Project Details
                    <span className="text-[#00C8F5]"> *</span>
                  </label>
                  <div className="relative">
                    <FileText className="pointer-events-none absolute left-4 top-4 h-4 w-4 text-white/40" />
                    <textarea
                      value={form.details}
                      onChange={(e) => update('details', e.target.value)}
                      required
                      rows={5}
                      placeholder="Tell us about your project, timeline and goals..."
                      className={`w-full resize-none rounded-xl border bg-white/5 py-3 pl-11 pr-4 text-sm text-white placeholder-white/30 outline-none transition-colors focus:bg-white/[0.07] ${
                        errors.details
                          ? 'border-red-400/40 focus:border-red-400/60'
                          : 'border-white/10 focus:border-[#00C8F5]/70'
                      }`}
                    />
                  </div>
                  {errors.details && (
                    <p className="mt-1.5 text-xs text-red-400">
                      {errors.details}
                    </p>
                  )}
                </div>
              </div>

              {/* Success message */}
              {success && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 flex items-start gap-3 rounded-xl border border-green-400/30 bg-green-400/10 p-4 text-sm text-green-300"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  <span>{success}</span>
                </div>
              )}

              {/* Error message */}
              {error && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="mt-6 flex items-start gap-3 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-300"
                >
                  <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#087BFF] to-[#00C8F5] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#087BFF]/30 transition-all hover:shadow-[#00C8F5]/50 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
