import type { LucideIcon } from 'lucide-react';
import {
  Users,
  DoorOpen,
  BedDouble,
  Receipt,
  CreditCard,
  CalendarCheck,
  UserCog,
  BarChart3,
  Building2,
  MessageSquareWarning,
  UtensilsCrossed,
  Shirt,
  FileCheck2,
  ShieldCheck,
  Layers,
  Wallet,
  Wrench,
  Sparkles,
  PackageCheck,
  UserPlus,
  ClipboardList,
} from 'lucide-react';

export interface CoreFeature {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  category: string;
}

export const coreFeatures: CoreFeature[] = [
  {
    id: 'student-management',
    title: 'Student Management',
    description:
      'Maintain organized resident profiles, admission records, guardian contacts, and status history in one searchable directory.',
    icon: Users,
    category: 'Student Operations',
  },
  {
    id: 'room-management',
    title: 'Room Management',
    description:
      'Structure buildings, floors, and room types with clear capacity tracking and instant availability visibility.',
    icon: DoorOpen,
    category: 'Accommodation',
  },
  {
    id: 'bed-allocation',
    title: 'Bed Allocation',
    description:
      'Assign, transfer, or vacate individual beds accurately without double-booking or manual spreadsheet errors.',
    icon: BedDouble,
    category: 'Accommodation',
  },
  {
    id: 'fee-management',
    title: 'Fee Management',
    description:
      'Configure monthly hostel fees, generate structured invoices, and manage dues across rooms and resident groups.',
    icon: Receipt,
    category: 'Financials',
  },
  {
    id: 'payment-tracking',
    title: 'Payment Tracking',
    description:
      'Record fee collections, monitor pending balances, and keep a clear audit trail of paid and overdue accounts.',
    icon: CreditCard,
    category: 'Financials',
  },
  {
    id: 'attendance-management',
    title: 'Attendance Management',
    description:
      'Track daily resident attendance and check-in status to improve accountability and hostel safety.',
    icon: CalendarCheck,
    category: 'Daily Operations',
  },
  {
    id: 'staff-management',
    title: 'Staff Management',
    description:
      'Organize wardens, managers, and support staff with role-based permissions tailored to their responsibilities.',
    icon: UserCog,
    category: 'Administration',
  },
  {
    id: 'reports-analytics',
    title: 'Reports and Analytics',
    description:
      'Review occupancy trends, fee collection summaries, and operational metrics through clear business reports.',
    icon: BarChart3,
    category: 'Administration',
  },
  {
    id: 'multi-branch',
    title: 'Multiple Branch Management',
    description:
      'Oversee multiple hostel locations from one centralized platform while keeping branch-level records organized.',
    icon: Building2,
    category: 'Administration',
  },
  {
    id: 'complaints-management',
    title: 'Complaints Management',
    description:
      'Log resident issues, assign resolution owners, and track status from submission to completion.',
    icon: MessageSquareWarning,
    category: 'Daily Operations',
  },
  {
    id: 'mess-management',
    title: 'Mess Management',
    description:
      'Coordinate meal plans, dining schedules, and mess participation alongside resident records.',
    icon: UtensilsCrossed,
    category: 'Additional Operations',
  },
  {
    id: 'laundry-management',
    title: 'Laundry Management',
    description:
      'Track hostel laundry requests, schedules, and service status without paper slips or lost logs.',
    icon: Shirt,
    category: 'Additional Operations',
  },
];

export interface DetailedFeatureItem {
  title: string;
  description: string;
  benefit: string;
  icon: LucideIcon;
  highlights: string[];
}

export interface FeatureCategory {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  items: DetailedFeatureItem[];
}

export const featureCategories: FeatureCategory[] = [
  {
    id: 'student-operations',
    label: 'A. Student Operations',
    title: 'Student Operations',
    subtitle: 'Centralize every resident record from admission through checkout.',
    items: [
      {
        title: 'Student Records & Profiles',
        description:
          'Store complete resident profiles, identification details, room assignments, and active status in a structured database.',
        benefit: 'Eliminates scattered paper files and makes student lookup instantaneous.',
        icon: Users,
        highlights: ['Centralized resident directory', 'Active & past resident history', 'Fast search and filtering'],
      },
      {
        title: 'Admissions & Onboarding',
        description:
          'Capture admission details, onboarding dates, and initial accommodation assignments in a guided workflow.',
        benefit: 'Reduces check-in time and ensures every new resident is properly documented.',
        icon: UserPlus,
        highlights: ['Structured intake fields', 'Direct room & bed pairing', 'Consistent admission records'],
      },
      {
        title: 'Guardian Information',
        description:
          'Keep parent or guardian contact details and emergency contacts linked directly to each student profile.',
        benefit: 'Gives wardens and administrators reliable contact access whenever needed.',
        icon: FileCheck2,
        highlights: ['Verified emergency contacts', 'Linked to student profile', 'Quick reference for staff'],
      },
    ],
  },
  {
    id: 'accommodation-management',
    label: 'B. Accommodation Management',
    title: 'Accommodation Management',
    subtitle: 'Map your physical property accurately across buildings, rooms, and beds.',
    items: [
      {
        title: 'Buildings & Floor Structure',
        description:
          'Model multi-building or multi-floor hostels cleanly so staff always know where every room sits.',
        benefit: 'Brings clarity to growing properties and multi-wing hostel layouts.',
        icon: Layers,
        highlights: ['Building & floor hierarchy', 'Branch-wise organization', 'Clear capacity overview'],
      },
      {
        title: 'Rooms & Bed Allocation',
        description:
          'Track room capacities, assign specific beds to students, and handle room transfers cleanly.',
        benefit: 'Prevents overbooking and maximizes bed utilization across every room.',
        icon: BedDouble,
        highlights: ['Real-time bed status', 'Simple room transfers', 'Zero double-allocation conflicts'],
      },
      {
        title: 'Room Occupancy Visibility',
        description:
          'See occupied, reserved, and vacant beds at a glance without manually counting registers.',
        benefit: 'Helps owners fill vacant beds faster and plan upcoming admissions.',
        icon: DoorOpen,
        highlights: ['Live occupancy overview', 'Vacancy tracking by room', 'Capacity utilization clarity'],
      },
    ],
  },
  {
    id: 'financial-management',
    label: 'C. Financial Management',
    title: 'Financial Management',
    subtitle: 'Keep hostel fees, invoices, payments, and expenses organized and auditable.',
    items: [
      {
        title: 'Fees & Invoicing',
        description:
          'Generate recurring hostel fee invoices and keep billing cycles consistent across residents.',
        benefit: 'Saves hours of manual billing work every month and reduces missed charges.',
        icon: Receipt,
        highlights: ['Structured fee schedules', 'Consistent invoice records', 'Clear due dates'],
      },
      {
        title: 'Payments & Pending Dues',
        description:
          'Log payments as they arrive and immediately view paid, partial, and overdue student balances.',
        benefit: 'Improves fee collection discipline and gives owners real cash-flow visibility.',
        icon: CreditCard,
        highlights: ['Payment history logs', 'Pending balance tracking', 'Accurate receipt records'],
      },
      {
        title: 'Expenses & Financial Reports',
        description:
          'Record operational expenses alongside fee collections to understand net hostel performance.',
        benefit: 'Replaces guesswork with clear financial summaries for owners and accountants.',
        icon: Wallet,
        highlights: ['Expense categorization', 'Collection vs. expense view', 'Exportable summaries'],
      },
    ],
  },
  {
    id: 'daily-operations',
    label: 'D. Daily Operations',
    title: 'Daily Operations',
    subtitle: 'Coordinate attendance, staff, visitors, complaints, maintenance, and housekeeping.',
    items: [
      {
        title: 'Attendance & Visitor Logs',
        description:
          'Monitor daily resident attendance and keep structured records of hostel visitors.',
        benefit: 'Strengthens hostel security and gives management accurate daily presence logs.',
        icon: CalendarCheck,
        highlights: ['Daily attendance tracking', 'Visitor entry logs', 'Improved resident safety'],
      },
      {
        title: 'Complaints & Maintenance',
        description:
          'Log resident complaints and maintenance requests, assign staff, and track resolution progress.',
        benefit: 'Ensures issues are resolved promptly and improves resident satisfaction.',
        icon: Wrench,
        highlights: ['Issue status tracking', 'Staff assignment', 'Maintenance accountability'],
      },
      {
        title: 'Housekeeping & Staff Coordination',
        description:
          'Organize housekeeping schedules and daily staff responsibilities from one shared workspace.',
        benefit: 'Keeps hostel standards high and reduces communication gaps between shifts.',
        icon: Sparkles,
        highlights: ['Clear task ownership', 'Daily operational visibility', 'Consistent facility upkeep'],
      },
    ],
  },
  {
    id: 'additional-operations',
    label: 'E. Additional Operations',
    title: 'Additional Operations',
    subtitle: 'Optional operational modules tailored to full-service hostels.',
    items: [
      {
        title: 'Mess Management',
        description:
          'Manage resident meal plans, mess enrollment, and dining coordination inside the same platform.',
        benefit: 'Aligns mess operations with actual resident headcount and billing.',
        icon: UtensilsCrossed,
        highlights: ['Meal plan tracking', 'Resident headcount sync', 'Organized dining records'],
      },
      {
        title: 'Laundry Management',
        description:
          'Record laundry batches, resident requests, and return status systematically.',
        benefit: 'Eliminates lost-item disputes and manual laundry registers.',
        icon: Shirt,
        highlights: ['Batch & request logs', 'Status updates', 'Clear resident attribution'],
      },
      {
        title: 'Inventory Management',
        description:
          'Keep track of hostel supplies, room assets, and operational stock levels.',
        benefit: 'Helps control wastage and plan restocking before shortages occur.',
        icon: PackageCheck,
        highlights: ['Asset & supply tracking', 'Stock visibility', 'Reduced operational waste'],
      },
    ],
  },
  {
    id: 'business-administration',
    label: 'F. Business Administration',
    title: 'Business Administration',
    subtitle: 'Scale across teams and branches with role-based governance and centralized reporting.',
    items: [
      {
        title: 'Multiple Branches',
        description:
          'Manage separate hostel branches under one business account with unified oversight.',
        benefit: 'Lets owners expand to new locations without fragmenting their software.',
        icon: Building2,
        highlights: ['Branch-level isolation', 'Owner-level overview', 'Standardized workflows'],
      },
      {
        title: 'Role-Based Access & Permissions',
        description:
          'Define what owners, branch managers, wardens, and accountants can view or modify.',
        benefit: 'Protects sensitive financial and student data while empowering staff.',
        icon: ShieldCheck,
        highlights: ['Granular permissions', 'Staff-specific views', 'Controlled data access'],
      },
      {
        title: 'Centralized Reporting',
        description:
          'Consolidate occupancy, fee collection, and operational activity across your organization.',
        benefit: 'Supports faster, data-backed decisions for single or multi-branch operators.',
        icon: ClipboardList,
        highlights: ['Cross-branch visibility', 'Operational KPIs', 'Clear management summaries'],
      },
    ],
  },
];
