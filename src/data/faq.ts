export interface FAQItem {
  id: string;
  category: 'General' | 'Operations' | 'Financials' | 'Access & Demo';
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    id: 'what-is-hostelflow',
    category: 'General',
    question: 'What is HostelFlow?',
    answer:
      'HostelFlow is a modern SaaS hostel management platform built to help hostel owners, operators, and administrators manage students, rooms, bed allocations, fees, staff, and daily operations from one centralized system.',
  },
  {
    id: 'who-can-use',
    category: 'General',
    question: 'Who can use HostelFlow?',
    answer:
      'HostelFlow is designed for single-property hostels, medium-sized student accommodations, large hostel complexes, and multi-branch hostel businesses in Pakistan and internationally.',
  },
  {
    id: 'multi-branch',
    category: 'Operations',
    question: 'Can I manage multiple hostel branches?',
    answer:
      'Yes. HostelFlow supports multi-branch management so owners and management companies can oversee multiple hostel locations from one platform while keeping branch-level data and staff access organized.',
  },
  {
    id: 'students-and-rooms',
    category: 'Operations',
    question: 'Can I manage students and rooms?',
    answer:
      'Yes. You can maintain complete student profiles, admission details, and guardian contacts alongside structured buildings, floors, and rooms with live occupancy visibility.',
  },
  {
    id: 'bed-allocation',
    category: 'Operations',
    question: 'How does bed allocation work?',
    answer:
      'Each room can be configured with its exact bed capacity. Staff can assign available beds to students, transfer residents between beds or rooms, and release beds on checkout without double-booking.',
  },
  {
    id: 'track-fees',
    category: 'Financials',
    question: 'Can I track student fees?',
    answer:
      'Yes. HostelFlow includes fee management and payment tracking so you can generate fee records, log payments, monitor pending balances, and review financial summaries.',
  },
  {
    id: 'staff-access',
    category: 'Access & Demo',
    question: 'Can staff have separate access?',
    answer:
      'Yes. HostelFlow provides role-based access and permissions so owners, branch managers, wardens, and other staff members only access the modules and records relevant to their responsibilities.',
  },
  {
    id: 'request-demo',
    category: 'Access & Demo',
    question: 'How can I request a demo?',
    answer:
      'You can request a personalized walkthrough on our Product Demo page by sharing your hostel details, branch count, and operational needs.',
  },
  {
    id: 'existing-account',
    category: 'Access & Demo',
    question: 'How can I access my existing account?',
    answer:
      'Existing HostelFlow customers can click any "Sign In" or "Get Started" button in the navigation header or footer to go directly to the HostelFlow SaaS login portal.',
  },
];
