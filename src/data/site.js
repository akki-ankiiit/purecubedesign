// Route inventory and shared site data. Sources: research/pages.json (titles/descriptions)
// and the captured DOM (navigation, footer, contact details).

export const SITE = {
  name: 'PureCubeDesign',
  group: 'PureCubeDesign',
  founder: 'PureCubeDesign',
  phone: '+91-9904540333',
  timezone: 'Asia/Kolkata',
  email: 'ankur@purecubedesign.com',
}

export const LOCATIONS = [
  {
    name: 'Hyderabad Studio',
    phone: '+91-9904540333',
    email: 'ankur@purecubedesign.com',
    address: 'Road No. 14, GS Nagar, Venkat Nagar, Banjara Hills, Hyderabad, Telangana 500034',
  },
].map((l) => ({
  ...l,
  directions: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.address)}`,
}))

export const ROUTES = [
  {
    "path": "/",
    "namespace": "home",
    "title": "PureCubeDesign — Interior Architects & Designers in India",
    "description": "Interior architecture and design by PureCubeDesign — homes, offices and hospitality across India, built with intention and designed to endure."
  },
  {
    "path": "/about",
    "namespace": "about",
    "title": "About — PureCubeDesign",
    "description": "Interior architecture and design by PureCubeDesign — homes, offices and hospitality across India, built with intention and designed to endure."
  },
  {
    "path": "/projects",
    "namespace": "projects",
    "title": "Projects — PureCubeDesign",
    "description": "Interior architecture and design by PureCubeDesign — homes, offices and hospitality across India, built with intention and designed to endure."
  },
  {
    "path": "/contact",
    "namespace": "contact",
    "title": "Contact — PureCubeDesign",
    "description": "Interior architecture and design by PureCubeDesign — homes, offices and hospitality across India, built with intention and designed to endure."
  },
  {
    "path": "/projects/aangan-residence",
    "namespace": "project-j",
    "title": "Aangan Residence — PureCubeDesign",
    "description": "A Home Built Around the Courtyard."
  },
  {
    "path": "/projects/sukoon-residence",
    "namespace": "project-s",
    "title": "Sukoon Residence — PureCubeDesign",
    "description": "Where the Sea Meets Stillness."
  },
  {
    "path": "/projects/the-diwan",
    "namespace": "the-den",
    "title": "The Diwan — PureCubeDesign",
    "description": "A Space Where Time Becomes Irrelevant."
  },
  {
    "path": "/projects/gulmohar-residence",
    "namespace": "project-g",
    "title": "Gulmohar Residence — PureCubeDesign",
    "description": "A Home Rooted in a Delhi Garden."
  }
]

export const NAV = [
  { label: 'About us', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
]

// Footer / menu list also includes Home.
export const NAV_FULL = [{ label: 'Home', href: '/' }, ...NAV]
