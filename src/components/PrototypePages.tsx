/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { type ReactNode, useLayoutEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  CalendarCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Layers,
  Lightbulb,
  Palette,
  Play,
  RefreshCw,
  Share2,
  TrendingUp,
  Video,
  type LucideIcon,
} from 'lucide-react';
import { ContactForm } from './ContactForm';

export type PageId =
  | 'home'
  | 'services'
  | 'packages'
  | 'resources'
  | 'about'
  | 'contact'
  | 'how-coastmark-can-help';
type PackageTabId = 'admin' | 'social' | 'growth' | 'complete';
type ResourceTabId = 'tips' | 'case-studies' | 'videos' | 'documents';

interface PrototypePageProps {
  page: Exclude<PageId, 'home'>;
}

const PAGE_TITLES: Record<Exclude<PageId, 'home'>, string> = {
  services: 'Services',
  packages: 'Packages',
  resources: 'Resources',
  about: 'Welcome to Coastmark Business Studio',
  contact: 'Contact',
  'how-coastmark-can-help': 'How Coastmark Can Help.',
};

interface ResourceTipItem {
  id: string;
  title: string;
  thumbnailSrc?: string;
  thumbnailAlt?: string;
  downloadHref?: string;
  downloadFilename?: string;
}

const RESOURCE_TIPS: readonly ResourceTipItem[] = [
  {
    id: 'weekly-administrative-checklist',
    title: 'Weekly Administrative Checklist',
    thumbnailSrc: '/assets/aistudio/file_00000000f0ec81f584bf884e4545ba3d_3ec5a997.png',
    thumbnailAlt:
      'Coastmark Business Studio Weekly Administrative Checklist downloadable tip sheet thumbnail.',
    downloadHref: '/assets/aistudio/file_00000000229081f59feee165a05e5079_9d28e23b.png',
    downloadFilename: 'Coastmark-Weekly-Administrative-Checklist.png',
  },
  {
    id: 'brand-consistency-quick-reference',
    title: 'Brand Consistency Quick-Reference Sheet',
    thumbnailSrc: '/assets/aistudio/file_00000000786c81f5b7a5dde702eca22c_8bf84745.png',
    thumbnailAlt:
      'Coastmark Business Studio Brand Consistency Quick-Reference Sheet downloadable tip sheet thumbnail.',
    downloadHref: '/assets/aistudio/file_000000005ac081f589f88c8ac2578572_265d8760.png',
    downloadFilename: 'Coastmark-Brand-Consistency-Quick-Reference-Sheet.png',
  },
  {
    id: 'preparing-to-hand-off-tasks',
    title: 'Preparing to Hand Off Tasks',
    thumbnailSrc: '/assets/aistudio/file_00000000c61c81f5bf3cc3378a9b9c0c_853ba12e.png',
    thumbnailAlt:
      'Coastmark Business Studio Preparing to Hand Off Tasks downloadable tip sheet thumbnail.',
    downloadHref: '/assets/aistudio/file_00000000d36081f58a5b35117bb35fde_43dfe39f.png',
    downloadFilename: 'Coastmark-Preparing-to-Hand-Off-Tasks.png',
  },
  {
    id: 'brand-digital-readiness-check',
    title: 'Brand & Digital Readiness Check',
    thumbnailSrc: '/assets/aistudio/file_000000000b7881f58ab6720788eb1b31_ebd5ec9c.png',
    thumbnailAlt:
      'Coastmark Business Studio Brand & Digital Readiness Check downloadable tip sheet thumbnail.',
    downloadHref: '/assets/aistudio/file_000000006b6881f58798673ec1973b57_c41bb56d.png',
    downloadFilename: 'Coastmark-Brand-and-Digital-Readiness-Check.png',
  },
];

const RESOURCE_TABS: readonly {
  id: ResourceTabId;
  label: string;
  icon: LucideIcon;
}[] = [
  { id: 'tips', label: 'Tips', icon: Lightbulb },
  { id: 'case-studies', label: 'Case Studies', icon: Briefcase },
  { id: 'videos', label: 'Videos', icon: Video },
  { id: 'documents', label: 'Documents', icon: FileText },
];

const RESOURCE_VIDEOS = [
  {
    id: 'business-behind-your-business',
    title: 'The Business Behind Your Business',
    caption: 'Watch on YouTube',
    href: 'https://youtu.be/VG1tGiNJHAA',
    imageSrc: '/assets/aistudio/coastmark_thumbnail_60352c01.jpg',
    imageAlt:
      'Coastmark Business Studio — The Business Behind Your Business: The hidden workload and the growing need for support.',
    orientation: 'landscape',
  },
  {
    id: 'importance-of-branding',
    title: 'The Importance of Branding',
    caption: 'Watch on YouTube',
    href: 'https://youtube.com/shorts/ufc41xZe5cA?feature=share',
    imageSrc: '/assets/aistudio/Branding__84b3c4fc',
    imageAlt:
      'Coastmark Business Studio — The Importance of Branding YouTube Short.',
    orientation: 'portrait',
  },
  {
    id: 'welcome-coastmark',
    title: 'Welcome',
    caption: 'Watch on YouTube',
    href: 'https://youtube.com/shorts/FhXi-8y-lQo?feature=share',
    imageSrc: '/assets/aistudio/Welcome_8311c355',
    imageAlt: 'Coastmark Business Studio — Welcome YouTube Short.',
    orientation: 'portrait',
  },
  {
    id: 'details-getting-you-down',
    title: 'Details getting you down?',
    caption: 'Watch on YouTube',
    href: 'https://youtube.com/shorts/_qzn1EzejE8?feature=share',
    imageSrc: '/assets/aistudio/Details__3b4bb568',
    imageAlt: 'Coastmark Business Studio — Details getting you down? YouTube Short.',
    orientation: 'portrait',
  },
  {
    id: 'vendor-fatigue',
    title: 'Vendor Fatigue',
    caption: 'Watch on YouTube',
    href: 'https://youtube.com/shorts/nkwJ3zqsLvc?feature=share',
    imageSrc: '/assets/aistudio/Vendor_Fatigue__dc861706',
    imageAlt: 'Coastmark Business Studio — Vendor Fatigue YouTube Short.',
    orientation: 'portrait',
  },
] as const;

interface ResourceDocumentItem {
  id: string;
  title: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  actionLabel: string;
}

const COASTMARK_RESEARCH_PAPERS: readonly ResourceDocumentItem[] = [
  {
    id: 'business-behind-your-business',
    title: 'The Business Behind Your Business',
    href: '/assets/aistudio/01_Coastmark_Small_Business_Support_Research_Report_e05b95f8.pdf',
    imageSrc: '/assets/aistudio/01-business-behind-your-business-thumbnail_1__12a87d30.png',
    imageAlt:
      'Coastmark Business Studio Research Paper 01 — The Business Behind Your Business cover.',
    actionLabel: 'Open PDF',
  },
  {
    id: 'social-media-burden',
    title: 'The Small Business Social Media Burden',
    href: '/assets/aistudio/02_Coastmark_Social_Media_Burden_Research_Report_6fce62b1.pdf',
    imageSrc: '/assets/aistudio/02-social-media-burden-thumbnail_1__ecade03e.png',
    imageAlt:
      'Coastmark Business Studio Research Paper 02 — The Small Business Social Media Burden cover.',
    actionLabel: 'Open PDF',
  },
  {
    id: 'cost-of-keeping-up',
    title: 'The Cost of Keeping Up',
    href: '/assets/aistudio/03_Coastmark_Research_The_Cost_of_Keeping_Up_2f276663.pdf',
    imageSrc: '/assets/aistudio/03-cost-of-keeping-up-thumbnail_1__c2a3c718.png',
    imageAlt:
      'Coastmark Business Studio Research Paper 03 — The Cost of Keeping Up cover.',
    actionLabel: 'Open PDF',
  },
  {
    id: 'human-side-of-ai',
    title: 'The Human Side of Artificial Intelligence',
    href: '/assets/aistudio/04_Coas7tmark_Research_04_The_Human_Side_of_AI_1__ed154704.pdf',
    imageSrc: '/assets/aistudio/04-human-side-of-ai-thumbnail_1__a7e7306a.png',
    imageAlt:
      'Coastmark Business Studio Research Paper 04 — The Human Side of Artificial Intelligence cover.',
    actionLabel: 'Open PDF',
  },
  {
    id: 'beyond-the-website',
    title: 'Beyond the Website',
    href: '/assets/aistudio/05_Coastmark_Research_Paper_05_Beyond_the_Website_Reformatted_4f30ed6b.pdf',
    imageSrc: '/assets/aistudio/05-beyond-the-website-thumbnail_1__8664b631.png',
    imageAlt:
      'Coastmark Business Studio Research Paper 05 — Beyond the Website cover.',
    actionLabel: 'Open PDF',
  },
];

const COASTMARK_SAMPLE_DOCUMENTS: readonly ResourceDocumentItem[] = [
  {
    id: 'discovery-questionnaire-sample',
    title: 'Discovery Questionnaire',
    href: '/assets/aistudio/02_sample_Coastmark_Discovery_Questionnaire_Revised_6dd661b3.pdf',
    imageSrc: '/assets/aistudio/02_2839a8cf.png',
    imageAlt:
      'Coastmark Business Studio Client Services 02 — Sample Discovery Questionnaire cover.',
    actionLabel: 'Open Sample PDF',
  },
  {
    id: 'individual-service-schedule-sample',
    title: 'Individual Service Schedule',
    href: '/assets/aistudio/04_sample_Coastmark_Individual_Service_Schedule_66ee29a9.pdf',
    imageSrc: '/assets/aistudio/04_c63238d7.png',
    imageAlt:
      'Coastmark Business Studio Client Services 04 — Sample Individual Service Schedule cover.',
    actionLabel: 'Open Sample PDF',
  },
  {
    id: 'mutual-confidentiality-agreement-sample',
    title: 'Mutual Confidentiality Agreement',
    href: '/assets/aistudio/06_sample_Coastmark_Mutual_Confidentiality_Agreement_0b887e36.pdf',
    imageSrc: '/assets/aistudio/06_ae9d3b75.png',
    imageAlt:
      'Coastmark Business Studio Client Services 06 — Sample Mutual Confidentiality Agreement cover.',
    actionLabel: 'Open Sample PDF',
  },
  {
    id: 'monthly-client-activity-report-sample',
    title: 'Monthly Client Activity Report',
    href: '/assets/aistudio/07_sample_Coastmark_Monthly_Client_Activity_Report_86b9a508.pdf',
    imageSrc: '/assets/aistudio/07_4a4d3f6d.png',
    imageAlt:
      'Coastmark Business Studio Client Services 07 — Sample Monthly Client Activity Report cover.',
    actionLabel: 'Open Sample PDF',
  },
  {
    id: 'coastmark-overview-leaflet',
    title: 'Coastmark Overview Leaflet',
    href: '/assets/aistudio/Coastmark_Leaflet_6_Page_f6054938.pdf',
    imageSrc: '/assets/aistudio/file_000000001a1481f594df29af77b09316_06d6ed1b.png',
    imageAlt:
      'Coastmark Business Studio Overview Leaflet — Your business. Better supported.',
    actionLabel: 'Open PDF',
  },
];

const PACKAGE_TABS: readonly {
  id: PackageTabId;
  label: string;
  panelTitle: string;
  icon: LucideIcon;
}[] = [
  {
    id: 'admin',
    label: 'Administrative Support',
    panelTitle: 'Administrative Support',
    icon: CalendarCheck,
  },
  {
    id: 'social',
    label: 'Social Media Support',
    panelTitle: 'Social Media Support',
    icon: Share2,
  },
  {
    id: 'growth',
    label: 'Growth Support',
    panelTitle: 'Growth Support',
    icon: TrendingUp,
  },
  {
    id: 'complete',
    label: 'Complete Support',
    panelTitle: 'Complete Support',
    icon: Layers,
  },
];

const ADMIN_SUPPORT_ITEMS = [
  'Organization',
  'Calendar and appointment scheduling',
  'Data entry and record keeping',
  'Document creation and formatting',
  'Digital file and folder organization',
  'Customer inquiry follow-ups',
  'General administrative assistance',
] as const;

const SOCIAL_MEDIA_SUPPORT_ITEMS = [
  'Facebook and Instagram management',
  'Up to 8 posts per month',
  'Up to 8 original standard graphics per month',
  'Content planning and scheduling',
  'Caption writing and relevant hashtags',
  'Basic monthly performance overview',
] as const;

const GROWTH_SUPPORT_ITEMS = [
  'Up to 12 posts per month across Facebook and Instagram',
  'Up to 12 standard original graphics',
  'Expanded promotional content',
  'Basic website content updates',
  'Google Business Profile updates',
  'Local SEO support',
  'Monthly performance tracking and recommendations',
] as const;

const COMPLETE_SUPPORT_ITEMS = [
  'Up to 16 posts per month across Facebook and Instagram',
  'Up to 16 standard original graphics',
  'Expanded promotional content',
  'Website content maintenance',
  'Google Business Profile maintenance',
  'Local SEO support',
  'Monthly strategy and performance review',
] as const;

const GENERAL_REVISIONS_PARAGRAPHS = [
  'One revision round means one consolidated list of requested changes submitted by the client.',
  'Minor wording, color, image, and layout adjustments are included in that round.',
  'A complete redesign, new concept, or change in direction after approval is additional work.',
  'Additional revisions require client approval and a separate estimate.',
  'Logo concepts, logo revisions, and final deliverables are defined in the individual logo project agreement.',
  'Full website projects have their own scope, timeline, revision allowance, and price.',
] as const;

const GENERAL_HOURS_BUDGETS_PARAGRAPHS = [
  'Monthly hours are limited to the selected package allowance.',
  'All meetings, planning, communication, revisions, production, and reporting count toward the monthly hours.',
  'Unused hours do not roll over.',
  'Additional hours require approval before work begins.',
  'Additional hourly rate: $75/hour.',
  'Advertising budgets, premium software, subscriptions, and third-party expenses are separate.',
  'Clients provide necessary content, access, approvals, and materials on time.',
  'Monthly work summaries are provided.',
] as const;

const GENERAL_DEFINITIONS_ITEMS = [
  {
    term: 'Posts versus graphics:',
    description:
      'A post shared on both Facebook and Instagram counts as one post, not two.',
  },
  {
    term: 'Standard graphics:',
    description:
      'The included allowance covers single-image designs, not multi-slide carousels or elaborate campaign designs.',
  },
  {
    term: 'Website maintenance:',
    description:
      'Routine updates only. New pages, functionality, redesigns, and technical troubleshooting are separately quoted.',
  },
] as const;

interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  summary: readonly string[];
}

const CASE_STUDIES: readonly CaseStudy[] = [
  {
    id: 'daily-crumb-bakery',
    title: 'The Daily Crumb Bakery',
    subtitle: 'Damariscotta, Maine · Artisan Bakery',
    imageSrc: '/assets/aistudio/cs1_c23295a2.png',
    imageAlt:
      'Case study illustrating how Coastmark Business Studio supports The Daily Crumb Bakery',
    summary: [
      'Owner Daniel Foster takes pride in creating fresh, artisan breads and pastries each day in Damariscotta, Maine—but after early mornings and busy days in the bakery, there was little time left to promote specials, announce new products, or keep a consistent online presence.',
      'Coastmark Business Studio provides practical, creative support to create a consistent look for menus and promotions, design eye-catching graphics and seasonal flyers, manage a regular social media schedule, keep website information current, and organize catering inquiries and customer communications.',
    ],
  },
  {
    id: 'turner-home-improvements',
    title: 'Turner Home Improvements',
    subtitle: 'Brunswick, Maine · Residential Contracting',
    imageSrc: '/assets/aistudio/Cs2_a031a24e',
    imageAlt:
      'Case study illustrating how Coastmark Business Studio supports Turner Home Improvements',
    summary: [
      'Owner Mike Turner’s residential contracting business in Brunswick, Maine was growing, but day-to-day details—customer inquiries, estimates, scheduling, and marketing—were taking up too much time and often waited until evenings and weekends.',
      'Coastmark Business Studio provides combined support to manage inquiries and follow-ups, coordinate quotes, estimates, and project scheduling, create professional branded materials, keep the website looking its best, and showcase completed projects consistently on social media.',
    ],
  },
  {
    id: 'foster-business-solutions',
    title: 'Foster Business Solutions',
    subtitle: 'Augusta, Maine · Business Support & Operations',
    imageSrc: '/assets/aistudio/Cs3_d6733871.png',
    imageAlt:
      'Case study illustrating how Coastmark Business Studio supports Foster Business Solutions',
    summary: [
      'Owner Rebecca Foster provides administrative and operational support to other small businesses in Augusta, Maine, but managing her own inquiries, appointments, client materials, and marketing was taking valuable time away from client work.',
      'Coastmark Business Studio steps in as behind-the-scenes support to handle business inquiries and client communications, coordinate appointments and schedules, create branded client materials, maintain the website, and run an informative social media presence.',
    ],
  },
  {
    id: 'northstar-bookkeeping',
    title: 'Northstar Bookkeeping',
    subtitle: 'Augusta, Maine · Bookkeeping & Administrative Support',
    imageSrc: '/assets/aistudio/Cs4_6bc44d1b.png',
    imageAlt:
      'Case study illustrating how Coastmark Business Studio supports Northstar Bookkeeping',
    summary: [
      'Rebecca Hayes is an independent bookkeeper in Augusta, Maine with a growing client base. Managing inquiries, appointments, onboarding paperwork, and general communication was pulling time away from client work while her website and materials needed a more consistent look.',
      'Coastmark Business Studio organizes inquiries and communications, manages scheduling, develops client onboarding materials and branded documents, refreshes website content, and maintains a professional social media presence.',
    ],
  },
  {
    id: 'harbor-street-cafe',
    title: 'Harbor Street Café',
    subtitle: 'Rockland, Maine · Café & Bakery',
    imageSrc: '/assets/aistudio/Cs5_8dc8312d.png',
    imageAlt:
      'Case study illustrating how Coastmark Business Studio supports Harbor Street Café',
    summary: [
      'Owner David Collins runs a popular café in downtown Rockland, Maine—but between managing daily operations, staff schedules, and customer needs, he had little time left for marketing, updating the menu, or keeping his online presence active.',
      'Coastmark Business Studio provides combined support to manage inbox and customer inquiries, coordinate staff and service schedules, design menus and promotional materials, keep the website current with menu updates, and schedule engaging social media content.',
    ],
  },
  {
    id: 'willow-and-bloom-florist',
    title: 'Willow & Bloom Florist',
    subtitle: 'Bath, Maine · Floral Design & Events',
    imageSrc: '/assets/aistudio/cs6_1a09593c.png',
    imageAlt:
      'Case study illustrating how Coastmark Business Studio supports Willow & Bloom Florist',
    summary: [
      'Owner Sarah Mitchell’s florist shop in Bath, Maine was thriving, but day-to-day order inquiries, event scheduling, customer communications, and keeping up with an online presence were taking up too much of her time while running the shop.',
      'Coastmark Business Studio manages customer inquiries and order communications, coordinates event details and schedules, creates eye-catching graphics and promotional materials, keeps the website current with seasonal offerings, and publishes consistent social media updates.',
    ],
  },
  {
    id: 'pine-and-harbor-guesthouse',
    title: 'Pine & Harbor Guesthouse',
    subtitle: 'Camden, Maine · Coastal Hospitality',
    imageSrc: '/assets/aistudio/cs7_2dcda93e.png',
    imageAlt:
      'Case study illustrating how Coastmark Business Studio supports Pine & Harbor Guesthouse',
    summary: [
      'Owner Margaret Ellis runs a charming eight-room guesthouse overlooking Maine’s coastline in Camden. As bookings increased, she found herself spending evenings behind her computer handling emails, inquiries, promotions, and website updates instead of welcoming guests.',
      'Coastmark Business Studio manages guest correspondence and booking inquiries, organizes reservations and key records, improves website content, designs seasonal promotions and branded materials, and maintains an engaging social media presence.',
    ],
  },
  {
    id: 'saltwater-clay-studio',
    title: 'Saltwater Clay Studio',
    subtitle: 'Belfast, Maine · Artisan Retail',
    imageSrc: '/assets/aistudio/cs8_64745aa9.png',
    imageAlt:
      'Case study illustrating how Coastmark Business Studio supports Saltwater Clay Studio',
    summary: [
      'Ceramic artist Emma Brooks creates handmade pottery inspired by Maine’s coastline in Belfast, Maine, but her business presentation hadn’t kept pace with her creativity—product photos varied in quality, social posts were irregular, and her website no longer reflected her growing collection.',
      'Coastmark Business Studio builds a consistent visual identity, helps showcase new pieces and collections, refreshes website content, runs a planned social media schedule highlighting studio life and seasonal gift ideas, and provides administrative support for inquiries and orders.',
    ],
  },
  {
    id: 'happy-tails-grooming',
    title: 'Happy Tails Grooming',
    subtitle: 'Topsham, Maine · Pet Services',
    imageSrc: '/assets/aistudio/cs9_79281e6d.png',
    imageAlt:
      'Case study illustrating how Coastmark Business Studio supports Happy Tails Grooming',
    summary: [
      'At Topsham neighborhood pet salon Happy Tails Grooming, growing appointment requests, schedule changes, and customer messages frequently interrupted grooming appointments, leaving owner Rachel little time to promote additional services and seasonal offers.',
      'Coastmark Business Studio provides appointment management and scheduling support, handles customer communications and reminder messages, creates branded promotional materials and special offers, and keeps social media content consistent and engaging.',
    ],
  },
  {
    id: 'greenline-property-care',
    title: 'Greenline Property Care',
    subtitle: 'Freeport, Maine · Landscaping & Property Maintenance',
    imageSrc: '/assets/aistudio/cs10_915cab35.png',
    imageAlt:
      'Case study illustrating how Coastmark Business Studio supports Greenline Property Care',
    summary: [
      'As Jason’s Freeport, Maine landscaping business grew, it became harder to stay on top of customer inquiries, schedule appointments, and send estimates on time—and fitting in a consistent marketing presence after a full day outdoors proved difficult.',
      'Coastmark Business Studio acts as a single point of contact to manage customer inquiries, organize appointments, create professional estimate and invoice templates, deliver branded promotional materials, and showcase completed projects and seasonal services on social media.',
    ],
  },
];

function FileTabFolder<T extends string>({
  tabs,
  activeTab,
  onSelectTab,
  ariaLabel,
  idPrefix,
  className = 'mt-10 sm:mt-12',
  children,
}: {
  tabs: readonly { id: T; label: string; icon: LucideIcon }[];
  activeTab: T;
  onSelectTab: (id: T) => void;
  ariaLabel: string;
  idPrefix: string;
  className?: string;
  children: ReactNode;
}) {
  const [compactTabs, setCompactTabs] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    let cancelled = false;
    const updateTabLayout = () => {
      if (cancelled) return;
      const container = containerRef.current;
      const measureRow = measureRef.current;
      if (!container || !measureRow) return;

      const requiredWidth = Math.ceil(measureRow.getBoundingClientRect().width);
      const availableWidth = container.clientWidth;
      const shouldCompact = requiredWidth > availableWidth;
      setCompactTabs((prev) => (prev === shouldCompact ? prev : shouldCompact));
    };

    updateTabLayout();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateTabLayout)
        : null;

    if (resizeObserver) {
      if (containerRef.current) {
        resizeObserver.observe(containerRef.current);
      }
      if (measureRef.current) {
        resizeObserver.observe(measureRef.current);
      }
    }

    window.addEventListener('resize', updateTabLayout);
    document.fonts?.ready?.then(updateTabLayout);

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      window.removeEventListener('resize', updateTabLayout);
    };
  }, [tabs]);

  return (
    <div ref={containerRef} className={`${className} relative`}>
      <div
        aria-hidden="true"
        className="pointer-events-none invisible absolute inset-x-0 top-0 h-0 overflow-hidden"
      >
        <div
          ref={measureRef}
          className="inline-flex items-end gap-1 sm:gap-1.5 whitespace-nowrap"
        >
          {tabs.map((tab) => {
            const TabIcon = tab.icon;
            return (
              <span
                key={tab.id}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 min-h-[40px] text-xs lg:text-sm font-medium rounded-t-xl border whitespace-nowrap"
              >
                <TabIcon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </span>
            );
          })}
        </div>
      </div>

      <div
        role="tablist"
        aria-label={ariaLabel}
        className="flex flex-nowrap items-end justify-end gap-1 sm:gap-1.5 relative z-10 -mb-px"
      >
        {tabs.map((tab) => {
          const isSelected = activeTab === tab.id;
          const TabIcon = tab.icon;
          return (
            <button
              key={tab.id}
              id={`${idPrefix}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`${idPrefix}-panel-${tab.id}`}
              aria-label={tab.label}
              title={compactTabs ? tab.label : undefined}
              onClick={() => onSelectTab(tab.id)}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[40px] text-xs lg:text-sm font-medium rounded-t-xl border whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] ${
                compactTabs ? 'px-3.5 sm:px-4' : 'px-3 sm:px-4'
              } ${
                isSelected
                  ? 'py-2.5 bg-[#F8FAFC] text-[#052954] border-[#D4DCE4] border-b-[#F8FAFC] relative z-10'
                  : 'py-2 bg-[#E8EEF3]/85 text-[#3B5572] border-[#D4DCE4] hover:text-[#052954] hover:bg-[#EFF4F8]'
              }`}
            >
              <TabIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              {!compactTabs && <span>{tab.label}</span>}
            </button>
          );
        })}
      </div>

      <div
        id={`${idPrefix}-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`${idPrefix}-tab-${activeTab}`}
        className="rounded-b-xl rounded-tl-xl rounded-tr-none bg-[#F8FAFC] border border-[#D4DCE4] p-6 sm:p-8"
      >
        {children}
      </div>
    </div>
  );
}

function CaseStudiesShowcase({
  selectedCaseStudy,
  onSelectCaseStudy,
  nestedInFolder = false,
}: {
  selectedCaseStudy: CaseStudy;
  onSelectCaseStudy: (id: string) => void;
  nestedInFolder?: boolean;
}) {
  const panelSurface = nestedInFolder ? 'bg-white' : 'bg-[#F8FAFC]';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        <div
          aria-label="Case study gallery"
          className={`lg:col-span-3 rounded-xl ${panelSurface} border border-[#D4DCE4] p-3 sm:p-4`}
        >
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#3B5572] mb-2.5">
            Case Studies
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 max-h-[340px] lg:max-h-[720px] overflow-y-auto p-1 -m-1">
            {CASE_STUDIES.map((study) => {
              const isSelected = study.id === selectedCaseStudy.id;
              return (
                <button
                  key={study.id}
                  type="button"
                  onClick={() => onSelectCaseStudy(study.id)}
                  aria-pressed={isSelected}
                  className={`w-full flex items-center gap-2.5 text-left rounded-lg border p-1.5 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] ${
                    isSelected
                      ? 'bg-white border-[#052954] ring-2 ring-[#052954]/15 shadow-xs'
                      : `${nestedInFolder ? 'bg-[#F8FAFC]/80' : 'bg-white/80'} border-[#D4DCE4] hover:bg-white hover:border-[#9EB0C4]`
                  }`}
                >
                  <div className="w-14 h-14 shrink-0 overflow-hidden rounded-md bg-transparent">
                    <img
                      src={study.imageSrc}
                      alt={study.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full block object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#052954] leading-snug">
                      {study.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#3B5572] leading-tight truncate">
                      {study.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`lg:col-span-9 rounded-xl ${panelSurface} border border-[#D4DCE4] p-4 sm:p-6 space-y-5`}
        >
          <div className="overflow-hidden rounded-2xl bg-transparent drop-shadow-[0_1px_4px_rgba(5,41,84,0.08)]">
            <img
              src={selectedCaseStudy.imageSrc}
              alt={selectedCaseStudy.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-auto block"
            />
          </div>

          <div className="space-y-3">
            <div>
              <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#052954]">
                {selectedCaseStudy.title}
              </h3>
              <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#3B5572]">
                {selectedCaseStudy.subtitle}
              </p>
            </div>

            <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#2A496B]">
              {selectedCaseStudy.summary.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-[#E2E8F0]">
        <p className="text-xs font-light text-[#5A718B]">
          We take client privacy seriously, the case studies are fictionalized.
        </p>
      </div>
    </div>
  );
}

function DocumentThumbnailCard({
  doc,
  className = '',
}: {
  doc: ResourceDocumentItem;
  className?: string;
}) {
  return (
    <a
      href={doc.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group rounded-2xl bg-white border border-[#D4DCE4] p-2.5 sm:p-3 flex flex-col justify-between gap-2.5 shadow-2xs hover:border-[#052954]/45 hover:shadow-sm transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] ${className}`}
    >
      <div className="aspect-[17/22] rounded-xl border border-[#D4DCE4] bg-white overflow-hidden">
        <img
          src={doc.imageSrc}
          alt={doc.imageAlt}
          referrerPolicy="no-referrer"
          className="w-full h-full block object-contain transition-transform duration-200 group-hover:scale-[1.01]"
        />
      </div>

      <div className="flex flex-col gap-1 px-0.5">
        <h3 className="text-xs sm:text-sm font-semibold tracking-tight text-[#052954] leading-snug">
          {doc.title}
        </h3>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#3B5572] group-hover:text-[#052954]">
          <span>{doc.actionLabel}</span>
          <ExternalLink className="w-3 h-3" aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}

function DocumentsSection() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const scrollResearchPapers = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const distance = Math.max(container.clientWidth * 0.75, 240);
    container.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#052954]">
              Coastmark Research Papers
            </h2>
            <p className="mt-1 text-sm text-[#2A496B] max-w-[65ch]">
              Research reports and publications exploring small business operations, digital presence, and support.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollResearchPapers('left')}
              aria-label="Scroll Coastmark Research Papers left"
              className="w-9 h-9 rounded-lg bg-white border border-[#D4DCE4] text-[#052954] flex items-center justify-center hover:bg-[#E8EEF3] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollResearchPapers('right')}
              aria-label="Scroll Coastmark Research Papers right"
              className="w-9 h-9 rounded-lg bg-white border border-[#D4DCE4] text-[#052954] flex items-center justify-center hover:bg-[#E8EEF3] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth"
        >
          {COASTMARK_RESEARCH_PAPERS.map((paper) => (
            <DocumentThumbnailCard
              key={paper.id}
              doc={paper}
              className="w-[46%] sm:w-[31%] lg:w-[23.5%] shrink-0 snap-start"
            />
          ))}
        </div>
      </div>

      <div className="pt-6 border-t border-[#D4DCE4] space-y-4">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#052954]">
            Sample Documents &amp; Brochure
          </h2>
          <p className="mt-1 text-sm text-[#2A496B] max-w-[65ch]">
            Examples of onboarding, service scheduling, confidentiality, monthly reporting, and the Coastmark overview leaflet.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 items-start">
          {COASTMARK_SAMPLE_DOCUMENTS.map((doc) => (
            <DocumentThumbnailCard key={doc.id} doc={doc} />
          ))}
        </div>
      </div>
    </div>
  );
}

// SEO & AEO: Renders semantic section landmarks (<section>, <h1>-<h3>, <article>) and clear entity/FAQ copy
// aligned with the Schema.org ProfessionalService, OfferCatalog, and FAQPage JSON-LD in index.html.
export function PrototypePage({ page }: PrototypePageProps) {
  const title = PAGE_TITLES[page];
  const [activePackageTab, setActivePackageTab] = useState<PackageTabId>('admin');
  const [activeResourceTab, setActiveResourceTab] = useState<ResourceTabId>('tips');
  const [selectedCaseStudyId, setSelectedCaseStudyId] = useState<string>(CASE_STUDIES[0].id);
  const [expandedInfoPanels, setExpandedInfoPanels] = useState<{
    revisions: boolean;
    hoursBudgets: boolean;
    definitions: boolean;
  }>({
    revisions: false,
    hoursBudgets: false,
    definitions: false,
  });

  const activePackageLabel =
    PACKAGE_TABS.find((tab) => tab.id === activePackageTab)?.panelTitle ??
    'Administrative Support';
  const selectedCaseStudy =
    CASE_STUDIES.find((study) => study.id === selectedCaseStudyId) ?? CASE_STUDIES[0];

  return (
    <section
      id={page}
      aria-labelledby={`${page}-title`}
      className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 pt-3 sm:pt-4 pb-8 sm:pb-12"
    >
      <div className="bg-white rounded-2xl border border-[#D4DCE4] min-h-[380px] sm:min-h-[430px] lg:min-h-[480px] px-6 sm:px-10 md:px-12 lg:px-16 pt-6 sm:pt-8 md:pt-9 lg:pt-10 pb-8 sm:pb-10 md:pb-12">
        {/* Page Header (Welcome & Contact pages) */}
        {page !== 'packages' && page !== 'services' && (
          <div className="max-w-3xl">
            <h1
              id={`${page}-title`}
              className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-tight leading-[1.08] text-[#052954] text-balance"
            >
              {title}
            </h1>
            {page === 'about' ? (
              <p className="mt-3 text-lg sm:text-xl font-medium leading-relaxed text-[#3B5572]">
                <span className="block">You focus on building your business.</span>
                <span className="block">We’ll help take care of the details.</span>
              </p>
            ) : page === 'resources' ? (
              <p className="mt-3 text-lg sm:text-xl font-medium leading-relaxed text-[#3B5572]">
                Practical checklists and guides to help keep your business organized, visible, and moving forward.
              </p>
            ) : page === 'contact' ? (
              <p className="mt-3 text-lg sm:text-xl font-medium leading-relaxed text-[#3B5572]">
                If you&apos;d like to know more about our services and how we can help get in touch
              </p>
            ) : (
              <div className="mt-4 space-y-3 text-[15px] sm:text-base leading-[1.7] text-[#2A496B] max-w-[65ch]">
                <p>
                  It&apos;s often the everyday details that consume valuable time and hold a business back. Outsourcing can help, but managing multiple contractors creates challenges of its own.
                </p>
                <p>
                  Coastmark Business Studio simplifies everything, combining administrative and creative support through one dependable point of contact.
                </p>
                <p>Here are a few examples of how we can make a difference.</p>
              </div>
            )}
          </div>
        )}

        {/* Page-Specific Content & Minimalist Grayscale Placeholder Layouts */}
        {page === 'services' && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <h1
                  id={`${page}-title`}
                  className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-tight leading-[1.08] text-[#052954] text-balance"
                >
                  {title}
                </h1>
                <p className="mt-4 text-lg sm:text-xl font-medium leading-relaxed text-[#3B5572]">
                  Practical Support. Creative Solutions. More Time for Your Business.
                </p>

                <div className="mt-6 sm:mt-8 space-y-4 text-[15px] sm:text-base leading-[1.7] text-[#2A496B] max-w-[65ch]">
                  <p>
                    Running a successful business takes more than a great idea. Behind every growing business are countless tasks, responsibilities, and details that demand your time and attention.
                  </p>
                  <p>
                    We believe your time is best spent doing what you do best — building your business.
                  </p>
                  <p>
                    That’s why we offer a flexible combination of administrative support, social media management, and creative services, bringing together the practical and creative assistance small businesses need, all in one place.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-sm lg:max-w-none rounded-2xl overflow-hidden">
                  <img
                    src="/assets/aistudio/file_00000000604c81f59f6f255075a20d5f_2_3c9a9307.jpg"
                    alt="Coastmark Business Studio Service Menu"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block rounded-2xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl shadow-[inset_0_0_24px_14px_#ffffff] bg-[radial-gradient(ellipse_at_center,transparent_62%,rgba(255,255,255,0.45)_85%,#ffffff_100%)]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              <div className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-6 sm:p-7 flex flex-col">
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#E8EEF3] text-[#052954] flex items-center justify-center shrink-0">
                    <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-lg font-semibold tracking-tight text-[#052954] leading-snug">
                    Administrative Support
                  </h2>
                </div>
                <p className="text-sm font-medium text-[#0B3768] leading-snug">
                  Keeping your business organized and running smoothly.
                </p>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#2A496B]">
                  <p>
                    From managing emails and appointments to data entry, document preparation, and everyday business organization, Coastmark Business Studio takes care of the essential administrative tasks that keep your business moving.
                  </p>
                  <p>
                    Whether you need occasional assistance or ongoing support, we’re here to lighten your workload, improve efficiency, and give you more time to focus on growing your business.
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-6 sm:p-7 flex flex-col">
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#E8EEF3] text-[#052954] flex items-center justify-center shrink-0">
                    <Share2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-lg font-semibold tracking-tight text-[#052954] leading-snug">
                    Social Media Management
                  </h2>
                </div>
                <p className="text-sm font-medium text-[#0B3768] leading-snug">
                  Keeping your business connected, visible, and engaging.
                </p>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#2A496B]">
                  <p>
                    Building a strong social media presence takes time, creativity, and consistency. Coastmark Business Studio helps you stay connected with your audience through engaging content, professional graphics, and regular posting across your social media platforms.
                  </p>
                  <p>
                    Whether you’re looking to establish your online presence or maintain an existing one, we’ll help keep your business visible and your message consistent, giving you more time to focus on what you do best.
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] p-6 sm:p-7 flex flex-col">
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#E8EEF3] text-[#052954] flex items-center justify-center shrink-0">
                    <Palette className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-lg font-semibold tracking-tight text-[#052954] leading-snug">
                    Creative Services
                  </h2>
                </div>
                <p className="text-sm font-medium text-[#0B3768] leading-snug">
                  Bringing your ideas to life with professional, creative solutions.
                </p>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#2A496B]">
                  <p>
                    From eye-catching graphics and promotional materials to website design and branded content, Coastmark Business Studio helps your business make a lasting impression.
                  </p>
                  <p>
                    Whether you’re developing a new business identity, refreshing your marketing materials, or bringing a creative idea to life, we’ll work with you to create attractive, practical designs that reflect your brand and help your business stand out.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {page === 'packages' && (
          <>
            <div className="flex flex-col md:block md:flow-root">
              <div className="order-3 md:order-none relative mt-6 md:mt-0 mb-2 md:mb-4 md:ml-8 lg:ml-10 w-full max-w-md mx-auto md:mx-0 md:w-[44%] lg:w-[42%] md:float-right rounded-2xl overflow-hidden">
                <img
                  src="/assets/aistudio/file_00000000f8c081f5a94dfc822c2b6c76_2_4bbb803d.jpg"
                  alt="Coastmark Business Studio Complete Support package"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block rounded-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl shadow-[inset_0_0_24px_14px_#ffffff] bg-[radial-gradient(ellipse_at_center,transparent_62%,rgba(255,255,255,0.45)_85%,#ffffff_100%)]"
                />
              </div>

              <h1
                id={`${page}-title`}
                className="order-1 md:order-none font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-tight leading-[1.08] text-[#052954] text-balance"
              >
                {title}
              </h1>
              <h2 className="order-2 md:order-none mt-4 text-lg sm:text-xl font-medium leading-relaxed text-[#3B5572]">
                Why We Work with Packages
              </h2>

              <div className="order-4 md:order-none mt-6 sm:mt-8 space-y-4 text-[15px] sm:text-base leading-[1.7] text-[#2A496B]">
                <p>
                  At Coastmark Business Studio, we believe in clear pricing, dependable support, and lasting relationships. That&apos;s why we offer service packages rather than charging by the hour or quoting for every individual task.
                </p>
                <p>
                  Our packages give you predictable costs, a clear understanding of what&apos;s included, and the flexibility to access a range of services without constantly watching the clock.
                </p>
                <p>
                  Every business is different, so our packages can be tailored to your needs, giving you the right support at the right price.
                </p>
              </div>
            </div>

            <FileTabFolder
              tabs={PACKAGE_TABS}
              activeTab={activePackageTab}
              onSelectTab={setActivePackageTab}
              ariaLabel="Service package options"
              idPrefix="package"
            >
              <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#052954]">
                {activePackageLabel}
              </h3>

                {activePackageTab === 'admin' ? (
                  <>
                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm sm:text-[15px] leading-relaxed text-[#2A496B]">
                      {ADMIN_SUPPORT_ITEMS.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="text-[#8A9BAE] select-none">
                            •
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-5 border-t border-[#D4DCE4] flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 text-sm sm:text-[15px] text-[#2A496B]">
                      <div className="space-y-2">
                        <p>
                          <span className="font-semibold text-[#052954]">Graphics:</span> Not included.
                        </p>
                        <p>
                          <span className="font-semibold text-[#052954]">Revisions:</span> One revision round per document or project, where applicable.
                        </p>
                      </div>

                      <div className="ml-auto shrink-0 rounded-xl bg-white border border-[#D4DCE4] px-4 py-2.5 text-sm leading-relaxed text-[#2A496B] whitespace-nowrap">
                        <span className="font-semibold text-[#052954]">Monthly</span>
                        <br />
                        Hours : 6 <span className="mx-1.5 text-[#9EB0C4]">|</span> Fee : $400
                      </div>
                    </div>
                  </>
                ) : activePackageTab === 'social' ? (
                  <>
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#2A496B] max-w-[65ch]">
                      For businesses looking for consistent social media content and a more professional online presence.
                    </p>

                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm sm:text-[15px] leading-relaxed text-[#2A496B]">
                      {SOCIAL_MEDIA_SUPPORT_ITEMS.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="text-[#8A9BAE] select-none">
                            •
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-5 border-t border-[#D4DCE4] flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 text-sm sm:text-[15px] text-[#2A496B]">
                      <div className="space-y-2">
                        <p>
                          <span className="font-semibold text-[#052954]">Graphics:</span> One standard graphic per original post.
                        </p>
                        <p>
                          <span className="font-semibold text-[#052954]">Revisions:</span> One consolidated revision round per graphic.
                        </p>
                      </div>

                      <div className="ml-auto shrink-0 rounded-xl bg-white border border-[#D4DCE4] px-4 py-2.5 text-sm leading-relaxed text-[#2A496B] whitespace-nowrap">
                        <span className="font-semibold text-[#052954]">Monthly</span>
                        <br />
                        Hours : 10 <span className="mx-1.5 text-[#9EB0C4]">|</span> Fee : $400
                      </div>
                    </div>
                  </>
                ) : activePackageTab === 'growth' ? (
                  <>
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#2A496B] max-w-[65ch]">
                      For businesses ready to expand their digital presence and improve online visibility.
                    </p>

                    <p className="mt-5 text-sm sm:text-[15px] font-semibold text-[#052954]">
                      Includes Administrative and Social Media Support
                    </p>

                    <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm sm:text-[15px] leading-relaxed text-[#2A496B]">
                      {GROWTH_SUPPORT_ITEMS.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="text-[#8A9BAE] select-none">
                            •
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-5 border-t border-[#D4DCE4] flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 text-sm sm:text-[15px] text-[#2A496B]">
                      <div className="space-y-2">
                        <p>
                          <span className="font-semibold text-[#052954]">Graphics:</span> One standard graphic per original post.
                        </p>
                        <p>
                          <span className="font-semibold text-[#052954]">Revisions:</span> One consolidated revision round per graphic.
                        </p>
                        <p>
                          <span className="font-semibold text-[#052954]">Website:</span> Minor text, image, and content updates only.
                        </p>
                      </div>

                      <div className="ml-auto shrink-0 rounded-xl bg-white border border-[#D4DCE4] px-4 py-2.5 text-sm leading-relaxed text-[#2A496B] whitespace-nowrap">
                        <span className="font-semibold text-[#052954]">Monthly</span>
                        <br />
                        Hours : 12 <span className="mx-1.5 text-[#9EB0C4]">|</span> Fee : $800
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="mt-4 text-sm sm:text-[15px] font-semibold text-[#052954]">
                      Includes Administrative Support &amp; Social Media Support
                    </p>

                    <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm sm:text-[15px] leading-relaxed text-[#2A496B]">
                      {COMPLETE_SUPPORT_ITEMS.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="text-[#8A9BAE] select-none">
                            •
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-5 border-t border-[#D4DCE4] flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 text-sm sm:text-[15px] text-[#2A496B]">
                      <div className="space-y-2">
                        <p>
                          <span className="font-semibold text-[#052954]">Graphics:</span> One standard graphic per original post.
                        </p>
                        <p>
                          <span className="font-semibold text-[#052954]">Revisions:</span> One consolidated revision round per graphic.
                        </p>
                      </div>

                      <div className="ml-auto shrink-0 rounded-xl bg-white border border-[#D4DCE4] px-4 py-2.5 text-sm leading-relaxed text-[#2A496B] whitespace-nowrap">
                        <span className="font-semibold text-[#052954]">Monthly</span>
                        <br />
                        Hours : 20 <span className="mx-1.5 text-[#9EB0C4]">|</span> Fee : $1200
                      </div>
                    </div>
                  </>
                )}
            </FileTabFolder>

            <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-start">
                <div className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] flex flex-col">
                  <h3>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedInfoPanels((prev) => ({
                          ...prev,
                          revisions: !prev.revisions,
                        }))
                      }
                      aria-expanded={expandedInfoPanels.revisions}
                      aria-controls="package-info-revisions"
                      className="w-full px-4 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between gap-3 text-left rounded-xl cursor-pointer hover:bg-white/60 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-[#E8EEF3] text-[#052954] flex items-center justify-center shrink-0">
                          <RefreshCw className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="text-sm sm:text-base font-semibold tracking-tight text-[#052954]">
                          Revisions
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[#3B5572] transition-transform duration-200 ${
                          expandedInfoPanels.revisions ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {expandedInfoPanels.revisions && (
                    <div
                      id="package-info-revisions"
                      className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-[#2A496B]"
                    >
                      {GENERAL_REVISIONS_PARAGRAPHS.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] flex flex-col">
                  <h3>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedInfoPanels((prev) => ({
                          ...prev,
                          hoursBudgets: !prev.hoursBudgets,
                        }))
                      }
                      aria-expanded={expandedInfoPanels.hoursBudgets}
                      aria-controls="package-info-hours-budgets"
                      className="w-full px-4 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between gap-3 text-left rounded-xl cursor-pointer hover:bg-white/60 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-[#E8EEF3] text-[#052954] flex items-center justify-center shrink-0">
                          <Clock className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="text-sm sm:text-base font-semibold tracking-tight text-[#052954]">
                          Hours &amp; Budgets
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[#3B5572] transition-transform duration-200 ${
                          expandedInfoPanels.hoursBudgets ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {expandedInfoPanels.hoursBudgets && (
                    <div
                      id="package-info-hours-budgets"
                      className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-[#2A496B]"
                    >
                      {GENERAL_HOURS_BUDGETS_PARAGRAPHS.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-xl bg-[#F8FAFC] border border-[#D4DCE4] flex flex-col">
                  <h3>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedInfoPanels((prev) => ({
                          ...prev,
                          definitions: !prev.definitions,
                        }))
                      }
                      aria-expanded={expandedInfoPanels.definitions}
                      aria-controls="package-info-definitions"
                      className="w-full px-4 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between gap-3 text-left rounded-xl cursor-pointer hover:bg-white/60 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-[#E8EEF3] text-[#052954] flex items-center justify-center shrink-0">
                          <BookOpen className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="text-sm sm:text-base font-semibold tracking-tight text-[#052954]">
                          Definitions
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[#3B5572] transition-transform duration-200 ${
                          expandedInfoPanels.definitions ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {expandedInfoPanels.definitions && (
                    <div
                      id="package-info-definitions"
                      className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-[#2A496B]"
                    >
                      {GENERAL_DEFINITIONS_ITEMS.map((item) => (
                        <p key={item.term}>
                          <span className="font-semibold text-[#052954]">{item.term}</span>{' '}
                          {item.description}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
          </>
        )}

        {page === 'about' && (
          <div className="mt-8 sm:mt-10 flow-root text-[15px] sm:text-base leading-[1.7] text-[#2A496B]">
            <div className="mb-6 md:mb-4 md:ml-8 lg:ml-10 md:float-right w-full max-w-md mx-auto md:mx-0 md:w-[44%] lg:w-[40%] rounded-2xl overflow-hidden border border-[#D4DCE4] bg-neutral-100">
              <img
                src="/assets/aistudio/file_00000000720881f584621fdf046e5c7c_addd31ef.png"
                alt="Elizabeth and Paul of Coastmark Business Studio with team background details"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </div>

            <div className="space-y-4">
              <p>
                Running a business takes time, dedication, and attention to countless details. But those details shouldn’t get in the way of what matters most — growing your business.
              </p>
              <p>
                At Coastmark Business Studio, we provide practical, reliable, and personalized business support to help entrepreneurs, startups, and small business owners stay organized, work efficiently, and focus on their goals.
              </p>
              <p>
                Our hybrid approach brings together administrative assistance, social media management, and creative services under one roof. Rather than working with multiple providers, you can turn to Coastmark for a combination of everyday business support, digital presence management, and creative solutions tailored to your needs.
              </p>
              <p>
                Whether it’s keeping your business organized, maintaining your social media presence, developing engaging content, or helping bring a new idea to life, we’re here to make running your business a little easier.
              </p>
              <p>
                We understand that every business is different. That’s why we offer flexible services tailored to your individual needs, whether you’re looking for help with a specific project or ongoing support as your business grows.
              </p>
              <p>
                Think of us as an extra pair of hands, a fresh perspective, and a dependable partner in keeping your business moving forward.
              </p>
            </div>
          </div>
        )}

        {page === 'contact' && (
          <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <ContactForm />

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md lg:max-w-none rounded-2xl overflow-hidden">
                <img
                  src="/assets/aistudio/file_00000000c90081f5a4f7495b6781d3cc_b86ceeac.png"
                  alt="Coastmark Business Studio Contact Us desk illustration"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block rounded-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl shadow-[inset_0_0_24px_14px_#ffffff] bg-[radial-gradient(ellipse_at_center,transparent_62%,rgba(255,255,255,0.45)_85%,#ffffff_100%)]"
                />
              </div>
            </div>
          </div>
        )}
        {page === 'how-coastmark-can-help' && (
          <div className="mt-8 sm:mt-10">
            <CaseStudiesShowcase
              selectedCaseStudy={selectedCaseStudy}
              onSelectCaseStudy={setSelectedCaseStudyId}
            />
          </div>
        )}

        {page === 'resources' && (
          <FileTabFolder
            tabs={RESOURCE_TABS}
            activeTab={activeResourceTab}
            onSelectTab={setActiveResourceTab}
            ariaLabel="Resource categories"
            idPrefix="resource"
            className="mt-8 sm:mt-10"
          >
            {activeResourceTab === 'tips' ? (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#052954]">
                    Tips &amp; Downloadable Checklists
                  </h2>
                  <p className="mt-1 text-sm text-[#2A496B] max-w-[65ch]">
                    Click any thumbnail below to download a practical printable sheet for your business.
                  </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-start">
                  {RESOURCE_TIPS.map((tip) => {
                    const cardContent = (
                      <>
                        {tip.thumbnailSrc ? (
                          <div className="aspect-square rounded-xl border border-[#D4DCE4] bg-white overflow-hidden">
                            <img
                              src={tip.thumbnailSrc}
                              alt={tip.thumbnailAlt ?? tip.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full block object-cover transition-transform duration-200 group-hover:scale-[1.01]"
                            />
                          </div>
                        ) : (
                          <div className="aspect-square rounded-xl border border-dashed border-[#CFD8E1] bg-[#F8FAFC] flex flex-col items-center justify-center gap-2 p-3 text-center">
                            <div className="w-9 h-9 rounded-lg bg-[#E8EEF3] text-[#3B5572] flex items-center justify-center">
                              <Lightbulb className="w-4 h-4" aria-hidden="true" />
                            </div>
                            <span className="text-[11px] font-medium text-[#5A718B] leading-snug">
                              Tip Sheet Coming Soon
                            </span>
                          </div>
                        )}

                        <div className="flex flex-col gap-1 px-0.5">
                          <h3 className="text-xs sm:text-sm font-semibold tracking-tight text-[#052954] leading-snug">
                            {tip.title}
                          </h3>
                          {tip.downloadHref ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3B5572] group-hover:text-[#052954]">
                              <Download className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Download Sheet</span>
                            </span>
                          ) : (
                            <span className="text-[11px] font-medium uppercase tracking-wider text-[#5A718B]">
                              Coming Soon
                            </span>
                          )}
                        </div>
                      </>
                    );

                    return tip.downloadHref ? (
                      <a
                        key={tip.id}
                        href={tip.downloadHref}
                        download={tip.downloadFilename}
                        className="group rounded-2xl bg-white border border-[#D4DCE4] p-2.5 sm:p-3 flex flex-col gap-2.5 shadow-2xs hover:border-[#052954]/45 hover:shadow-sm transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
                      >
                        {cardContent}
                      </a>
                    ) : (
                      <article
                        key={tip.id}
                        className="rounded-2xl bg-white border border-[#D4DCE4] p-2.5 sm:p-3 flex flex-col gap-2.5"
                      >
                        {cardContent}
                      </article>
                    );
                  })}
                </div>

                <div className="rounded-xl bg-white border border-[#D4DCE4] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="space-y-1">
                    <h2 className="text-base sm:text-lg font-semibold tracking-tight text-[#052954]">
                      Looking for hands-on support with these details?
                    </h2>
                    <p className="text-sm text-[#2A496B]">
                      Explore our monthly support packages or reach out to discuss what fits your business best.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <a
                      href="#packages"
                      className="px-4 py-2.5 min-h-[40px] inline-flex items-center justify-center text-sm font-medium rounded-lg bg-white text-[#052954] border border-[#D4DCE4] hover:bg-[#E8EEF3] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
                    >
                      View Packages
                    </a>
                    <a
                      href="#contact"
                      className="px-4 py-2.5 min-h-[40px] inline-flex items-center justify-center text-sm font-medium rounded-lg bg-[#052954] text-white hover:bg-[#0B3D78] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
                    >
                      Get in Touch
                    </a>
                  </div>
                </div>
              </div>
            ) : activeResourceTab === 'case-studies' ? (
              <div className="space-y-5">
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#052954]">
                    Case Studies
                  </h2>
                  <p className="mt-1 text-sm text-[#2A496B] max-w-[65ch]">
                    Examples of how Coastmark Business Studio combines administrative and creative support for small businesses.
                  </p>
                </div>

                <CaseStudiesShowcase
                  selectedCaseStudy={selectedCaseStudy}
                  onSelectCaseStudy={setSelectedCaseStudyId}
                  nestedInFolder
                />
              </div>
            ) : activeResourceTab === 'videos' ? (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#052954]">
                    Videos
                  </h2>
                  <p className="mt-1 text-sm text-[#2A496B] max-w-[65ch]">
                    A small collection of videos about Coastmark Business Studio
                  </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-start">
                  {RESOURCE_VIDEOS.map((video) => {
                    const isLandscape = video.orientation === 'landscape';
                    return (
                      <a
                        key={video.id}
                        href={video.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group rounded-2xl bg-white border border-[#D4DCE4] p-3.5 sm:p-4 flex flex-col justify-between gap-3 shadow-2xs hover:border-[#052954]/45 hover:shadow-sm transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954] ${
                          isLandscape ? 'col-span-2' : 'col-span-1'
                        }`}
                      >
                        <div
                          className={`relative overflow-hidden rounded-xl bg-[#E8EEF3]/60 ${
                            isLandscape ? 'aspect-video' : 'aspect-[9/16]'
                          }`}
                        >
                          <img
                            src={video.imageSrc}
                            alt={video.imageAlt}
                            referrerPolicy="no-referrer"
                            className="w-full h-full block object-cover transition-transform duration-200 group-hover:scale-[1.01]"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 flex items-center justify-center bg-[#052954]/10 group-hover:bg-[#052954]/20 transition-colors duration-150"
                          >
                            <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/95 text-[#052954] shadow-md flex items-center justify-center transition-transform duration-150 group-hover:scale-105">
                              <Play className="w-5 h-5 fill-current ml-0.5" />
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col gap-1 px-0.5">
                          <h3 className="text-sm sm:text-base font-semibold tracking-tight text-[#052954] leading-snug">
                            {video.title}
                          </h3>
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3B5572] group-hover:text-[#052954]">
                            <span>{video.caption}</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            ) : (
              <DocumentsSection />
            )}
          </FileTabFolder>
        )}
      </div>
    </section>
  );
}
