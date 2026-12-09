export const WHATSAPP_NUMBER = '254790010567';

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const UNISTAY_PILOT_MESSAGE =
  'Hello LogiCore! I run a student hostel and I would like a UniStay demo / to join the free January pilot.';

export const UNISTAY_TAGLINE = 'Run your hostel, not spreadsheets.';

export const unistayFeatures = [
  {
    icon: 'home',
    title: 'Bed-level occupancy',
    description: 'See every room and bed, who is in it, and what is free for the semester at a glance.',
  },
  {
    icon: 'phone',
    title: 'M-Pesa on your own paybill',
    description: 'Tenants pay through your existing paybill or till. Payments are matched to the right student automatically.',
  },
  {
    icon: 'mail',
    title: 'SMS rent reminders',
    description: 'Automatic reminders before and after due dates, so you stop chasing balances one by one.',
  },
  {
    icon: 'chart',
    title: 'Semester billing and balances',
    description: 'Bill per semester or per month, track deposits and arrears, and send clear statements.',
  },
  {
    icon: 'document',
    title: 'MRI tax report',
    description: 'A monthly rental income summary ready for your Monthly Rental Income filing.',
  },
  {
    icon: 'team',
    title: 'Tenant records',
    description: 'Student details, guardian contacts, room history and deposits kept together instead of in notebooks.',
  },
];

export const unistayPlans = [
  {
    name: 'Small hostel',
    price: 'KES 3,500',
    period: '/ month',
    beds: 'Up to 60 beds',
  },
  {
    name: 'Growing hostel',
    price: 'KES 7,500',
    period: '/ month',
    beds: '61 to 200 beds',
  },
  {
    name: 'Large hostel',
    price: 'KES 40',
    period: '/ bed / month',
    beds: 'Over 200 beds',
  },
];

export const UNISTAY_SETUP_FEE = 'KES 15,000 one-time setup (we load your rooms, beds and current tenants for you).';
