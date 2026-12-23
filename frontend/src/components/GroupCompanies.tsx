import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { Reveal, RevealGroup, RevealItem } from './Reveal';

// Division Imagery matching each unit's engineering field
import controlsImg from '../assets/images/tcspl/tcspl_banner.png';
import defenceImg from '../assets/images/hero_DS1.jpg';
import networkingImg from '../assets/images/hero_INet1.jpg';
import iotImg from '../assets/images/hero_IoT1.jpg';
import testImg from '../assets/images/hero_split_electronics.jpg';

// Official Sub-Company Logos from Google Drive
import thetaControlsLogo from '../assets/images/companies/theta_controls_pvt_ltd.jpg';
import thetaNetworkingLogo from '../assets/images/companies/theta_networking_solutions.jpg';
import thetaControlsSystemsLogo from '../assets/images/companies/theta_controls_systems.jpg';
import kontrelekLogo from '../assets/images/companies/kontrelek_instruments.jpg';
import tmcsLogo from '../assets/images/companies/tmcs_logo.jpg';

// Principal Logos for Partner Brands Badge Experiment (Card 2)
import hirschmannLogo from '../assets/images/principals/hirschmann.png';
import beldenLogo from '../assets/images/principals/belden.png';

interface MetricItem {
  label: string;
  value: string;
  icon: string;
}

interface PartnerLogoItem {
  name: string;
  src: string;
}

interface GroupCompanyItem {
  id: string;
  badge: string;
  imageLabel: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  image: string;
  imageContain?: boolean;
  logo?: string;
  logoText?: string;
  link: string;
  tags: string[];
  partnerLogos?: PartnerLogoItem[];
  metrics: MetricItem[];
}

const companies: GroupCompanyItem[] = [
  {
    id: 'theta-controls',
    badge: '01 / CONTROLS & DEFENCE',
    imageLabel: 'DEFENCE & IOT',
    name: 'Theta Controls Pvt Ltd',
    tagline: 'Industrial & Defence Electronics, IoT',
    description:
      'Design and Manufacturing a range of Embedded and Power Electronics products, for Defence as well as Industry. We are ToT partners of ROV-Daksh. We also offer custom IoT solutions.',
    icon: 'settings_suggest',
    image: defenceImg,
    logo: thetaControlsLogo,
    logoText: 'Est. 1981',
    link: '/defence-systems',
    tags: ['Defence', 'ROV systems', 'IoT solutions'],
    metrics: [
      { label: 'CORE EXPERTISE', value: 'Embedded and Power Electronics', icon: 'shield' },
    ],
  },
  {
    id: 'theta-networking',
    badge: '02 / NETWORKING',
    imageLabel: 'INDUSTRIAL NETWORKING',
    name: 'Theta Networking Solutions Pvt Ltd',
    tagline: 'Industrial Networking Solutions',
    description:
      'Complete Solutions for High-Availability Hirschmann and Belden L2-L3 Switches, Cellular Routers, Firewalls, for mission Critical Networks.',
    icon: 'hub',
    image: networkingImg,
    logo: thetaNetworkingLogo,
    logoText: 'Belden & Hirschmann',
    link: '/industrial-networking',
    tags: ['DIN Rail', 'Rack Mount', 'Substation', 'IP67'],
    partnerLogos: [
      { name: 'Hirschmann', src: hirschmannLogo },
      { name: 'Belden', src: beldenLogo },
    ],
    metrics: [
      { label: 'CORE EXPERTISE', value: 'Industrial Networking', icon: 'lan' },
    ],
  },
  {
    id: 'theta-controls-systems',
    badge: '',
    imageLabel: '',
    name: 'Theta Controls & Systems Pvt Ltd',
    tagline: 'Process Monitoring, Measurement & Control',
    description:
      'End-to-end industrial automation and testing solutions built for demanding environments. Backed by an experienced engineering team for product selection, installation, and ongoing service support.',
    icon: 'domain',
    image: controlsImg,
    imageContain: true,
    logo: thetaControlsSystemsLogo,
    logoText: 'THETA Company Logo',
    link: '/industrial-automation',
    tags: ['Paperless Recorders', 'Power Regulators', 'PID Controllers', 'Aerospace', 'Testing Solutions'],
    metrics: [
      { label: 'CORE EXPERTISE', value: 'Application Engineering & Field Support', icon: 'support_agent' },
    ],
  },
  {
    id: 'theta-measurement-control',
    badge: '04 / TEST & MEASUREMENT',
    imageLabel: 'TEST & AUTOMATION',
    name: 'Theta Measurement & Control Solutions Pvt Ltd',
    tagline: 'Turnkey Integration and Automatic Test Equipment',
    description:
      'National Instruments Silver Alliance Partner, delivering Automated Test Equipment (End of line Testers), High speed DAQ, and custom solutions.',
    icon: 'precision_manufacturing',
    image: testImg,
    logo: tmcsLogo,
    logoText: 'NI Silver Alliance Partner',
    link: '/system-integration',
    tags: ['ATE / EOL testers', 'High Speed DAQ', 'LabView'],
    metrics: [
      { label: 'CORE EXPERTISE', value: 'High speed Instrumentation and Control', icon: 'workspace_premium' },
    ],
  },
  {
    id: 'kontrelek-instruments',
    badge: '05 / INSTRUMENTATION',
    imageLabel: 'PROCESS INSTRUMENTS',
    name: 'Kontrelek Instruments',
    tagline: 'Precision Instrumentation & Field Monitoring',
    description:
      'Highly versatile Portable Digital Microscopes, with a wide range of resolution, lighting, and working distance.',
    icon: 'speed',
    image: iotImg,
    logo: kontrelekLogo,
    logoText: 'Kontrelek Instruments',
    link: '/products',
    tags: ['Microscopes', 'Mounting accessories', 'Software'],
    metrics: [
      { label: 'CORE EXPERTISE', value: 'Vision', icon: 'sensors' },
    ],
  },
];

/**
 * GroupCompanies component presenting the 5 official THETA Group operating companies
 * in the exact approved corporate sequence.
 */
export const GroupCompanies: FC = () => {
  return (
    <section
      id="group-companies"
      className="bg-surface-container/50 border-y border-outline-variant/15 py-16 sm:py-20 lg:py-24 relative z-10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-frame-margin">

        {/* Section Header with Reveal */}
        <Reveal>
          <div className="w-full mb-12 sm:mb-16 text-center max-w-3xl mx-auto">
            <span className="font-body text-[11px] sm:text-xs font-semibold text-secondary tracking-[0.35em] mb-3 sm:mb-4 uppercase block select-none">
              Corporate Ecosystem
            </span>
            <h2 className="font-display text-[26px] sm:text-[36px] lg:text-[42px] font-semibold text-primary mb-4 sm:mb-5 leading-tight select-none transition-all duration-300 hover:text-secondary cursor-default">
              Group Companies
            </h2>
            <p className="font-body text-xs sm:text-sm lg:text-base text-on-surface-variant leading-relaxed">
              Five specialized operating companies under the THETA Group, delivering
              integrated solutions from industrial controls and networking to defence and automated testing.
            </p>
          </div>
        </Reveal>

        {/* 5 Companies Balanced Grid (3 on row 1, 2 centered on row 2 on desktop) */}
        <RevealGroup className="flex flex-wrap justify-center gap-6">
          {companies.map((company) => (
            <RevealItem
              key={company.id}
              className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex"
            >
              <Link
                to={company.link}
                className="flex flex-col w-full h-full bg-surface-container-lowest border border-outline-variant/20 hover:border-secondary rounded-xs overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 group cursor-pointer text-left decoration-none"
              >
                {/* Card Media Header: Related Image Banner + Logo Badge */}
                <div
                  className="relative h-44 w-full overflow-hidden bg-surface-container-low shrink-0"
                  style={
                    company.imageContain
                      ? {
                          background:
                            'radial-gradient(ellipse at center, #dfebf5 0%, #cfe2f0 58%, #c6dceb 100%)',
                        }
                      : undefined
                  }
                >
                  <img
                    src={company.image}
                    alt={company.name}
                    className={`w-full h-full group-hover:scale-105 transition-transform duration-500 ease-out ${
                      company.imageContain ? 'object-contain' : 'object-cover'
                    }`}
                    style={
                      company.imageContain
                        ? {
                            maskImage:
                              'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
                            WebkitMaskImage:
                              'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
                          }
                        : undefined
                    }
                  />
                  {!company.imageContain && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                  )}

                  {/* Brand Logo / Trust Badge (Top-Right) */}
                  <div className="absolute top-3 right-3 flex items-center">
                    {company.logo ? (
                      <div className="rounded-xs overflow-hidden shadow-md flex items-center justify-center">
                        <img
                          src={company.logo}
                          alt={`${company.name} Logo`}
                          className="max-h-7 max-w-[155px] w-auto h-auto object-contain block"
                        />
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-1 bg-secondary/90 text-white backdrop-blur-xs text-[10px] font-bold px-2 py-0.5 rounded-xs uppercase tracking-wider shadow-xs">
                        <span className="material-symbols-outlined text-[12px]">verified</span>
                        {company.logoText}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-5 flex-grow flex flex-col justify-between w-full">
                  <div className="w-full">
                    {/* Company Name */}
                    <h3 className="font-display text-base sm:text-lg font-bold text-primary group-hover:text-secondary transition-colors mb-1 leading-snug">
                      {company.name}
                    </h3>

                    {/* Sub-tagline */}
                    <p className="font-body text-xs font-semibold text-secondary mb-2.5 tracking-wide line-clamp-1">
                      {company.tagline}
                    </p>

                    {/* Short Description */}
                    <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-4">
                      {company.description}
                    </p>

                    {/* Key Capability Metric Chips */}
                    <div className="w-full flex flex-col gap-2 mb-3.5 pt-3 border-t border-outline-variant/15">
                      {company.metrics.map((metric, idx) => (
                        <div
                          key={idx}
                          className="w-full bg-surface-container-low/70 border border-outline-variant/10 p-2.5 rounded-xs flex items-center gap-2"
                        >
                          <span className="material-symbols-outlined text-secondary text-[17px] shrink-0">
                            {metric.icon}
                          </span>
                          <div className="min-w-0 flex-1">
                            <span className="font-body text-[10px] text-outline uppercase tracking-wider block">
                              {metric.label}
                            </span>
                            <span className="font-body text-xs font-bold text-primary leading-snug block">
                              {metric.value}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Interactive Capability Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {company.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="inline-block bg-surface-container-low text-on-surface text-[11px] font-medium px-2 py-0.5 rounded-xs border border-outline-variant/10 group-hover:border-secondary/30 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Small Partner Company Logos (Currently enabled on Theta Networking Solutions card) */}
                    {company.partnerLogos && company.partnerLogos.length > 0 && (
                      <div className="mb-4 pt-3 border-t border-outline-variant/15">
                        <span className="font-body text-[10px] text-outline uppercase tracking-wider block mb-2">
                          Partner Brands
                        </span>
                        <div className="flex flex-wrap items-center gap-2.5">
                          {company.partnerLogos.map((partner) => (
                            <div
                              key={partner.name}
                              className="bg-white border border-outline-variant/20 rounded-xs px-2.5 py-1.5 h-8 flex items-center justify-center shadow-2xs"
                            >
                              <img
                                src={partner.src}
                                alt={partner.name}
                                className="max-h-5 max-w-[92px] w-auto object-contain"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Bottom Action Link with Arrow */}
                  <div className="pt-3 border-t border-outline-variant/15 flex items-center justify-between text-xs font-bold text-secondary tracking-wider uppercase group-hover:text-primary transition-colors">
                    <span>Explore Division</span>
                    <span className="material-symbols-outlined text-[15px] transition-transform duration-300 group-hover:translate-x-1.5">
                      arrow_forward
                    </span>
                  </div>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

      </div>
    </section>
  );
};

export default GroupCompanies;
