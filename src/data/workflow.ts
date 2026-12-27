import type { LucideIcon } from 'lucide-react';
import {
  Rocket,
  Building2,
  BedDouble,
  UserPlus,
  CreditCard,
  ClipboardCheck,
  BarChart3,
} from 'lucide-react';

export interface WorkflowStep {
  step: number;
  title: string;
  description: string;
  detail: string;
  icon: LucideIcon;
}

export const homeWorkflowPreview: Pick<WorkflowStep, 'step' | 'title' | 'description'>[] = [
  {
    step: 1,
    title: 'Set Up Your Hostel',
    description: 'Create your hostel profile, branches, and staff roles in minutes.',
  },
  {
    step: 2,
    title: 'Configure Rooms and Beds',
    description: 'Define buildings, floors, room capacities, and individual beds.',
  },
  {
    step: 3,
    title: 'Manage Students',
    description: 'Register residents, store guardian details, and allocate beds cleanly.',
  },
  {
    step: 4,
    title: 'Track Payments and Operations',
    description: 'Handle monthly fees, attendance, complaints, mess, and laundry.',
  },
  {
    step: 5,
    title: 'Monitor Business Performance',
    description: 'Review occupancy, fee collections, and branch reports anytime.',
  },
];

export const fullWorkflowSteps: WorkflowStep[] = [
  {
    step: 1,
    title: 'Get Started',
    description: 'Access your HostelFlow workspace through the SaaS portal.',
    detail:
      'Sign in to your configured HostelFlow account or onboard your organization with the modules enabled for your package.',
    icon: Rocket,
  },
  {
    step: 2,
    title: 'Set Up Your Hostel',
    description: 'Establish your organization, branch details, and staff permissions.',
    detail:
      'Add your hostel name, branch locations, and invite wardens, managers, or accountants with role-appropriate access.',
    icon: Building2,
  },
  {
    step: 3,
    title: 'Configure Buildings, Rooms and Beds',
    description: 'Mirror your physical accommodation layout inside HostelFlow.',
    detail:
      'Create buildings and floors, define rooms with exact capacities, and initialize individual beds for accurate tracking.',
    icon: BedDouble,
  },
  {
    step: 4,
    title: 'Register Students',
    description: 'Onboard residents with complete personal and guardian records.',
    detail:
      'Record student profiles, emergency contacts, admission dates, and assign each resident to an available bed.',
    icon: UserPlus,
  },
  {
    step: 5,
    title: 'Manage Fees and Payments',
    description: 'Generate fee invoices and track every collection.',
    detail:
      'Set up recurring fee schedules, record payments as they come in, and keep clear visibility on pending dues and expenses.',
    icon: CreditCard,
  },
  {
    step: 6,
    title: 'Manage Daily Operations',
    description: 'Run attendance, complaints, maintenance, mess, and laundry.',
    detail:
      'Keep daily hostel routines organized with structured attendance logs, issue tracking, visitor records, and service modules.',
    icon: ClipboardCheck,
  },
  {
    step: 7,
    title: 'Monitor Reports',
    description: 'Review occupancy, collections, and branch performance.',
    detail:
      'Use centralized reports and analytics to track bed utilization, financial health, and operational activity across branches.',
    icon: BarChart3,
  },
];
