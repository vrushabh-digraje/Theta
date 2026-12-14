import type { FC } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoImg from '../assets/images/theta_logo.png';
import thetaControlsSystemsLogo from '../assets/images/recorders/theta_logo_card.png';
import { Reveal } from './Reveal';
import { handleSmartEmailClick } from '../utils/email';

interface FooterProductLink {
  label: string;
  to: string;
}

interface SubGroupFooterProfile {
  key: string;
  companyName: string;
  shortLabel: string;
  logo?: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  badges: string[];
  products: FooterProductLink[];
}

const DEFAULT_FOOTER_PRODUCTS: FooterProductLink[] = [
  { label: 'Industrial Switches & Routers', to: '/products?product=industrial-switches' },
  { label: 'PID & Power Controllers', to: '/products?product=power-controllers' },
  { label: 'Paperless Recorders', to: '/products?product=paperless-recorders' },
  { label: 'ROV – Defence Robotics', to: '/products?product=rov' },
  { label: 'IoT Gateways & Wireless Sensors', to: '/products?product=tibbo-tps' },
];

const SUB_GROUP_FOOTER_PROFILES: Record<string, SubGroupFooterProfile> = {
  'theta-controls-systems': {
    key: 'theta-controls-systems',
    companyName: 'Theta Controls and Systems Private Limited',
    shortLabel: 'Theta Controls & Systems',
    logo: thetaControlsSystemsLogo,
    description:
      'Industrial automation, paperless recorders, thyristor power controllers, PID regulators, aerospace pyrometry, and process instrumentation.',
    address: '4TH Floor, Plot no 37, Devi House, CTS NO 1576, Shivaji Nagar, Pune, Maharashtra, 411005.',
    phone: '+91-20 66 268 600',
    email: 'webleads@thetacosys.com',
    badges: ['Process Automation', 'Paperless Recorders'],
    products: [
      { label: 'Paperless Recorders', to: '/products?product=paperless-recorders' },
      { label: 'BrainChild PR Series', to: '/products/paperless-recorders/pr-series' },
      { label: 'TH-PLR Series', to: '/products/paperless-recorders/th-plr-series' },
      { label: 'Aerospace PR 2.0', to: '/products/paperless-recorders/aerospace-pr-2-0' },
      { label: 'Power Controllers', to: '/products?product=power-controllers' },
      { label: 'PID / Profile Controllers', to: '/products?product=pid-profile-controllers' },
      { label: 'Sensors & Panel Accessories', to: '/products?product=sensors-panel-accessories' },
      { label: 'Electronic / Regenerative Loads', to: '/products?product=electronic-regenerative-loads' },
    ],
  },
  'theta-networking': {
    key: 'theta-networking',
    companyName: 'Theta Networking Solutions Private Limited',
    shortLabel: 'Theta Networking Solutions',
    description:
      'High-availability industrial Ethernet switches, substation networking, cellular routers, firewalls, and rugged Belden/Hirschmann connectivity.',
    address: 'Unit 4, Electronic Estate, Pune - Satara Road, Pune - 411009, Maharashtra, India.',
    phone: '+91-20 66 268 600',
    email: 'webleads@thetanetworking.in',
    badges: ['Industrial Networking', 'Hirschmann & Belden'],
    products: [
      { label: 'Industrial Switches & Routers', to: '/products?product=industrial-switches' },
      { label: 'Networking Solutions Overview', to: '/industrial-networking' },
      { label: 'All Products Catalog (11)', to: '/products' },
    ],
  },
  'theta-controls': {
    key: 'theta-controls',
    companyName: 'Theta Controls Private Limited',
    shortLabel: 'Theta Controls Pvt. Ltd.',
    description:
      'Mission-critical defence electronics, ROV robotics drives, embedded Linux/IoT telemetry controllers, and Dino-Lite digital microscopy.',
    address: 'Unit 1, Electronic Estate, Pune - Satara Road, Pune - 411009, Maharashtra, India.',
    phone: '+91-20 66 268 600',
    email: 'webleads@thetacontrols.com',
    badges: ['CRISIL MSME 2B', 'Est. 1981'],
    products: [
      { label: 'ROV – Remote Operated Vehicles', to: '/products?product=rov' },
      { label: 'Tibbo Project System (TPS)', to: '/products?product=tibbo-tps' },
      { label: 'Linux chip SP7021 & Board', to: '/products?product=sp7021-linux-board' },
      { label: 'Serial to Ethernet Controller', to: '/products?product=serial-ethernet-controller' },
      { label: 'Digital Microscopes', to: '/products?product=digital-microscopes' },
    ],
  },
  'theta-measurement-control': {
    key: 'theta-measurement-control',
    companyName: 'Theta Measurement and Control Solutions Private Limited',
    shortLabel: 'Theta Measurement & Control',
    description:
      'NI Alliance turnkey automated test equipment (ATE/EOL), PXI instrumentation, high-speed data acquisition (DAQ), and control panel engineering.',
    address: 'AR Bhat Bhavan, MCCIA Building, Tilak Road, Pune – 411002, Maharashtra, India.',
    phone: '+91-20 66 268 600',
    email: 'Sales@tmcs.in',
    badges: ['NI Alliance Partner', 'Turnkey ATE & DAQ'],
    products: [
      { label: 'Test Solutions', to: '/solutions?solution=test-solutions' },
      { label: 'Data Acquisition Systems (DAQ)', to: '/solutions?solution=daq-systems' },
      { label: 'Control Panel Engineering Services', to: '/solutions?solution=control-panel-engineering' },
      { label: 'Automated Test Equipment (EOL)', to: '/solutions?solution=automated-test-equipment-eol' },
    ],
  },
};

const resolveSubGroupFromLocation = (
  pathname: string,
  search: string
): SubGroupFooterProfile | null => {
  const params = new URLSearchParams(search);
  const productParam = params.get('product');
  const solutionParam = params.get('solution');

  // Product query parameters on /products
  if (productParam) {
    if (
      [
        'paperless-recorders',
        'power-controllers',
        'pid-profile-controllers',
        'sensors-panel-accessories',
        'electronic-regenerative-loads',
      ].includes(productParam)
    ) {
      return SUB_GROUP_FOOTER_PROFILES['theta-controls-systems'];
    }
    if (productParam === 'industrial-switches') {
      return SUB_GROUP_FOOTER_PROFILES['theta-networking'];
    }
    if (
      ['rov', 'tibbo-tps', 'sp7021-linux-board', 'serial-ethernet-controller', 'digital-microscopes'].includes(
        productParam
      )
    ) {
      return SUB_GROUP_FOOTER_PROFILES['theta-controls'];
    }
  }

  // Solutions query parameters or /solutions route
  if (solutionParam || pathname.startsWith('/solutions') || pathname.startsWith('/system-integration')) {
    return SUB_GROUP_FOOTER_PROFILES['theta-measurement-control'];
  }

  // Specific recorder detail routes
  if (pathname.startsWith('/products/paperless-recorders') || pathname.startsWith('/industrial-automation')) {
    return SUB_GROUP_FOOTER_PROFILES['theta-controls-systems'];
  }

  // Group division landing routes
  if (pathname.startsWith('/industrial-networking')) {
    return SUB_GROUP_FOOTER_PROFILES['theta-networking'];
  }
  if (
    pathname.startsWith('/defence-systems') ||
    pathname.startsWith('/iot-components') ||
    pathname.startsWith('/digital-microscopes')
  ) {
    return SUB_GROUP_FOOTER_PROFILES['theta-controls'];
  }

  return null;
};

/**
 * Enterprise B2B Footer component matching THETA Controls' technical branding.
 * Dynamically adapts company details, sub-group related products, and Contact link
 * based on the active product or sub-group page.
 */
export const Footer: FC = () => {
  const location = useLocation();
  const activeProfile = resolveSubGroupFromLocation(location.pathname, location.search);

  const companyDescription = activeProfile
    ? activeProfile.description
    : 'CRISIL-rated (MSME 2B), IIT-led engineering partner specializing in industrial automation, defence electronics, and IoT networking systems since 1981.';
  const companyAddress = activeProfile
    ? activeProfile.address
    : '1, Electronic Estate, Pune - Satara Road, Pune - 411009, Maharashtra, India';
  const companyPhone = activeProfile ? activeProfile.phone : '+91-20 66 268 600';
  const companyEmail = activeProfile ? activeProfile.email : 'info@thetacontrols.com';
  const badges = activeProfile ? activeProfile.badges : ['CRISIL MSME 2B', '7,600 sq.ft Facility'];
  const productLinks = activeProfile ? activeProfile.products : DEFAULT_FOOTER_PRODUCTS;
  const contactUrl = activeProfile
    ? `/contact?company=${encodeURIComponent(activeProfile.companyName)}`
    : '/contact';
  const activeLogo = activeProfile?.logo || logoImg;
  const activeLogoAlt = activeProfile ? activeProfile.companyName : 'Theta Controls Logo';

  return (
    <footer className="w-full mt-20 border-t border-outline-variant/20 bg-surface-container-lowest text-on-surface">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-frame-margin pt-14 pb-10">
        
        {/* Main 4-Column Grid with Reveal */}
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-outline-variant/15">
          
          {/* Column 1: Brand & Priority Direct Contact (Cols 1 to 4) */}
          <div className="lg:col-span-4 flex flex-col pr-2">
            <Link to="/" className="inline-block mb-4 select-none">
              <img 
                src={activeLogo} 
                alt={activeLogoAlt} 
                className={`${activeProfile?.logo ? 'h-12' : 'h-10'} w-auto object-contain`} 
              />
            </Link>

            {activeProfile && (
              <div className="mb-2.5">
                <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-secondary bg-secondary/10 px-2 py-0.5 rounded-2xs mb-1">
                  Group Division
                </span>
                <h4 className="font-display text-sm sm:text-base font-bold text-primary leading-snug">
                  {activeProfile.companyName}
                </h4>
              </div>
            )}

            {/* Concise writeup with improved readability */}
            <p className="font-body text-sm text-on-surface-variant leading-relaxed mb-5">
              {companyDescription}
            </p>

            {/* Contact Details (Dynamic per active sub-group or Pune HQ default) */}
            <div className="space-y-3 font-body text-sm text-on-surface-variant mb-6">
              <div className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[20px] text-secondary shrink-0 mt-0.5">location_on</span>
                <span className="leading-snug">{companyAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[20px] text-secondary shrink-0">call</span>
                <a 
                  href="tel:+912066268600" 
                  className="font-bold text-base text-primary hover:text-secondary transition-colors"
                  title="Call Pune HQ"
                >
                  {companyPhone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[20px] text-secondary shrink-0">mail</span>
                <a 
                  href={`mailto:${companyEmail}`} 
                  onClick={(e) => handleSmartEmailClick(companyEmail, e)}
                  className="font-semibold text-sm text-primary hover:text-secondary transition-colors cursor-pointer"
                  title={`Email ${activeProfile ? activeProfile.companyName : 'Theta Controls'}`}
                >
                  {companyEmail}
                </a>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2">
              {badges.map((badge) => (
                <span
                  key={badge}
                  className="bg-surface-container-low text-secondary text-[11px] font-bold px-2.5 py-1 rounded-xs uppercase tracking-wider border border-outline-variant/20"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Column 2: Products & Solutions (Cols 5 to 7 - Sub-Company Related Products) */}
          <div className="lg:col-span-3">
            <span className="font-body text-sm sm:text-[15px] font-bold text-primary tracking-wider uppercase block mb-4">
              {activeProfile ? `${activeProfile.shortLabel} Products` : 'Products & Solutions'}
            </span>
            <ul className="space-y-3 font-body text-sm text-on-surface-variant">
              <li>
                <Link to="/products" className="text-secondary font-bold text-sm hover:underline flex items-center gap-1.5">
                  <span>All Products Catalog (11)</span>
                  <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="text-secondary font-bold text-sm hover:underline flex items-center gap-1.5 pb-1.5 border-b border-outline-variant/15 mb-2.5">
                  <span>Turnkey Solutions (4)</span>
                  <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                </Link>
              </li>
              {productLinks.map((item) => (
                <li key={item.to + item.label}>
                  <Link to={item.to} className="hover:text-secondary transition-colors block text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Group Companies (Cols 8 to 10 - Readable Navigation) */}
          <div className="lg:col-span-3">
            <span className="font-body text-sm sm:text-[15px] font-bold text-primary tracking-wider uppercase block mb-4">
              Group Companies
            </span>
            <ul className="space-y-3 font-body text-sm text-on-surface-variant">
              <li>
                <Link to="/defence-systems" className="hover:text-secondary transition-colors block text-sm leading-snug">
                  Theta Controls Private Limited
                </Link>
              </li>
              <li>
                <Link to="/industrial-networking" className="hover:text-secondary transition-colors block text-sm leading-snug">
                  Theta Networking Solutions Private Limited
                </Link>
              </li>
              <li>
                <Link to="/industrial-automation" className="hover:text-secondary transition-colors block text-sm leading-snug">
                  Theta Controls and Systems Private Limited
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-secondary transition-colors block text-sm leading-snug">
                  Kontrelek Instruments
                </Link>
              </li>
              <li>
                <Link to="/system-integration" className="hover:text-secondary transition-colors block text-sm leading-snug">
                  Theta Measurement and Control Solutions Private Limited
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Navigation & Media (Cols 11 to 12 - Readable Navigation) */}
          <div className="lg:col-span-2">
            <span className="font-body text-sm sm:text-[15px] font-bold text-primary tracking-wider uppercase block mb-4">
              Company & Media
            </span>
            <ul className="space-y-3 font-body text-sm text-on-surface-variant">
              <li>
                <Link to="/#who-we-are" className="hover:text-secondary transition-colors block text-sm">
                  About THETA
                </Link>
              </li>
              <li>
                <Link to="/defence-systems" className="hover:text-secondary transition-colors block text-sm">
                  Defence Projects
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-secondary transition-colors block text-sm">
                  News & Press
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-secondary transition-colors block text-sm">
                  Careers (75+ Engineers)
                </Link>
              </li>
              <li>
                <Link to={contactUrl} className="text-secondary font-bold hover:underline block text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Reveal>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-outline font-body text-xs">
          <p className="select-none text-center sm:text-left">
            © 2026 THETA CONTROLS & SYSTEMS PVT. LTD. ALL RIGHTS RESERVED.
          </p>

          <div className="flex items-center gap-6">
            <Link to="/contact" className="hover:text-secondary transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-secondary transition-colors">
              Terms of Service
            </Link>
            <Link to="/admin" className="hover:text-secondary transition-colors font-medium">
              CMS Portal
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
