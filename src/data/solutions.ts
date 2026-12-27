import type { LucideIcon } from 'lucide-react';
import { Home, Building, Landmark, Network } from 'lucide-react';

export interface SolutionTier {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  idealFor: string[];
  capabilities: string[];
}

export const solutionsData: SolutionTier[] = [
  {
    id: 'small-hostels',
    badge: 'Single Property',
    title: 'Small Hostels',
    subtitle: 'Move beyond paper registers and scattered spreadsheets.',
    description:
      'Designed for independent hostel owners who want a clean, reliable system to manage student records, room occupancy, and monthly fees without administrative overhead.',
    icon: Home,
    idealFor: [
      'Independent student hostels',
      'Owner-operated boarding houses',
      'Properties transitioning from manual registers',
    ],
    capabilities: [
      'Organized student profiles and guardian records',
      'Simple room and bed allocation tracking',
      'Monthly fee invoicing and payment status',
      'Quick daily overview of vacant beds and dues',
    ],
  },
  {
    id: 'medium-hostels',
    badge: 'Growing Operations',
    title: 'Medium-Sized Hostels',
    subtitle: 'Coordinate staff, daily operations, and fee collection with structure.',
    description:
      'Built for established hostels with dedicated wardens, housekeeping, and mess or laundry services that need consistent workflows across every shift.',
    icon: Building,
    idealFor: [
      'Multi-floor student hostels',
      'Hostels with dedicated wardens and office staff',
      'Properties offering mess or laundry services',
    ],
    capabilities: [
      'Role-based access for managers, wardens, and accountants',
      'Attendance, visitor, and complaint tracking',
      'Mess, laundry, and expense management modules',
      'Clear financial summaries and overdue fee visibility',
    ],
  },
  {
    id: 'large-hostels',
    badge: 'High-Capacity Properties',
    title: 'Large Hostel Businesses',
    subtitle: 'Maintain complete control across hundreds of beds and high resident turnover.',
    description:
      'Engineered for large-scale hostel facilities where accuracy, fast onboarding, and strict financial accountability are critical to daily operations.',
    icon: Landmark,
    idealFor: [
      'Large university-area student residences',
      'Multi-building hostel complexes',
      'High-occupancy commercial hostels',
    ],
    capabilities: [
      'Building, floor, room, and bed-level capacity mapping',
      'Structured admissions and fast bed transfers',
      'Centralized complaint and maintenance resolution tracking',
      'Detailed operational and financial reporting',
    ],
  },
  {
    id: 'multi-branch',
    badge: 'Enterprise Scale',
    title: 'Multi-Branch Hostel Operations',
    subtitle: 'Oversee every branch from one unified management platform.',
    description:
      'Created for hostel management companies and expanding operators who need standardized processes across multiple locations with centralized owner visibility.',
    icon: Network,
    idealFor: [
      'Hostel chains and management companies',
      'Operators running hostels across multiple cities or campuses',
      'Owners delegating daily management to branch teams',
    ],
    capabilities: [
      'Centralized multi-branch dashboard and oversight',
      'Branch-isolated staff permissions and operations',
      'Consistent fee, occupancy, and reporting standards',
      'Scalable onboarding as new branches open',
    ],
  },
];
