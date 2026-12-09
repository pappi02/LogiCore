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

export type BillingCycle = 'month' | 'semester';

/** A semester is billed as 4 months, with a discount to encourage longer subscriptions. */
export const MONTHS_PER_SEMESTER = 4;
export const SEMESTER_DISCOUNT = 0.2;

const kes = (n: number) => `KES ${n.toLocaleString('en-KE')}`;

export const unistayPlans = [
  { name: 'Starter hostel', beds: 'Under 30 beds', monthly: 70, perBed: true, highlight: false },
  { name: 'Small hostel', beds: '30 to 60 beds', monthly: 2500, perBed: false, highlight: false },
  { name: 'Growing hostel', beds: '61 to 150 beds', monthly: 5500, perBed: false, highlight: true },
  { name: 'Large hostel', beds: 'Over 150 beds', monthly: 50, perBed: true, highlight: false },
];

export const planPrice = (plan: (typeof unistayPlans)[number], cycle: BillingCycle) => {
  const amount = cycle === 'month' ? plan.monthly : Math.round(plan.monthly * MONTHS_PER_SEMESTER * (1 - SEMESTER_DISCOUNT));
  const unit = cycle === 'month' ? 'month' : 'semester';
  return { price: kes(amount), period: plan.perBed ? `per bed, per ${unit}` : `per ${unit}` };
};

export const planIncludes = [
  'Rooms, beds and tenants',
  'M-Pesa on your own paybill',
  'SMS reminders and receipts',
  'Semester or monthly rent',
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
