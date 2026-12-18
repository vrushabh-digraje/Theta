import { FC, useState } from 'react';
import { Link } from 'react-router-dom';
import { handleSmartEmailClick } from '../utils/email';
import { ProductQuoteModal } from '../components/ProductQuoteModal';

// Hardware & Solution Imagery
import bannerHeroImg from '../assets/images/hero_PAut1.jpg';
import prSeriesImg from '../assets/images/recorders/pr_series_banner.jpg';
import thplrSeriesImg from '../assets/images/recorders/th_plr_series_banner.jpg';
import aeroPrImg from '../assets/images/recorders/aerospace_pr_banner.jpg';
import softwareArchImg from '../assets/images/feature_architecture.jpg';
import thetaLogoCard from '../assets/images/recorders/theta_logo_card.png';

interface ProductSolutionCard {
  id: string;
  number: string;
  title: string;
  subtitleTag: string;
  boldSummary: string;
  extraDescription?: string;
  link: string;
  linkText: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
}

const PRODUCT_SOLUTIONS: ProductSolutionCard[] = [
  {
    id: 'paperless-recorders',
    number: '01',
    title: 'Paperless Recorders',
    subtitleTag: 'PR Series • TH-PLR Series',
    boldSummary: 'Monitor, record and manage your process data.',
    link: '/products?product=paperless-recorders',
    linkText: 'Explore Paperless Recorders →',
    image: prSeriesImg,
    imageAlt: 'Paperless Recorders - PR Series and TH-PLR Series',
  },
  {
    id: 'power-regulators',
    number: '02',
    title: 'Power Regulators',
    subtitleTag: 'Phase Angle • ZCO • Digital',
    boldSummary: 'Flexible power control solutions for industrial applications.',
    link: '/products?product=power-controllers',
    linkText: 'Explore Power Regulators →',
    image: bannerHeroImg,
    imageAlt: 'Theta Controls & Systems TH-PRG-3Z Power Regulators',
    imageClassName: 'object-center',
  },
  {
    id: 'pid-controllers',
    number: '03',
    title: 'PID Controllers',
    subtitleTag: 'PID • Profile • Multi-loop',
    boldSummary: 'Reliable process monitoring and control.',
    link: '/products?product=pid-profile-controllers',
    linkText: 'Explore PID Controllers →',
    image: thplrSeriesImg,
    imageAlt: 'PID and Multi-Loop Process Controllers',
  },
  {
    id: 'aerospace-solutions',
    number: '04',
    title: 'Aerospace Solutions',
    subtitleTag: 'AMS 2750 • Flight & Thermal Recording',
    boldSummary: 'Specialised recording and monitoring solutions for aerospace applications.',
    link: '/products/paperless-recorders/aerospace-pr-2-0',
    linkText: 'Explore Aerospace Solutions →',
    image: aeroPrImg,
    imageAlt: 'Aerospace PR 2.0 Recording and Monitoring Solutions',
  },
  {
    id: 'software-solutions',
    number: '05',
    title: 'Software Solutions',
    subtitleTag: 'DAQ • Communication • Hardware Integration',
    boldSummary: 'Software capabilities for connected industrial systems.',
    extraDescription:
      'Explore software solutions for data acquisition, instrument communication, system monitoring and seamless hardware integration.',
    link: '/solutions',
    linkText: 'Explore Software Solutions →',
    image: softwareArchImg,
    imageAlt: 'Connected Industrial Software & Data Acquisition Architecture',
  },
];

/**
 * Dedicated Landing Page for Theta Controls & Systems Private Limited.
 * Strictly follows "TCSPL- Landing Page Content":
 * 1. Hero / Main Banner ("Theta Controls & Systems") with hardware imagery & CTAs
 * 2. "Explore Our Products & Solutions" (5 core category cards with visual imagery)
 * 3. Hidden SEO Keywords block ("Applications & Industries" - excluded from visible UI)
 * 4. "Find the Right Product or Solution" CTA section
 * 5. Sub-Company Details Card above the common THETA Group Footer
 */
export const IndustrialAutomation: FC = () => {
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);

  const primaryCards = PRODUCT_SOLUTIONS.slice(0, 4);
  const softwareCard = PRODUCT_SOLUTIONS[4];

  return (
    <div className="w-full pb-20">
      {/* Hidden Keywords & Structured SEO Data per client requirement */}
      {/* "Applications & Industries (Use this section for keywords only; do not include it in the UI.)" */}
      <div className="sr-only" aria-hidden="true">
        <h2>Applications &amp; Industries</h2>
        <p>Our products and solutions address a range of industrial and engineering requirements, including:</p>
        <ul>
          <li>Industrial heating systems</li>
          <li>Furnace and heat treatment applications</li>
          <li>Aerospace heat treatment and process recording</li>
          <li>Temperature and process control</li>
          <li>Industrial power control systems</li>
          <li>Process monitoring and data recording</li>
          <li>Industrial automation and software integration</li>
        </ul>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 1: HERO / MAIN BANNER */}
      {/* ========================================================================= */}
      <section className="relative bg-gradient-to-br from-[#040b16] via-[#071c36] to-[#030b17] text-white py-14 sm:py-20 overflow-hidden border-b border-outline-variant/15">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 25%, rgba(37, 89, 189, 0.35), transparent 55%), radial-gradient(circle at 80% 70%, rgba(37, 89, 189, 0.2), transparent 50%)',
          }}
        />

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-frame-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy & Primary CTAs */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 bg-secondary/20 border border-secondary/40 px-3.5 py-1 rounded-full backdrop-blur-xs">
                <span className="material-symbols-outlined text-secondary text-[16px]">
                  precision_manufacturing
                </span>
                <span className="font-body text-[11px] font-bold text-secondary uppercase tracking-widest">
                  Theta Controls &amp; Systems Private Limited
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08]">
                Theta Controls &amp; Systems
              </h1>

              <p className="font-display text-lg sm:text-2xl text-white font-semibold leading-snug">
                Reliable solutions for process monitoring, measurement and power control.
              </p>

              <p className="font-body text-xs sm:text-sm text-white/80 max-w-2xl leading-relaxed">
                Explore our range of industrial instrumentation, power control products, aerospace solutions and software services. We bring together measurement, monitoring, control and software capabilities to support diverse engineering and industrial requirements.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#solutions"
                  className="px-7 py-3 bg-secondary hover:bg-white hover:text-primary text-white font-body text-xs font-bold uppercase tracking-wider rounded-xs transition-colors shadow-lg cursor-pointer"
                >
                  Explore Our Solutions
                </a>
                <Link
                  to="/contact?company=Theta%20Controls%20and%20Systems%20Private%20Limited"
                  className="px-7 py-3 bg-white/10 hover:bg-white/20 text-white font-body text-xs font-bold uppercase tracking-wider rounded-xs border border-white/25 backdrop-blur-xs transition-colors cursor-pointer"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>

            {/* Hero Hardware Visual Showcase ("* Images" & Ref Image 1 Banner) */}
            <div className="lg:col-span-6 space-y-3">
              <div className="rounded-xs overflow-hidden border border-white/15 bg-black/40 shadow-2xl">
                <img
                  src={bannerHeroImg}
                  alt="Theta Controls & Systems Process Automation & Power Control Instrumentation"
                  className="w-full h-56 sm:h-72 object-cover object-center"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/products?product=paperless-recorders"
                  className="group relative rounded-xs overflow-hidden border border-white/15 bg-surface-container h-28 sm:h-32 block"
                >
                  <img
                    src={prSeriesImg}
                    alt="Paperless Recorders"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3 py-2">
                    <span className="font-body text-[11px] font-bold text-white block">
                      Paperless Recorders
                    </span>
                  </div>
                </Link>

                <Link
                  to="/products?product=pid-profile-controllers"
                  className="group relative rounded-xs overflow-hidden border border-white/15 bg-surface-container h-28 sm:h-32 block"
                >
                  <img
                    src={thplrSeriesImg}
                    alt="PID & Multi-Loop Process Controllers"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3 py-2">
                    <span className="font-body text-[11px] font-bold text-white block">
                      Process Control &amp; Aerospace
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: EXPLORE OUR PRODUCTS & SOLUTIONS (5 CORE CATEGORIES) */}
      {/* ========================================================================= */}
      <section
        id="solutions"
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-frame-margin py-16 sm:py-20 border-b border-outline-variant/15"
      >
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <span className="text-[11px] font-bold uppercase tracking-widest text-secondary block mb-2">
            Products &amp; Solutions
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-primary mb-3">
            Explore Our Products &amp; Solutions
          </h2>
          <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
            Discover our product portfolio and engineering capabilities across industrial automation, aerospace and software.
          </p>
        </div>

        {/* 2-Column Visual Category Grid (Cards 1-4) + Wide Featured Card (Card 5) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {primaryCards.map((item) => (
            <Link
              key={item.id}
              to={item.link}
              className="group bg-surface-container-lowest border border-outline-variant/25 hover:border-secondary rounded-xs shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <div className="h-56 sm:h-64 overflow-hidden bg-surface-container relative">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                    item.imageClassName || ''
                  }`}
                />
                <div className="absolute top-3 left-3 bg-primary/90 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-2xs backdrop-blur-xs">
                  {item.number}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <span className="font-body text-[11px] font-semibold text-secondary block mb-1">
                    {item.subtitleTag}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-primary group-hover:text-secondary transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body text-xs sm:text-sm font-semibold text-on-surface leading-relaxed mb-5">
                    {item.boldSummary}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 font-body text-xs font-bold text-secondary uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                  {item.linkText}
                </span>
              </div>
            </Link>
          ))}

          {/* Item 5: Software Solutions (Wide Horizontal Visual Card) */}
          <Link
            to={softwareCard.link}
            className="md:col-span-2 group bg-surface-container-lowest border border-outline-variant/25 hover:border-secondary rounded-xs shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col md:flex-row"
          >
            <div className="md:w-[44%] h-56 md:h-auto min-h-[240px] overflow-hidden bg-surface-container relative shrink-0">
              <img
                src={softwareCard.image}
                alt={softwareCard.imageAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-primary/90 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-2xs backdrop-blur-xs">
                {softwareCard.number}
              </div>
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-center flex-1">
              <span className="font-body text-[11px] font-semibold text-secondary block mb-1">
                {softwareCard.subtitleTag}
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-primary group-hover:text-secondary transition-colors mb-2">
                {softwareCard.title}
              </h3>
              <p className="font-body text-xs sm:text-sm font-semibold text-on-surface leading-relaxed mb-2">
                {softwareCard.boldSummary}
              </p>
              {softwareCard.extraDescription && (
                <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-6">
                  {softwareCard.extraDescription}
                </p>
              )}

              <span className="inline-flex items-center gap-1.5 font-body text-xs font-bold text-secondary uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                {softwareCard.linkText}
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: FIND THE RIGHT PRODUCT OR SOLUTION (CTA BANNER) */}
      {/* ========================================================================= */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-frame-margin py-16 sm:py-20">
        <div className="bg-gradient-to-br from-primary via-[#002244] to-[#00142e] text-white p-8 sm:p-12 lg:p-14 rounded-xs border border-outline-variant/20 shadow-xl max-w-5xl mx-auto text-center relative overflow-hidden">
          <div className="relative z-10">
            <span className="text-secondary text-[11px] font-bold uppercase tracking-widest block mb-2">
              Engineering Assistance
            </span>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
              Find the Right Product or Solution
            </h2>

            <p className="font-body text-xs sm:text-sm text-white/80 max-w-2xl mx-auto leading-relaxed mb-5">
              Every application has different requirements. Browse our product categories or connect with our team to discuss your engineering, instrumentation or software needs.
            </p>

            <p className="font-body text-xs sm:text-sm font-bold text-secondary max-w-xl mx-auto mb-2">
              Looking for a specific product or customised solution?
            </p>

            <p className="font-body text-xs sm:text-sm text-white/85 max-w-xl mx-auto mb-8">
              Contact our team for product information, technical details and assistance.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact?company=Theta%20Controls%20and%20Systems%20Private%20Limited"
                className="px-8 py-3 bg-secondary hover:bg-white hover:text-primary text-white font-body text-xs font-bold uppercase tracking-wider rounded-xs transition-colors shadow-xs cursor-pointer"
              >
                Contact Us
              </Link>
              <button
                type="button"
                onClick={() => setIsInfoModalOpen(true)}
                className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white font-body text-xs font-bold uppercase tracking-wider rounded-xs border border-white/25 backdrop-blur-xs transition-colors cursor-pointer"
              >
                Request Information
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SUB-COMPANY DETAILS CARD (AT END OF LANDING PAGE ABOVE GROUP FOOTER) */}
      {/* ========================================================================= */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-frame-margin pb-8">
        <div className="max-w-5xl mx-auto p-6 sm:p-8 bg-surface-container-lowest border border-outline-variant/25 rounded-xs shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start gap-5 flex-1">
            {/* Company Logo */}
            <div className="w-32 sm:w-36 h-20 rounded-xs bg-white border border-outline-variant/20 p-2.5 flex items-center justify-center shrink-0 shadow-2xs">
              <img
                src={thetaLogoCard}
                alt="Theta Controls & Systems Logo"
                className="w-full h-full object-contain"
              />
            </div>

            {/* Company Name, Description & Office Address */}
            <div className="space-y-2 font-body">
              <h3 className="font-display text-base sm:text-lg font-bold text-primary">
                Theta Controls and Systems Private Limited
              </h3>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Industrial recorders, power regulators, PID controllers, aerospace monitoring and software solutions.
              </p>
              <div className="flex items-start gap-2 text-xs text-on-surface-variant pt-1">
                <span className="material-symbols-outlined text-[16px] text-secondary shrink-0 mt-0.5">
                  location_on
                </span>
                <span className="leading-snug">
                  4TH Floor, Plot no 37, Devi House, CTS NO 1576, Shivaji Nagar, Pune, Maharashtra, 411005.
                </span>
              </div>
            </div>
          </div>

          {/* Direct Phone, Email & Contact CTA */}
          <div className="w-full md:w-auto pt-4 md:pt-0 md:pl-6 border-t md:border-t-0 md:border-l border-outline-variant/20 flex flex-col gap-2.5 shrink-0 font-body text-xs">
            <a
              href="tel:02029992652"
              className="flex items-center gap-2 font-bold text-sm text-primary hover:text-secondary transition-colors"
            >
              <span className="material-symbols-outlined text-[17px] text-secondary">call</span>
              <span>020-29992652</span>
            </a>
            <a
              href="mailto:webleads@thetacosys.com"
              onClick={(e) => handleSmartEmailClick('webleads@thetacosys.com', e)}
              className="flex items-center gap-2 font-mono text-secondary font-bold hover:underline cursor-pointer"
            >
              <span className="material-symbols-outlined text-[17px] text-secondary">mail</span>
              <span>webleads@thetacosys.com</span>
            </a>
            <Link
              to="/contact?company=Theta%20Controls%20and%20Systems%20Private%20Limited"
              className="mt-1 px-4 py-2 bg-secondary hover:bg-primary text-white text-[11px] font-bold uppercase tracking-wider rounded-xs transition-colors text-center shadow-2xs"
            >
              Contact Division
            </Link>
          </div>
        </div>
      </section>

      {/* In-Page Request Information Modal */}
      <ProductQuoteModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        productName="Theta Controls & Systems — Product & Technical Information"
        modalTitle="Request Information"
        icon="info"
        selectedCompany="Theta Controls and Systems Private Limited"
        targetEmail="webleads@thetacosys.com"
        defaultMessage="Looking for product information, technical details, and assistance regarding Theta Controls & Systems offerings."
        placeholderMessage="Tell us which product category or customised solution you need technical details for..."
        submitLabel="Send Request"
      />
    </div>
  );
};

export default IndustrialAutomation;
