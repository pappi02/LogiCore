export const CONTACT = {
  email: 'logicore.tech1@gmail.com',
  phoneDisplay: '+254 790 010 567',
  phoneHref: 'tel:+254790010567',
  whatsappNumber: '254790010567',
  location: 'Nairobi, Kenya',
  github: 'https://github.com/pappi02',
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const GENERAL_MESSAGE = 'Hello LogiCore! I would like to talk about a project.';

/**
 * Free photos from Unsplash (Unsplash License), served from the Unsplash CDN.
 * `id` is the CDN photo id; credit is the photographer, shown in the footer credits.
 */
export type StockPhoto = { id: string; alt: string; credit: string; page: string };

export const PHOTOS = {
  nairobi: {
    id: '1741991110666-88115e724741',
    alt: 'Nairobi skyline with modern towers and green trees on a sunny day',
    credit: 'imsogabriel',
    page: 'https://unsplash.com/photos/IaJm3mq0F5o',
  },
  studentLaptop: {
    id: '1620829813573-7c9e1877706f',
    alt: 'A university student working on a laptop',
    credit: 'Kojo Kwarteng',
    page: 'https://unsplash.com/photos/KUzlAah2dog',
  },
  students: {
    id: '1758270704787-615782711641',
    alt: 'University students chatting and studying together between lectures',
    credit: 'Vitaly Gariev',
    page: 'https://unsplash.com/photos/wAgfqXpYqug',
  },
  dorm: {
    id: '1709805619372-40de3f158e83',
    alt: 'A shared hostel room with bunk beds next to a window',
    credit: 'Zoshua Colah',
    page: 'https://unsplash.com/photos/TzMGehZmocI',
  },
  phonePay: {
    id: '1644043350898-2f4ff1e17912',
    alt: 'Two young people smiling while using their phones',
    credit: 'Francis Odeyemi',
    page: 'https://unsplash.com/photos/O8SpYxOFnK8',
  },
  phoneOwner: {
    id: '1687422811062-a966b55cb217',
    alt: 'A business owner smiling at a payment confirmation on his phone',
    credit: 'Ali Mkumbwa',
    page: 'https://unsplash.com/photos/K-f_gTvdwTM',
  },
  devTeam: {
    id: '1528901166007-3784c7dd3653',
    alt: 'Developers working together on laptops in a shared office',
    credit: 'disruptxn',
    page: 'https://unsplash.com/photos/kwzWjTnDPLk',
  },
  resort: {
    id: '1775152928511-a18ed5197827',
    alt: 'Resort swimming pool with lounge chairs and umbrellas',
    credit: 'Jonathan Ikemura',
    page: 'https://unsplash.com/photos/GidX127WUXE',
  },
  masks: {
    id: '1533022586528-2e09bde0959b',
    alt: 'Colourful masquerade masks on display',
    credit: 'Llanydd Lloyd',
    page: 'https://unsplash.com/photos/5kL77tAHTqQ',
  },
  skincare: {
    id: '1748543668676-ea8241cb3886',
    alt: 'Wellness and skincare products on a soft beige background',
    credit: 'ibnu ihza',
    page: 'https://unsplash.com/photos/g6q3lFAe3kA',
  },
} satisfies Record<string, StockPhoto>;

export const unsplashUrl = (id: string, width: number, height?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${width}${height ? `&h=${height}` : ''}`;

export type Project = {
  slug: string;
  name: string;
  sector: string;
  summary: string;
  built: string[];
  stack: string[];
  url: string;
  status: string;
  photo: StockPhoto;
};

/** Real client and product work. Facts come from the project pages on the founder's portfolio. */
export const PROJECTS: Project[] = [
  {
    slug: 'hideaway',
    name: 'The Hideaway Resort & Spa',
    sector: 'Hospitality · Nairobi',
    summary:
      'Full website and operations back end for a Nairobi resort: dining, games, gallery and bookings, all run from one admin area.',
    built: ['Booking flow and appointment requests', 'Admin dashboard behind sign-in', 'Automated checks on every release'],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma'],
    url: 'https://www.thehideawayresortandspaintercontinental.com',
    status: 'Live',
    photo: PHOTOS.resort,
  },
  {
    slug: 'elite-masquerade',
    name: 'Elite Masquerade Experience',
    sector: 'Events',
    summary:
      'Events platform with a rotating Saturday theme calendar, ticket tiers, memberships, a boutique and an AI concierge for guest questions.',
    built: ['Self-rotating theme calendar', 'Tickets, memberships and boutique', 'AI concierge with read-only tools'],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Claude API'],
    url: 'https://elite-masquerade.vercel.app',
    status: 'Live',
    photo: PHOTOS.masks,
  },
  {
    slug: 'my-sweet-kitty',
    name: 'My Sweet Kitty',
    sector: 'Retail · Wellness',
    summary:
      'Wellness online shop with a filterable collection, product and kit pages, video stories and ordering over WhatsApp.',
    built: ['Shop, product and kit pages', 'Story player with before and after slider', 'Structured data and security headers'],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Motion'],
    url: 'https://sweet-kitty.vercel.app',
    status: 'Live',
    photo: PHOTOS.skincare,
  },
];
