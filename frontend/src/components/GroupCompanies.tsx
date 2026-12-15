import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { Reveal, RevealGroup, RevealItem } from './Reveal';

// Division Imagery matching each unit's engineering field
import controlsImg from '../assets/images/hero_PAut1.jpg';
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

interface MetricItem {
  label: string;
  value: string;
  icon: string;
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
  logo?: string;
  logoText?: string;
  link: string;
  tags: string[];
  metrics: MetricItem[];
}

const companies: GroupCompanyItem[] = [
  {
    id: 'theta-controls',
    badge: '01 / CONTROLS & DEFENCE',
    imageLabel: 'DEFENCE & IOT',
    name: 'Theta Controls Private Limited',
    tagline: 'Industrial Electronics, Defence & IoT',
    description:
      'Ruggedized tactical motor drives, ROV defence subsystems, IoT telemetry gateways, and precision digital inspection solutions.',
    icon: 'settings_suggest',
    image: defenceImg,
    logo: thetaControlsLogo,
    logoText: 'Est. 1981',
    link: '/defence-systems',
    tags: ['ROV Systems', 'IoT Gateways', 'Digital Microscopes'],
    metrics: [
      { label: 'Core Focus', value: 'Defence & Embedded IoT', icon: 'shield' },
      { label: 'Location', value: 'Pune, India', icon: 'location_on' },
    ],
  },
  {
    id: 'theta-networking',
    badge: '02 / NETWORKING',
    imageLabel: 'INDUSTRIAL NETWORKING',
    name: 'Theta Networking Solutions Private Limited',
    tagline: 'Industrial Ethernet Switches & Cybersecurity',
    description:
      'High-availability Hirschmann & Belden industrial switches, cellular routers, firewalls, and mission-critical substation networking.',
    icon: 'hub',
    image: networkingImg,
    logo: thetaNetworkingLogo,
    logoText: 'Belden & Hirschmann',
    link: '/industrial-networking',
    tags: ['Managed Switches', 'Substation Ethernet', 'VPN Firewalls'],
    metrics: [
      { label: 'Core Expertise', value: 'Industrial Networking', icon: 'lan' },
      { label: 'Location', value: 'Pune, India', icon: 'location_on' },
    ],
  },
  {
    id: 'theta-controls-systems',
    badge: '03 / INDUSTRIAL CONTROLS',
    imageLabel: 'CONTROLS & INSTRUMENTATION',
    name: 'Theta Controls and Systems Private Limited',
    tagline: 'Industrial Automation & Process Controls',
    description:
      'Industrial recorders, power regulators, PID controllers, aerospace monitoring and software solutions.',
    icon: 'domain',
    image: controlsImg,
    logo: thetaControlsSystemsLogo,
    logoText: 'THETA Controls & Systems',
    link: '/industrial-automation',
    tags: ['Paperless Recorders', 'Power Regulators', 'PID Controllers', 'Aerospace', 'Software Solutions'],
    metrics: [
      { label: 'Core Expertise', value: 'Instrumentation & Process Control', icon: 'precision_manufacturing' },
      { label: 'Location', value: 'Pune, India', icon: 'location_on' },
    ],
  },
  {
    id: 'kontrelek-instruments',
    badge: '04 / INSTRUMENTATION',
    imageLabel: 'PROCESS INSTRUMENTS',
    name: 'Kontrelek Instruments',
    tagline: 'Precision Instrumentation & Field Monitoring',
    description:
      'High-reliability industrial process instrumentation, field sensors, and control panel accessories engineered for continuous plant operation.',
    icon: 'speed',
    image: iotImg,
    logo: kontrelekLogo,
    logoText: 'Kontrelek Instruments',
    link: '/products',
    tags: ['Process Instruments', 'Field Sensors', 'Panel Accessories'],
    metrics: [
      { label: 'Core Expertise', value: 'Process Instrumentation', icon: 'sensors' },
      { label: 'Location', value: 'Pune, India', icon: 'location_on' },
    ],
  },
  {
    id: 'theta-measurement-control',
    badge: '05 / TEST & MEASUREMENT',
    imageLabel: 'TEST & AUTOMATION',
    name: 'Theta Measurement and Control Solutions Private Limited',
    tagline: 'Turnkey Integration & Automated Test Equipment',
    description:
      'National Instruments Silver Alliance Partner delivering high-speed DAQ rigs, PXI instrumentation, and automated End-of-Line (EOL) testers.',
    icon: 'precision_manufacturing',
    image: testImg,
    logo: tmcsLogo,
    logoText: 'NI Silver Alliance Partner',
    link: '/system-integration',
    tags: ['NI Silver Alliance', 'LabVIEW DAQ', 'EOL Testers'],
    metrics: [
      { label: 'Alliance', value: 'NI Silver Partner', icon: 'workspace_premium' },
      { label: 'Location', value: 'Pune, India', icon: 'location_on' },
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
                {/* Card Media Header: Related Image Banner + Logo Badge + Division Badge */}
                <div className="relative h-44 w-full overflow-hidden bg-surface-container-low shrink-0">
                  <img
                    src={company.image}
                    alt={company.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                  {/* Division Number Badge (Top-Left) */}
                  <span className="absolute top-3 left-3 bg-primary/90 text-white backdrop-blur-xs text-[10px] font-bold font-body uppercase tracking-wider px-2 py-0.5 rounded-xs shadow-xs">
                    {company.badge}
                  </span>

                  {/* Brand Logo / Trust Badge (Top-Right) */}
                  <div className="absolute top-3 right-3 flex items-center">
                    {company.logo ? (
                      <div className="bg-white/95 backdrop-blur-xs px-2 py-1 rounded-xs shadow-xs flex items-center border border-white/20">
                        <img
                          src={company.logo}
                          alt={`${company.name} Logo`}
                          className="h-4 max-w-[110px] w-auto object-contain"
                        />
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-1 bg-secondary/90 text-white backdrop-blur-xs text-[9px] font-bold px-2 py-0.5 rounded-xs uppercase tracking-wider shadow-xs">
                        <span className="material-symbols-outlined text-[11px]">verified</span>
                        {company.logoText}
                      </span>
                    )}
                  </div>

                  {/* Bottom Bar on Image: Floating Icon Badge & Category Label */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xs bg-secondary text-white flex items-center justify-center shadow-md border border-white/20 group-hover:bg-primary group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 pointer-events-auto">
                        <span className="material-symbols-outlined text-[18px]">{company.icon}</span>
                      </div>
                      <span className="font-body text-[10px] font-bold text-white/95 uppercase tracking-widest drop-shadow-sm truncate">
                        {company.imageLabel}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    {/* Company Name */}
                    <h3 className="font-display text-base sm:text-lg font-bold text-primary group-hover:text-secondary transition-colors mb-1 leading-snug">
                      {company.name}
                    </h3>

                    {/* Sub-tagline */}
                    <p className="font-body text-[11px] font-semibold text-secondary mb-2.5 tracking-wide line-clamp-1">
                      {company.tagline}
                    </p>

                    {/* Short Description */}
                    <p className="font-body text-xs text-on-surface-variant leading-relaxed mb-4 line-clamp-2">
                      {company.description}
                    </p>

                    {/* Key Capability Metric Chips */}
                    <div className="grid grid-cols-2 gap-1.5 mb-3.5 pt-3 border-t border-outline-variant/15">
                      {company.metrics.map((metric, idx) => (
                        <div
                          key={idx}
                          className="bg-surface-container-low/70 border border-outline-variant/10 p-1.5 rounded-xs flex items-center gap-1.5"
                        >
                          <span className="material-symbols-outlined text-secondary text-[14px] shrink-0">
                            {metric.icon}
                          </span>
                          <div className="overflow-hidden min-w-0">
                            <span className="font-body text-[8px] text-outline uppercase tracking-wider block">
                              {metric.label}
                            </span>
                            <span className="font-body text-[10px] font-bold text-primary truncate block">
                              {metric.value}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Interactive Capability Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {company.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="inline-block bg-surface-container-low text-on-surface text-[9px] font-medium px-1.5 py-0.5 rounded-xs border border-outline-variant/10 group-hover:border-secondary/30 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Link with Arrow */}
                  <div className="pt-3 border-t border-outline-variant/15 flex items-center justify-between text-[11px] font-bold text-secondary tracking-wider uppercase group-hover:text-primary transition-colors">
                    <span>Explore Division</span>
                    <span className="material-symbols-outlined text-[14px] transition-transform duration-300 group-hover:translate-x-1.5">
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
