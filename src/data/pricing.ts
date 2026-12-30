export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  priceAmount: string;
  pricePeriod: string;
  billingNote: string;
  highlighted?: boolean;
  ctaLabel: string;
  ctaType: 'demo' | 'app';
  features: string[];
}

export const pricingTiers: PricingTier[] = [
  {
    id: 'basic',
    name: 'Basic',
    tagline: 'Essential hostel management for smaller, single-branch properties.',
    priceAmount: 'PKR 2,000',
    pricePeriod: '/ month',
    billingNote: 'Ideal for getting started with digital student & room records.',
    ctaLabel: 'Get Started with Basic',
    ctaType: 'app',
    features: [
      'Student records & guardian profiles',
      'Room & bed allocation management',
      'Monthly fee invoicing & payment tracking',
      'Basic occupancy & collection summaries',
      'Single branch setup',
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    tagline: 'Complete daily operations and staff coordination for growing hostels.',
    priceAmount: 'PKR 3,000',
    pricePeriod: '/ month',
    billingNote: 'Built for active hostels managing staff, attendance, and dues.',
    highlighted: true,
    ctaLabel: 'Get Started with Standard',
    ctaType: 'app',
    features: [
      'Everything in Basic',
      'Staff management & role-based permissions',
      'Daily attendance & visitor logs',
      'Complaints & maintenance tracking',
      'Expense tracking & financial reports',
    ],
  },
  {
    id: 'advance',
    name: 'Advance',
    tagline: 'Full-featured operational control for large & multi-branch hostels.',
    priceAmount: 'PKR 3,000',
    pricePeriod: '/ month',
    billingNote: 'Includes advanced operational modules and centralized oversight.',
    ctaLabel: 'Get Started with Advance',
    ctaType: 'app',
    features: [
      'Everything in Standard',
      'Multiple branch centralized management',
      'Mess, laundry & inventory modules',
      'Cross-branch reporting & analytics',
      'Priority onboarding walkthrough',
    ],
  },
];

export interface ComparisonRow {
  feature: string;
  basic: string | boolean;
  standard: string | boolean;
  advance: string | boolean;
}

export const pricingComparison: ComparisonRow[] = [
  {
    feature: 'Student & Guardian Records',
    basic: true,
    standard: true,
    advance: true,
  },
  {
    feature: 'Rooms & Bed Allocation',
    basic: true,
    standard: true,
    advance: true,
  },
  {
    feature: 'Fee Invoicing & Payment Tracking',
    basic: true,
    standard: true,
    advance: true,
  },
  {
    feature: 'Role-Based Staff Access',
    basic: false,
    standard: true,
    advance: true,
  },
  {
    feature: 'Attendance, Visitors & Complaints',
    basic: false,
    standard: true,
    advance: true,
  },
  {
    feature: 'Expense & Financial Reports',
    basic: 'Basic',
    standard: true,
    advance: true,
  },
  {
    feature: 'Mess, Laundry & Inventory',
    basic: false,
    standard: false,
    advance: true,
  },
  {
    feature: 'Multiple Branch Management',
    basic: false,
    standard: false,
    advance: true,
  },
  {
    feature: 'Centralized Reports & Analytics',
    basic: 'Standard',
    standard: 'Full',
    advance: 'Cross-Branch',
  },
];
