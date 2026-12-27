export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  priceLabel: string;
  billingNote: string;
  highlighted?: boolean;
  ctaLabel: string;
  ctaType: 'demo' | 'contact';
  features: string[];
}

export const pricingTiers: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For smaller, single-branch hostels moving off manual registers.',
    priceLabel: 'Contact for Pricing',
    billingNote: 'Configured based on bed count and enabled modules.',
    ctaLabel: 'Request Starter Quote',
    ctaType: 'demo',
    features: [
      'Student records & guardian profiles',
      'Room & bed allocation management',
      'Fee invoicing & payment tracking',
      'Basic occupancy & collection summaries',
      'Single branch setup',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    tagline: 'For growing hostels needing daily operations and staff coordination.',
    priceLabel: 'Contact for Pricing',
    billingNote: 'Tailored to property capacity and operational modules.',
    highlighted: true,
    ctaLabel: 'Request Professional Quote',
    ctaType: 'demo',
    features: [
      'Everything in Starter',
      'Staff management & role-based permissions',
      'Attendance & visitor tracking',
      'Complaints & maintenance workflow',
      'Expense tracking & financial reports',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'For large properties and multi-branch hostel businesses.',
    priceLabel: 'Contact for Pricing',
    billingNote: 'Structured around branch count and organization scale.',
    ctaLabel: 'Contact Sales',
    ctaType: 'contact',
    features: [
      'Everything in Professional',
      'Multi-branch centralized management',
      'Mess, laundry & inventory modules',
      'Cross-branch reporting & analytics',
      'Dedicated onboarding consultation',
    ],
  },
  {
    id: 'custom',
    name: 'Custom Package',
    tagline: 'Modular configuration built specifically around your hostel.',
    priceLabel: 'Request a Custom Package',
    billingNote: 'Pay only for the modules and capacity your business requires.',
    ctaLabel: 'Request a Custom Package',
    ctaType: 'demo',
    features: [
      'Select only the modules your hostel uses',
      'Flexible branch and capacity configuration',
      'Tailored staff access structure',
      'Guided setup & demo walkthrough',
      'Direct consultation with the HostelFlow team',
    ],
  },
];

export interface ComparisonRow {
  feature: string;
  starter: string | boolean;
  professional: string | boolean;
  enterprise: string | boolean;
  custom: string | boolean;
}

export const pricingComparison: ComparisonRow[] = [
  {
    feature: 'Student & Guardian Records',
    starter: true,
    professional: true,
    enterprise: true,
    custom: 'Configurable',
  },
  {
    feature: 'Rooms & Bed Allocation',
    starter: true,
    professional: true,
    enterprise: true,
    custom: 'Configurable',
  },
  {
    feature: 'Fee Invoicing & Payment Tracking',
    starter: true,
    professional: true,
    enterprise: true,
    custom: 'Configurable',
  },
  {
    feature: 'Role-Based Staff Access',
    starter: false,
    professional: true,
    enterprise: true,
    custom: 'Configurable',
  },
  {
    feature: 'Attendance, Visitors & Complaints',
    starter: false,
    professional: true,
    enterprise: true,
    custom: 'Configurable',
  },
  {
    feature: 'Mess, Laundry & Inventory',
    starter: false,
    professional: 'Optional',
    enterprise: true,
    custom: 'Configurable',
  },
  {
    feature: 'Multiple Branch Management',
    starter: false,
    professional: 'Optional',
    enterprise: true,
    custom: 'Configurable',
  },
  {
    feature: 'Centralized Reports & Analytics',
    starter: 'Standard',
    professional: 'Full',
    enterprise: 'Cross-Branch',
    custom: 'Configurable',
  },
];
