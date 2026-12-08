import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { contactConfig, getWhatsAppUrl } from '../config/contact';
import { siteConfig } from '../config/site';

const enquirySchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  phone: z
    .string()
    .min(10, 'Please enter a valid 10-digit phone number')
    .max(15, 'Phone number is too long'),
  email: z
    .string()
    .email('Please enter a valid email address')
    .optional()
    .or(z.literal('')),
  projectType: z.enum([
    'Villa / Bungalow',
    'Residential Building',
    'Commercial Building',
    'Commercial Floors',
    'Other',
  ]),
  projectLocation: z.string().min(2, 'Please enter your project location'),
  plotArea: z.string().optional(),
  projectDescription: z
    .string()
    .min(10, 'Please briefly describe your construction requirement'),
  preferredContact: z.enum(['Phone Call', 'WhatsApp', 'Email']),
  websiteHoney: z.string().max(0).optional(), // Spam honeypot
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

export function Contact() {
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'warning';
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      projectType: 'Villa / Bungalow',
      preferredContact: 'WhatsApp',
    },
  });

  const onSubmit = (data: EnquiryFormValues) => {
    if (data.websiteHoney) {
      return;
    }

    const formattedMessage = [
      `New Project Enquiry — ${siteConfig.name}`,
      `Name: ${data.fullName}`,
      `Phone: ${data.phone}`,
      data.email ? `Email: ${data.email}` : null,
      `Project Type: ${data.projectType}`,
      `Location: ${data.projectLocation}`,
      data.plotArea ? `Approx. Area: ${data.plotArea}` : null,
      `Preferred Contact: ${data.preferredContact}`,
      `Details: ${data.projectDescription}`,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = getWhatsAppUrl(formattedMessage);

    if (whatsappUrl) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setFeedback({
        type: 'success',
        message:
          'WhatsApp has been opened with your project enquiry details. Please send the message there to connect with us.',
      });
      reset();
      return;
    }

    if (contactConfig.email) {
      const subject = encodeURIComponent(
        `Project Enquiry: ${data.projectType} in ${data.projectLocation}`
      );
      const body = encodeURIComponent(formattedMessage);
      window.location.href = `mailto:${contactConfig.email}?subject=${subject}&body=${body}`;
      setFeedback({
        type: 'success',
        message:
          'Your email client has been opened with your project enquiry details.',
      });
      reset();
      return;
    }

    setFeedback({
      type: 'warning',
      message:
        'Direct WhatsApp or email delivery is not yet configured on this site. Please configure your WhatsApp number or email in src/config/contact.ts, or reach out via Instagram.',
    });
  };

  return (
    <>
      <SEO
        title="Contact Us | SACH Construction Mastery — Nashik"
        description="Contact SACH Construction Mastery to discuss your residential, villa, bungalow, or commercial construction project in Nashik, Igatpuri, or Dindori."
        canonicalPath="/contact"
      />

      <section className="bg-[#171B20] pt-32 pb-20 text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#858B91]">
            <Link to="/" className="hover:text-[#E87832]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#F7F6F2]">Contact Us</span>
          </nav>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87832]">
            Get in Touch
          </span>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-bold leading-tight sm:text-5xl">
            Discuss Your Construction Project
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#858B91] sm:text-lg">
            Share your plot location and construction requirements. We serve
            Nashik, Igatpuri, Dindori, and nearby locations.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F6F2] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Contact Info */}
            <div className="space-y-8 lg:col-span-4">
              <div className="border border-[#171B20]/10 bg-white p-8">
                <h2 className="font-heading text-xl font-bold text-[#171B20]">
                  Contact Information
                </h2>
                <ul className="mt-6 space-y-5 text-sm text-[#30343A]">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E87832]" />
                    <div>
                      <span className="block font-semibold text-[#171B20]">
                        Primary Location
                      </span>
                      <span>{siteConfig.primaryLocation}</span>
                    </div>
                  </li>

                  {contactConfig.phoneDisplay && contactConfig.phoneHref && (
                    <li className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#E87832]" />
                      <div>
                        <span className="block font-semibold text-[#171B20]">
                          Phone
                        </span>
                        <a
                          href={contactConfig.phoneHref}
                          className="hover:text-[#E87832]"
                        >
                          {contactConfig.phoneDisplay}
                        </a>
                      </div>
                    </li>
                  )}

                  {contactConfig.email && (
                    <li className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#E87832]" />
                      <div>
                        <span className="block font-semibold text-[#171B20]">
                          Email
                        </span>
                        <a
                          href={`mailto:${contactConfig.email}`}
                          className="hover:text-[#E87832]"
                        >
                          {contactConfig.email}
                        </a>
                      </div>
                    </li>
                  )}

                  <li className="flex items-start gap-3">
                    <ExternalLink className="mt-0.5 h-5 w-5 shrink-0 text-[#E87832]" />
                    <div>
                      <span className="block font-semibold text-[#171B20]">
                        Instagram
                      </span>
                      <a
                        href={contactConfig.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#E87832]"
                      >
                        {contactConfig.instagramHandle}
                      </a>
                    </div>
                  </li>
                </ul>

                {getWhatsAppUrl() && (
                  <a
                    href={getWhatsAppUrl()!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 flex w-full items-center justify-center gap-2 bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1ebe5d]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                )}
              </div>

              <div className="border border-[#171B20]/10 bg-[#171B20] p-8 text-[#F7F6F2]">
                <h3 className="font-heading text-lg font-bold">
                  Service Locations
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-[#858B91]">
                  {contactConfig.serviceAreas.map((area) => (
                    <li key={area}>• {area}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-8">
              <div className="border border-[#171B20]/10 bg-white p-8 sm:p-10">
                <h2 className="font-heading text-2xl font-bold text-[#171B20]">
                  Project Enquiry Form
                </h2>
                <p className="mt-2 text-sm text-[#858B91]">
                  Fill in your project details below to send an enquiry.
                </p>

                {feedback && (
                  <div
                    role="status"
                    className={`mt-6 flex items-start gap-3 p-4 text-sm ${
                      feedback.type === 'success'
                        ? 'border border-emerald-200 bg-emerald-50 text-emerald-900'
                        : 'border border-amber-200 bg-amber-50 text-amber-900'
                    }`}
                  >
                    {feedback.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                    )}
                    <span>{feedback.message}</span>
                  </div>
                )}

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="mt-8 space-y-6"
                  noValidate
                >
                  {/* Honeypot */}
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    {...register('websiteHoney')}
                  />

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#171B20]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        {...register('fullName')}
                        className="mt-2 w-full border border-[#171B20]/20 bg-[#F7F6F2] px-4 py-3 text-sm text-[#171B20] focus:border-[#E87832] focus:outline-none"
                        placeholder="Your full name"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#171B20]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        {...register('phone')}
                        className="mt-2 w-full border border-[#171B20]/20 bg-[#F7F6F2] px-4 py-3 text-sm text-[#171B20] focus:border-[#E87832] focus:outline-none"
                        placeholder="+91 98XXX XXXXX"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#171B20]"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="email"
                        type="email"
                        {...register('email')}
                        className="mt-2 w-full border border-[#171B20]/20 bg-[#F7F6F2] px-4 py-3 text-sm text-[#171B20] focus:border-[#E87832] focus:outline-none"
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="projectType"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#171B20]"
                      >
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        {...register('projectType')}
                        className="mt-2 w-full border border-[#171B20]/20 bg-[#F7F6F2] px-4 py-3 text-sm text-[#171B20] focus:border-[#E87832] focus:outline-none"
                      >
                        <option value="Villa / Bungalow">
                          Villa / Bungalow
                        </option>
                        <option value="Residential Building">
                          Residential Building
                        </option>
                        <option value="Commercial Building">
                          Commercial Building
                        </option>
                        <option value="Commercial Floors">
                          Commercial Floors
                        </option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="projectLocation"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#171B20]"
                      >
                        Project Location *
                      </label>
                      <input
                        id="projectLocation"
                        type="text"
                        {...register('projectLocation')}
                        className="mt-2 w-full border border-[#171B20]/20 bg-[#F7F6F2] px-4 py-3 text-sm text-[#171B20] focus:border-[#E87832] focus:outline-none"
                        placeholder="e.g., Gangapur Road, Nashik / Igatpuri / Dindori"
                      />
                      {errors.projectLocation && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.projectLocation.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="plotArea"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#171B20]"
                      >
                        Approx. Plot / Construction Area (Optional)
                      </label>
                      <input
                        id="plotArea"
                        type="text"
                        {...register('plotArea')}
                        className="mt-2 w-full border border-[#171B20]/20 bg-[#F7F6F2] px-4 py-3 text-sm text-[#171B20] focus:border-[#E87832] focus:outline-none"
                        placeholder="e.g., 2,500 sq. ft."
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="preferredContact"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#171B20]"
                    >
                      Preferred Contact Method *
                    </label>
                    <select
                      id="preferredContact"
                      {...register('preferredContact')}
                      className="mt-2 w-full border border-[#171B20]/20 bg-[#F7F6F2] px-4 py-3 text-sm text-[#171B20] focus:border-[#E87832] focus:outline-none"
                    >
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Phone Call">Phone Call</option>
                      <option value="Email">Email</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="projectDescription"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#171B20]"
                    >
                      Project Description *
                    </label>
                    <textarea
                      id="projectDescription"
                      rows={4}
                      {...register('projectDescription')}
                      className="mt-2 w-full border border-[#171B20]/20 bg-[#F7F6F2] px-4 py-3 text-sm text-[#171B20] focus:border-[#E87832] focus:outline-none"
                      placeholder="Briefly describe your construction requirements, timeline, or any questions..."
                    />
                    {errors.projectDescription && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.projectDescription.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 bg-[#E87832] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#d46724] disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Project Enquiry</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
