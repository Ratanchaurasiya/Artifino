import { stripAppBase } from '../utils/asset-url';

export const APP_ROUTES = [
  '/',
  '/about',
  '/project-overview',
  '/highlights',
  '/sample-house',
  '/floor-plans',
  '/amenities',
  '/location',
  '/gallery',
  '/videos',
  '/contact',
  '/book-site-visit',
  '/privacy-policy',
  '/terms-and-conditions',
  '/logs',
];

export const ROUTE_TITLES = {
  '/': 'ARTEFINO | THALTEJ by SHELADIA PUSHP — 4 BHK Artistic Homes · 11 Storeys · 165 Residences',
  '/about': 'About Us — SHELADIA | PUSHP & RGB Philosophy | ARTEFINO | THALTEJ',
  '/project-overview': 'Project Overview — 11 Storeys, 165 4 BHK Residences | ARTEFINO | THALTEJ',
  '/highlights': 'Project Highlights & 12 Signature Features | ARTEFINO | THALTEJ',
  '/sample-house': 'Sample House Tours (Furnished & Naked) | ARTEFINO | THALTEJ',
  '/floor-plans': 'Floor Plans & 11 Premium Specifications | ARTEFINO | THALTEJ',
  '/amenities': '43,200 Sq. Ft. Podium & 40+ Amenities | ARTEFINO | THALTEJ',
  '/location': 'Location & Connectivity — Thaltej, Ahmedabad | ARTEFINO | THALTEJ',
  '/gallery': 'Architectural Renders, Podium & Clubhouse Gallery | ARTEFINO | THALTEJ',
  '/videos': 'Walkthrough Videos & Location Film | ARTEFINO | THALTEJ',
  '/contact': 'Contact Us & Project Desk | ARTEFINO | THALTEJ',
  '/book-site-visit': 'Book a Private Site Visit | ARTEFINO | THALTEJ',
  '/privacy-policy': 'Privacy Policy | ARTEFINO | THALTEJ',
  '/terms-and-conditions': 'Terms & Conditions | ARTEFINO | THALTEJ',
  '/logs': 'Enquiry & Site Visit Logs | ARTEFINO | THALTEJ',
  '/404': 'Page Not Found (404) | ARTEFINO | THALTEJ',
};

export const ROUTE_DESCRIPTIONS = {
  '/': 'ARTEFINO | THALTEJ by SHELADIA | PUSHP — 11-storey 4 BHK Artistic Homes (Blocks A–I) limited to 165 exclusive residences. 43,200 sq. ft. podium living, 40+ club-class amenities, just 2 homes per floor, 350 ft. open space, 3 car parks, only 1 km from Palladium Mall.',
  '/about': 'A Project by SHELADIA | PUSHP guided by the RGB philosophy (Reliable, Graceful, Balanced). Explore our developer legacy, consultants including The Diagram Architects, and homebuyer FAQs.',
  '/project-overview': 'Explore the ARTEFINO | THALTEJ master vision: 1,18,935 sq. ft. land parcel, 11 storeys across Blocks A to I, 165 exclusive 4 BHK homes, 2 homes per floor, 350 ft. tower separation, and 3 dedicated car parks.',
  '/highlights': 'Discover ARTEFINO | THALTEJ core highlights: 43,200 sq. ft. podium, 40+ amenities, 350 ft. open space, soft water supply, high-speed elevators, and 12 verified community advantages.',
  '/sample-house': 'Experience the Furnished Sample House and 4000 Sq. Ft. Naked Sample House tours of ARTEFINO | THALTEJ — 2 living areas, 4 master bedrooms, and 21\'7" × 5\' large balcony option.',
  '/floor-plans': 'Inspect verified 4 BHK Unit Plans (Type A Blocks B–H, Type B Block A, Type C Block I), First Floor Podium, Typical Floor, Ground Floor, Basement Parking plans, and 11 premium engineering specifications.',
  '/amenities': '43,200 Sq. Ft. of elevated podium lifestyle with 40+ club-class experiences including Private Theatre, Banquet Hall, Heated Pool, Spa, Gym, Indoor Games, Co-Working Lounge & Box Cricket.',
  '/location': 'Located along Artefino Road near Zydus Cancer Hospital and 1 km from Palladium Mall, Thaltej — interactive Google Map, 1–10 min connectivity rings, landmarks & 3D Earth Globe.',
  '/gallery': 'Explore dusk & day architectural renders, arrival fountain, courtyard lily ponds, swimming pool, clubhouse interiors, and sample house media of ARTEFINO | THALTEJ.',
  '/videos': 'Watch high-definition HLS & MP4 walkthroughs of the Furnished Sample House, Naked Sample House spatial tour, and Artefino Road Location Video.',
  '/contact': 'Connect with the ARTEFINO | THALTEJ sales & hospitality desk at +91 63582 26905 or info@artefino.xyz, download the 28-page E-Brochure, or get Google Maps directions.',
  '/book-site-visit': 'Book a private site visit and sample house walkthrough (Furnished or Naked tour) at ARTEFINO | THALTEJ with instant confirmation pass.',
  '/privacy-policy': 'Privacy framework and confidentiality terms for ARTEFINO | THALTEJ homebuyer site visit bookings and enquiries.',
  '/terms-and-conditions': 'Official brochure disclaimer, RERA disclosure, and Ahmedabad Jurisdiction terms for ARTEFINO | THALTEJ.',
  '/logs': 'View, filter, and export locally saved site visit bookings and brochure enquiries for ARTEFINO | THALTEJ.',
  '/404': 'The requested ARTEFINO | THALTEJ page could not be found. Return to Home or browse Floor Plans, Sample House, and Site Visit booking.',
};

export const ROUTE_BREADCRUMBS = {
  '/about': 'About Us',
  '/project-overview': 'Project Overview',
  '/highlights': 'Project Highlights',
  '/sample-house': 'Sample House',
  '/floor-plans': 'Floor Plans & Specifications',
  '/amenities': 'Amenities',
  '/location': 'Location & Connectivity',
  '/gallery': 'Gallery',
  '/videos': 'Videos',
  '/contact': 'Contact Us',
  '/book-site-visit': 'Book Site Visit',
  '/privacy-policy': 'Privacy Policy',
  '/terms-and-conditions': 'Terms & Conditions',
  '/logs': 'Enquiry & Visit Logs',
};

export function normalizePath(rawPath = '/') {
  const pathOnly = stripAppBase(String(rawPath).split('?')[0].split('#')[0].trim());
  if (!pathOnly || pathOnly === '/') return '/';
  const withoutTrailing = pathOnly.replace(/\/+$/, '').toLowerCase();
  if (
    !withoutTrailing ||
    withoutTrailing === '/overview' ||
    withoutTrailing === '/home' ||
    withoutTrailing === '/index.html'
  ) {
    return '/';
  }
  if (withoutTrailing === '/enquiry') {
    return '/book-site-visit';
  }
  if (withoutTrailing.endsWith('/index.html')) {
    const parent = withoutTrailing.slice(0, -'/index.html'.length);
    return parent || '/';
  }
  return withoutTrailing;
}

export function getRouteMeta(rawPath = '/') {
  const path = normalizePath(rawPath);
  return {
    path,
    title: ROUTE_TITLES[path] || ROUTE_TITLES['/404'],
    description: ROUTE_DESCRIPTIONS[path] || ROUTE_DESCRIPTIONS['/404'],
    breadcrumb: ROUTE_BREADCRUMBS[path] || 'Not Found',
    isKnown: Boolean(ROUTE_TITLES[path]),
  };
}
