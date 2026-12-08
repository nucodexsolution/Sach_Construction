import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { siteConfig } from '../config/site';

export function PrivacyPolicy() {
  return (
    <>
      <SEO
        title="Privacy Policy | SACH Construction Mastery"
        description="Privacy Policy for SACH Construction Mastery website."
        canonicalPath="/privacy-policy"
      />

      <section className="bg-[#171B20] pt-32 pb-16 text-[#F7F6F2]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#858B91]">
            <Link to="/" className="hover:text-[#E87832]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#F7F6F2]">Privacy Policy</span>
          </nav>
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="bg-[#F7F6F2] py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-[#30343A] sm:px-6 lg:px-8">
          <p>
            This Privacy Policy describes how {siteConfig.name} handles
            information shared by visitors through this website.
          </p>

          <h2 className="font-heading text-xl font-bold text-[#171B20]">
            1. Information You Provide
          </h2>
          <p>
            When you use our project enquiry form, you may provide your name,
            phone number, email address, project location, and project
            description. This website does not store your form submissions in a
            database; instead, it formats your enquiry so you can send it
            directly via WhatsApp or email.
          </p>

          <h2 className="font-heading text-xl font-bold text-[#171B20]">
            2. How We Use Information
          </h2>
          <p>
            Any contact details you share with us are used solely to respond to
            your construction enquiry, discuss project requirements, and
            coordinate site visits or estimates.
          </p>

          <h2 className="font-heading text-xl font-bold text-[#171B20]">
            3. Third-Party Links
          </h2>
          <p>
            This website contains links to external platforms such as WhatsApp
            and Instagram. Those platforms operate under their own privacy
            policies.
          </p>

          <h2 className="font-heading text-xl font-bold text-[#171B20]">
            4. Contact
          </h2>
          <p>
            If you have questions about this Privacy Policy, please reach out
            via our{' '}
            <Link to="/contact" className="text-[#E87832] underline">
              Contact page
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
