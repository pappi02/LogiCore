import type { LucideIcon } from 'lucide-react';
import { BedDouble, FileText, MessageSquareText, Receipt, Smartphone, Users } from 'lucide-react';

export { whatsappLink } from './site';

export const UNISTAY_PILOT_MESSAGE =
  'Hello LogiCore! I run a student hostel and I would like a UniStay demo / to join the free January pilot.';

export const UNISTAY_TAGLINE = 'Run your hostel, not spreadsheets.';

export type Feature = { icon: LucideIcon; title: string; description: string };

export const unistayFeatures: Feature[] = [
  {
    icon: BedDouble,
    title: 'Bed-level occupancy',
    description: 'See every room and bed, who is in it, and what is free for the semester at a glance.',
  },
  {
    icon: Smartphone,
    title: 'M-Pesa on your own paybill',
    description: 'Tenants pay through your existing paybill or till. Payments are matched to the right student automatically.',
  },
  {
    icon: MessageSquareText,
    title: 'SMS rent reminders',
    description: 'Automatic reminders before and after due dates, so you stop chasing balances one by one.',
  },
  {
    icon: Receipt,
    title: 'Semester billing and balances',
    description: 'Bill per semester or per month, track deposits and arrears, and send clear statements.',
  },
  {
    icon: FileText,
    title: 'MRI tax report',
    description: 'A monthly rental income summary ready for your Monthly Rental Income filing with KRA.',
  },
  {
    icon: Users,
    title: 'Tenant records',
    description: 'Student details, guardian contacts, room history and deposits kept together instead of in notebooks.',
  },
];

export const unistayPlans = [
  {
    name: 'Small hostel',
    price: 'KES 3,500',
    period: 'per month',
    beds: 'Up to 60 beds',
    highlight: false,
  },
  {
    name: 'Growing hostel',
    price: 'KES 7,500',
    period: 'per month',
    beds: '61 to 200 beds',
    highlight: true,
  },
  {
    name: 'Large hostel',
    price: 'KES 40',
    period: 'per bed, per month',
    beds: 'Over 200 beds',
    highlight: false,
  },
];

export const planIncludes = [
  'Rooms, beds and tenants',
  'M-Pesa on your paybill or till',
  'SMS reminders and receipts',
  'Semester and monthly billing',
  'MRI tax report',
  'WhatsApp support',
];

export const UNISTAY_SETUP_FEE = 'KES 15,000 one-time setup: we load your rooms, beds and current tenants for you.';

export const unistayFaqs = [
  {
    q: 'Does the money pass through LogiCore?',
    a: 'No. Rent goes straight to your own paybill or till number. UniStay only reads the payment confirmations to match them to tenants.',
  },
  {
    q: 'What does the free pilot include?',
    a: 'Full setup and use of UniStay for the January semester at no cost, with the setup fee waived. If it does not save you time, you walk away and keep your data.',
  },
  {
    q: 'Do my tenants need to install an app?',
    a: 'No. Tenants pay by M-Pesa and get SMS reminders and receipts. Only you and the staff you choose log in.',
  },
  {
    q: 'I already use a spreadsheet. Is moving over hard?',
    a: 'No. Send us your current list of rooms and tenants in any format and we load it for you during setup.',
  },
];
