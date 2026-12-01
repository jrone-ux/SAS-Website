/**
 * Copy for the five role pages ( /roles/<slug> ), taken from content/site-content.md section by section.
 * One template (src/pages/roles/[slug].astro) renders every page from this data. Sections a page doesn't have
 * are left out (e.g. Bookkeeping has a trust strip under the hero, pricing instead of a cost comparison,
 * and no Account Manager section).
 *
 * Trimmed on 2026-11-30 at SAS's request (too many cards, too close to the old site): "Common challenges" is cut,
 * "Meet your Virtual Assistant" is the hero photo and caption (its copy line is dropped), and Tools sit inside
 * "What they handle". The full copy is still in content/site-content.md.
 * The sitewide proof bar was removed from the role pages on 2026-12-01 (SAS: use it only where needed; it is the
 * same boilerplate on every page, and its numbers are still unconfirmed). It stays on the home page.
 *
 * [CONFIRM] items from the content file are kept out of the copy and listed in `confirm` per page; the template
 * writes them as TODO(confirm) comments. FAQ questions whose answer is still [CONFIRM] are not shown.
 */
import type { ImageMetadata } from 'astro';
import salesPortrait from '../assets/roles/sales-business-development-portrait.jpg';
import execPortrait from '../assets/roles/executive-assistant-portrait.jpg';
import marketingPortrait from '../assets/roles/marketing-social-media-portrait.jpg';
import servicePortrait from '../assets/roles/customer-service-portrait.jpg';
import booksPortrait from '../assets/roles/bookkeeping-portrait.jpg';

export type IconName =
  | 'target' | 'send' | 'filter' | 'database' | 'trending' | 'calendar' | 'plane' | 'search' | 'checklist'
  | 'users' | 'file' | 'image' | 'video' | 'grid' | 'message' | 'chart' | 'megaphone' | 'inbox' | 'phoneOut'
  | 'ticket' | 'check' | 'package' | 'scale' | 'receipt' | 'card' | 'wallet' | 'clock' | 'shield'
  | 'education' | 'monitor' | 'sparkles';

export interface Price { value: string; period?: string; note: string }

export interface RolePage {
  slug: string;
  name: string;
  seo: { title: string; description: string };
  hero: { overline: string; title: string; shimmer: string; lead: string };
  trust?: { label: string; copy: string };
  meet: { title: string; photo: ImageMetadata; alt: string };
  tools: { title: string; groups: { name: string; items: string[] }[] };
  capabilities: { title: string; items: { name: string; icon: IconName; points: string[] }[] };
  hire: { title: string; items: { label: string; text: string }[] };
  accountManager?: { title: string; copy: string };
  results: {
    title: string;
    story?: string;
    quote?: { text: string; name: string; role: string };
    /** Show the client video testimonials. */
    videos: boolean;
  };
  /** Cost comparison: the SAS option first (featured), then the alternatives. */
  cost: {
    overline: string;
    title: string;
    options: { name: string; price: Price; featured?: boolean }[];
    saving?: { before: string; amount: string; after: string };
  };
  faqs: { q: string; a: string }[];
  cta: { headline: string; shimmer: string; copy?: string };
  /** Facts SAS still has to confirm on this page (written into the page as TODO(confirm) comments). */
  confirm: string[];
}

const guarantee = { q: 'What if it isn’t the right fit?', a: 'Our replacement guarantee covers a re-match and re-onboarding at no added cost.' };

export const rolePages: RolePage[] = [
  /* ------------------------------------------------------------------ Sales & Business Development */
  {
    slug: 'sales-business-development',
    name: 'Sales & Business Development',
    seo: {
      title: 'Sales & Lead Generation Virtual Assistant | SAS',
      description: 'A trained Filipino sales Virtual Assistant for prospecting, LinkedIn and email outreach, lead qualification and CRM upkeep, managed by your Account Manager.',
    },
    hero: {
      overline: 'Sales & Business Development Virtual Assistant',
      title: 'Build a predictable sales pipeline without hiring in-house',
      shimmer: 'predictable sales pipeline',
      lead: 'Your sales Virtual Assistant handles outbound prospecting, LinkedIn and email outreach, lead qualification and CRM updates, so you spend your time on conversations that close.',
    },
    meet: {
      title: 'Your Sales & Business Development specialist',
      photo: salesPortrait,
      alt: 'SAS Virtual Assistant in the team polo, arms crossed and smiling',
    },
    tools: {
      title: 'Software your sales Virtual Assistant is trained on',
      groups: [
        { name: 'CRM and pipeline', items: ['HubSpot', 'Salesforce', 'Pipedrive', 'Zoho CRM', 'GoHighLevel'] },
        { name: 'Prospecting', items: ['Apollo.io', 'LinkedIn Sales Navigator', 'ZoomInfo', 'Lusha', 'Seamless.ai'] },
        { name: 'Outreach', items: ['Lemlist', 'Instantly.ai', 'Smartlead', 'Mailshake', 'Reply.io'] },
        { name: 'Data and workflow', items: ['Google Sheets', 'Airtable', 'Notion', 'Zapier', 'Make'] },
      ],
    },
    capabilities: {
      title: 'Sales work your Virtual Assistant handles',
      items: [
        { name: 'Outbound prospecting', icon: 'target', points: ['List building', 'Prospect targeting', 'Database upkeep'] },
        { name: 'Outreach campaigns', icon: 'send', points: ['LinkedIn outreach', 'Email campaigns', 'Follow-up sequences'] },
        { name: 'Lead qualification', icon: 'filter', points: ['Lead filtering', 'First responses', 'Discovery call setup'] },
        { name: 'CRM management', icon: 'database', points: ['Record updates', 'Stage tracking', 'Clean data'] },
        { name: 'Pipeline management', icon: 'trending', points: ['Deal flow tracking', 'Conversion monitoring', 'Performance reports'] },
        { name: 'Scheduling', icon: 'calendar', points: ['Discovery calls', 'Calendar coordination', 'Client follow-ups'] },
      ],
    },
    hire: {
      title: 'Who we hire for sales support',
      items: [
        { label: 'Education', text: 'A background in business, marketing or a related field.' },
        { label: 'English', text: 'Strong written and spoken English, comfortable talking with prospects.' },
        { label: 'Hours', text: 'Works US business hours.' },
        { label: 'Experience', text: 'CRM tools, outbound prospecting, lead generation and pipeline management.' },
      ],
    },
    accountManager: {
      title: 'Measured, not just managed.',
      copy: 'Your Account Manager sets KPIs with you during onboarding and reviews them every week, so you always know what your outreach is producing.',
    },
    results: { title: 'See how our sales Virtual Assistants deliver results', videos: true },
    cost: {
      overline: 'Cost comparison',
      title: 'Compare the cost of hiring',
      options: [
        { name: 'SAS sales Virtual Assistant', featured: true, price: { value: '$2,410', period: 'a month', note: 'Dedicated, fully managed support.' } },
        { name: 'US business development or lead generation hire', price: { value: '$84,500–$90,000', period: 'a year', note: 'Before turnover and training.' } },
        { name: 'Freelancer', price: { value: 'Varies', note: 'No structure, no oversight.' } },
      ],
      saving: { before: 'Save ', amount: '$55,000–$61,000', after: ' a year with SAS.' },
    },
    faqs: [
      { q: 'How is my sales Virtual Assistant measured?', a: 'Against KPIs you agree with your Account Manager at onboarding, reviewed weekly.' },
      { q: 'Which CRM will they use?', a: 'Yours. They’re trained on HubSpot, Salesforce, Pipedrive, Zoho CRM and GoHighLevel.' },
      guarantee,
    ],
    cta: { headline: 'Ready for a pipeline that doesn’t depend on your free time?', shimmer: 'your free time?' },
    confirm: [
      'name and consent for the Virtual Assistant pictured (2026-11-20 shoot, _MG_3839), and a short video of them',
      'two or three example KPIs for the Account Manager section (for example, meetings booked)',
      'client video for this role, plus one written quote and name',
      'cost figures source (US hire range and saving line)',
      'FAQ "Will they make cold calls?": phone outreach scope (question hidden until answered)',
      'FAQ "Who writes the outreach messages?": VA drafts, client provides, or both (question hidden until answered)',
    ],
  },

  /* ------------------------------------------------------------------ Executive Assistant */
  {
    slug: 'executive-assistant',
    name: 'Executive Assistant',
    seo: {
      title: 'Virtual Executive Assistant for Busy Founders | SAS',
      description: 'A Filipino Virtual Executive Assistant who manages your calendar, inbox, travel and follow-ups, trained in your tools and overseen by a dedicated Account Manager.',
    },
    hero: {
      overline: 'Executive Assistant',
      title: 'Stay organized and focused without hiring in-house',
      shimmer: 'organized and focused',
      lead: 'Your Executive Assistant manages your schedule, inbox and daily operations, so you spend your hours on the work only you can do.',
    },
    meet: {
      title: 'Your General Executive Assistant',
      photo: execPortrait,
      alt: 'SAS Virtual Assistant in the team polo, arms crossed and smiling',
    },
    tools: {
      title: 'Software your Executive Assistant is trained on',
      groups: [
        { name: 'Calendar and scheduling', items: ['Google Calendar', 'Microsoft Outlook', 'Calendly', 'Clockwise', 'Motion'] },
        { name: 'Email and communication', items: ['Gmail', 'Outlook', 'Slack', 'Zoom', 'Microsoft Teams'] },
        { name: 'Tasks and projects', items: ['Asana', 'Trello', 'ClickUp', 'Monday.com', 'Notion'] },
        { name: 'Documents', items: ['Google Drive', 'Dropbox', 'Microsoft Office', 'DocuSign', 'Evernote'] },
      ],
    },
    capabilities: {
      title: 'Tasks your Executive Assistant can handle',
      items: [
        { name: 'Calendar and inbox', icon: 'calendar', points: ['Scheduling and rescheduling', 'Inbox filtering', 'Priority replies'] },
        { name: 'Travel and coordination', icon: 'plane', points: ['Travel planning and booking', 'Meeting coordination', 'Logistics'] },
        { name: 'Research and reporting', icon: 'search', points: ['Market and data research', 'Report preparation', 'Data organization'] },
        { name: 'Project coordination', icon: 'checklist', points: ['Task and deadline tracking', 'Team coordination', 'Progress updates'] },
        { name: 'Vendor communication', icon: 'users', points: ['Vendor inquiries', 'Quotes and follow-ups', 'Relationship management'] },
        { name: 'Documents and admin', icon: 'file', points: ['Document preparation', 'File organization', 'Expense tracking and invoicing'] },
      ],
    },
    hire: {
      title: 'Built for executive-level support',
      items: [
        { label: 'Education', text: 'A background in business administration, management or a related field.' },
        { label: 'English', text: 'Strong written and spoken English for professional correspondence.' },
        { label: 'Hours', text: 'Works US business hours.' },
        { label: 'Experience', text: 'Executive support, scheduling tools, project coordination and business operations.' },
      ],
    },
    accountManager: {
      title: 'You delegate. Your Account Manager makes sure it sticks.',
      copy: 'Your Account Manager checks in daily, reviews end-of-day reports and coaches your Executive Assistant, so the handoff works from week one.',
    },
    results: { title: 'See how our Executive Assistants support business owners', videos: true },
    cost: {
      overline: 'Cost comparison',
      title: 'Compare the cost of hiring',
      options: [
        { name: 'SAS Executive Assistant', featured: true, price: { value: '$2,410', period: 'a month', note: 'Dedicated, fully managed support.' } },
        { name: 'US executive assistant', price: { value: '$84,500 or more', period: 'a year', note: 'Senior roles can pass $100,000.' } },
        { name: 'Freelancer', price: { value: 'Varies', note: 'No structure or consistency.' } },
      ],
      saving: { before: 'Save ', amount: '$55,000 or more', after: ' a year with SAS.' },
    },
    faqs: [
      { q: 'What can I hand off in the first week?', a: 'Calendar, inbox triage and meeting follow-ups are the usual starting points. Your Account Manager helps you plan the handoff.' },
      { q: 'How do you keep my inbox and documents secure?', a: 'Every Virtual Assistant signs a confidentiality agreement and works within structured access controls.' },
      { q: 'Will they work my hours?', a: 'Yes, US business hours.' },
      guarantee,
    ],
    cta: { headline: 'Ready to get your calendar back?', shimmer: 'calendar back?' },
    confirm: [
      'whether to name the Virtual Assistant shown (the live site labels its image Wincy); consent for the person pictured (2026-11-20 shoot, _MG_3673); a real short video (the live one is a placeholder)',
      'client video for this role, plus one written quote and name',
      'cost figures source (US hire range and saving line)',
    ],
  },

  /* ------------------------------------------------------------------ Marketing & Social Media */
  {
    slug: 'marketing-social-media',
    name: 'Marketing & Social Media',
    seo: {
      title: 'Marketing & Social Media Virtual Assistant | SAS',
      description: 'A Filipino marketing Virtual Assistant who creates content, schedules posts, manages your social accounts and reports results, overseen by your Account Manager.',
    },
    hero: {
      overline: 'Marketing & Social Media Virtual Assistant',
      title: 'Grow your brand without managing it yourself',
      shimmer: 'Grow your brand',
      lead: 'Your marketing Virtual Assistant creates content, runs your platforms and supports your campaigns, so your brand shows up every week, not just when you have time.',
    },
    meet: {
      title: 'Your Marketing & Social Media specialist',
      photo: marketingPortrait,
      alt: 'SAS Virtual Assistant in the team polo, arms crossed and smiling',
    },
    tools: {
      title: 'Software your marketing Virtual Assistant is trained on',
      groups: [
        { name: 'Content creation', items: ['Canva', 'Adobe Photoshop', 'Adobe Illustrator', 'CapCut', 'Final Cut Pro'] },
        { name: 'Social media management', items: ['Meta Business Suite', 'Hootsuite', 'Buffer', 'Later', 'Sprout Social'] },
        { name: 'Scheduling and automation', items: ['Metricool', 'Planoly', 'Publer', 'Zapier', 'Make'] },
        { name: 'Analytics and reporting', items: ['Google Analytics', 'Meta Insights', 'LinkedIn Analytics', 'TubeBuddy', 'Social Blade'] },
      ],
    },
    capabilities: {
      title: 'Marketing tasks your Virtual Assistant handles',
      items: [
        { name: 'Content creation', icon: 'image', points: ['Graphics and visuals', 'Caption writing', 'Content planning'] },
        { name: 'Video', icon: 'video', points: ['Editing for Reels and Shorts'] },
        { name: 'Content scheduling', icon: 'calendar', points: ['Post scheduling', 'Content calendar', 'Consistency across platforms'] },
        { name: 'Platform management', icon: 'grid', points: ['Instagram, Facebook, LinkedIn and TikTok', 'Posting and monitoring'] },
        { name: 'Engagement', icon: 'message', points: ['Replies to comments and messages', 'Community management'] },
        { name: 'Analytics and reporting', icon: 'chart', points: ['Performance tracking', 'Monthly reports', 'Recommendations'] },
        { name: 'Campaign support', icon: 'megaphone', points: ['Email marketing', 'Campaign setup', 'Campaign monitoring'] },
      ],
    },
    hire: {
      title: 'Built for marketing and social media execution',
      items: [
        { label: 'Education', text: 'A background in marketing, communications or a creative field.' },
        { label: 'English', text: 'Strong written English for captions, messaging and content.' },
        { label: 'Hours', text: 'Hours aligned with your schedule.' },
        { label: 'Experience', text: 'Content tools, social platforms, analytics and campaign execution.' },
      ],
    },
    accountManager: {
      title: 'Consistency you can see.',
      copy: 'Your Account Manager tracks posting cadence and results against the KPIs you set, and reviews them with you, so your marketing never quietly stalls.',
    },
    results: {
      title: 'From cost to revenue engine',
      story: 'First Hill Marketing needed consistent content but didn’t have the capacity. A dedicated SAS Virtual Assistant now produces graphics and content in monthly batches with little supervision. That let the agency launch a $500 social media package.',
      quote: { text: 'A perfect fit for our brand voice.', name: 'Darrell Dennis', role: 'Owner, First Hill Marketing' },
      videos: true,
    },
    cost: {
      overline: 'Cost comparison',
      title: 'Compare the cost of hiring',
      options: [
        { name: 'SAS marketing Virtual Assistant', featured: true, price: { value: '$2,410', period: 'a month', note: 'Dedicated, fully managed support.' } },
        { name: 'US marketing hire', price: { value: '$66,000–$72,000', period: 'a year', note: 'High cost in competitive markets.' } },
        { name: 'Freelancer', price: { value: 'Varies', note: 'Inconsistent output and availability.' } },
      ],
      saving: { before: 'Save ', amount: '$37,000–$43,000', after: ' a year with SAS.' },
    },
    faqs: [
      { q: 'Do they create the content or only post it?', a: 'Both: graphics, captions, short-form video edits, scheduling and reporting.' },
      { q: 'Which platforms do they cover?', a: 'Instagram, Facebook, LinkedIn and TikTok, plus email campaigns.' },
      guarantee,
    ],
    cta: { headline: 'Ready to grow your brand consistently?', shimmer: 'brand consistently?' },
    confirm: [
      'name and consent for the Virtual Assistant pictured (2026-11-20 shoot, _MG_4014; the Our Clients page names Loi), and a short video of them',
      'which client video belongs to the First Hill Marketing story',
      'cost figures source (US hire range and saving line)',
      'FAQ "Who approves posts before they go live?": the approval process (question hidden until answered)',
    ],
  },

  /* ------------------------------------------------------------------ Customer Service */
  {
    slug: 'customer-service',
    name: 'Customer Service',
    seo: {
      title: 'Customer Service Virtual Assistant | SAS',
      description: 'A trained Filipino customer service Virtual Assistant for chat, email and phone support, ticket handling and CRM updates, with an Account Manager tracking quality.',
    },
    hero: {
      overline: 'Customer Service Virtual Assistant',
      title: 'Deliver better customer experience without hiring in-house',
      shimmer: 'better customer experience',
      lead: 'Your customer service Virtual Assistant answers inquiries, works your support tickets and follows up with customers, so nothing slips through.',
    },
    meet: {
      title: 'Your Customer Service specialist',
      photo: servicePortrait,
      alt: 'SAS Virtual Assistant in the team polo, arms crossed and smiling',
    },
    tools: {
      title: 'Software your customer service Virtual Assistant is trained on',
      groups: [
        { name: 'Helpdesk and ticketing', items: ['Zendesk', 'Freshdesk', 'Help Scout', 'Zoho Desk', 'Gorgias'] },
        { name: 'Live chat and messaging', items: ['Intercom', 'Tidio', 'LiveChat', 'Drift', 'ManyChat'] },
        { name: 'CRM and customer records', items: ['HubSpot', 'Salesforce', 'Zoho CRM', 'Pipedrive', 'GoHighLevel'] },
        { name: 'Communication and workflow', items: ['Slack', 'Zoom', 'Microsoft Teams', 'Google Workspace', 'Notion'] },
      ],
    },
    capabilities: {
      title: 'Customer support tasks your Virtual Assistant handles',
      items: [
        { name: 'Inbound support', icon: 'inbox', points: ['Email', 'Live chat', 'Phone'] },
        { name: 'Outbound communication', icon: 'phoneOut', points: ['Customer follow-ups', 'Check-ins', 'Resolution updates'] },
        { name: 'Ticket management', icon: 'ticket', points: ['Handling tickets', 'Assigning and tracking', 'Keeping response times'] },
        { name: 'CRM management', icon: 'database', points: ['Updating records', 'Logging interactions', 'Keeping data accurate'] },
        { name: 'Issue resolution', icon: 'check', points: ['Resolving concerns', 'Escalating complex issues', 'Confirming the customer is satisfied'] },
        { name: 'Orders and troubleshooting', icon: 'package', points: ['Order tracking', 'Refunds', 'Basic technical troubleshooting'] },
      ],
    },
    hire: {
      title: 'Built for professional customer support',
      items: [
        { label: 'Education', text: 'A background in customer service, business or a related field.' },
        { label: 'English', text: 'Strong spoken and written English.' },
        { label: 'Hours', text: 'Works US business hours.' },
        { label: 'Experience', text: 'Helpdesks, CRM systems and ticket management.' },
      ],
    },
    accountManager: {
      title: 'Quality you can measure.',
      copy: 'Your Account Manager tracks response times, ticket volume and the other KPIs you set, and coaches your Virtual Assistant to keep service consistent.',
    },
    results: { title: 'See how our customer service Virtual Assistants improve support', videos: true },
    cost: {
      overline: 'Cost comparison',
      title: 'Compare the cost of hiring',
      options: [
        { name: 'SAS customer service Virtual Assistant', featured: true, price: { value: '$2,410', period: 'a month', note: 'Dedicated, fully managed support.' } },
        { name: 'US customer service hire', price: { value: '$72,000–$78,000', period: 'a year', note: 'Plus turnover, benefits, payroll taxes and overhead.' } },
        { name: 'Freelancer', price: { value: 'Varies', note: 'No oversight of quality.' } },
      ],
      saving: { before: 'Save ', amount: '$43,000–$49,000', after: ' a year with SAS.' },
    },
    faqs: [
      { q: 'How do you measure support quality?', a: 'Your Account Manager tracks response times and the KPIs you agree on, and reviews them with you.' },
      { q: 'Will they work in my helpdesk?', a: 'Yes. They’re trained on the major helpdesk, chat and CRM tools and use the ones you already have.' },
      { q: 'What happens with issues they can’t solve?', a: 'They escalate to you or your team, following the process set up during onboarding.' },
      guarantee,
    ],
    cta: { headline: 'Ready to answer every customer on time?', shimmer: 'customer on time?' },
    confirm: [
      'name and consent for the Virtual Assistant pictured (2026-11-20 shoot, _MG_3991), and a short video (the live photo is broken)',
      'client video for this role, plus one written quote and name',
      'cost figures source (US hire range and saving line)',
      'FAQ "Can they cover evenings or weekends?": coverage options (question hidden until answered)',
    ],
  },

  /* ------------------------------------------------------------------ Bookkeeping */
  {
    slug: 'bookkeeping',
    name: 'Bookkeeping',
    seo: {
      title: 'Full-Charge Bookkeeping Virtual Assistant | SAS',
      description: 'A trained Filipino bookkeeper for reconciliations, AP/AR, invoicing and monthly reports in QuickBooks Online or Xero. Part-time or full-time, with an Account Manager.',
    },
    hero: {
      overline: 'Filipino bookkeeper and outsourced bookkeeping support',
      title: 'Your books, handled by a trained professional, not a task-taker',
      shimmer: 'trained professional',
      lead: 'Your books deserve more than data entry. Get a trained Bookkeeping Virtual Assistant who manages the details, keeps your records accurate and keeps your financial operations moving.',
    },
    trust: {
      label: 'Your financial data, protected.',
      copy: 'Every Bookkeeping Virtual Assistant signs a confidentiality agreement and works within structured access and security rules from day one.',
    },
    meet: {
      title: 'Your Bookkeeping & Financial Support specialist',
      photo: booksPortrait,
      alt: 'SAS Virtual Assistant with glasses in the team polo, arms crossed and smiling',
    },
    tools: {
      title: 'Software your Bookkeeping Virtual Assistant is trained on',
      groups: [
        { name: 'Accounting platforms', items: ['QuickBooks Online', 'Xero', 'FreshBooks', 'Zoho Books', 'Wave'] },
        { name: 'Expenses and receipts', items: ['Expensify', 'Bill.com', 'Hubdoc', 'Dext', 'Ramp'] },
        { name: 'Payroll and payments', items: ['Gusto', 'ADP', 'Paychex', 'Stripe', 'PayPal'] },
        { name: 'Reporting and workflow', items: ['Microsoft Excel', 'Google Sheets', 'Google Drive', 'Dropbox', 'Slack'] },
      ],
    },
    capabilities: {
      title: 'Bookkeeping your Virtual Assistant handles',
      items: [
        { name: 'Bank and credit card reconciliation', icon: 'scale', points: ['Weekly reconciliation', 'Transaction matching', 'Flagging discrepancies'] },
        { name: 'Accounts payable', icon: 'card', points: ['Bill tracking', 'Payment scheduling support', 'Vendor records'] },
        { name: 'Accounts receivable', icon: 'receipt', points: ['Preparing and sending invoices', 'Payment tracking', 'Overdue follow-ups'] },
        { name: 'Financial reporting', icon: 'chart', points: ['Profit and loss', 'Balance sheet', 'Cash flow summaries'] },
        { name: 'Transactions and expenses', icon: 'wallet', points: ['Categorization', 'Expense tracking', 'Accurate records'] },
        { name: 'Payroll support', icon: 'users', points: ['Payroll data preparation', 'Record updates'] },
      ],
    },
    hire: {
      title: 'Built for bookkeeping and financial support',
      items: [
        { label: 'Education', text: 'A background in accounting, finance or business administration, with strong attention to detail.' },
        { label: 'Software', text: 'QuickBooks Online, Xero and other major platforms, matched to what you already use.' },
        { label: 'Hours', text: 'Works US business hours.' },
        { label: 'Experience', text: 'Reconciliations, payables and receivables, invoicing, expense tracking and monthly reporting.' },
      ],
    },
    results: {
      title: 'Hear from our clients',
      quote: {
        text: 'Arianne has been more than just bookkeeping support, she’s become a trusted member of our team. She handles our AP and AR responsibilities efficiently, helps keep our financial records organized, and provides the visibility I need to make informed decisions.',
        name: 'Greg',
        role: 'President, technology, information and media company',
      },
      videos: false,
    },
    cost: {
      overline: 'Pricing',
      title: 'Flexible bookkeeping support without the full-time cost',
      options: [
        { name: 'Part-time Bookkeeping Virtual Assistant', price: { value: '$1,200', period: 'a month', note: 'Consistent professional support without a full-time commitment.' } },
        { name: 'Full-time Bookkeeping Virtual Assistant', featured: true, price: { value: '$2,400', period: 'a month', note: 'Dedicated support with structured onboarding, KPI accountability and ongoing performance monitoring.' } },
        { name: 'US hire', price: { value: '$70,000–$85,000', period: 'a year', note: 'Plus benefits, payroll taxes, equipment and overhead.' } },
        { name: 'Freelancer', price: { value: 'Varies', note: 'Usually without structured oversight.' } },
      ],
    },
    faqs: [
      { q: 'How is this different from a freelance bookkeeper?', a: 'Freelancers work alone with no oversight. Every SAS placement goes through structured onboarding, has KPIs tied to the role, and is monitored by an Account Manager.' },
      { q: 'What software do you use?', a: 'QuickBooks Online, Xero and most major platforms. We match your Virtual Assistant to the tools you already use, so there’s no re-platforming.' },
      guarantee,
      { q: 'Is my financial data secure?', a: 'Yes. Every placement signs a confidentiality agreement, and we follow structured security and access rules from onboarding.' },
      { q: 'How fast can I start?', a: 'Our maximum is 21 days from signed agreement, and most roles are matched sooner. Sourcing starts as soon as we have your requirements.' },
      { q: 'Do you have candidates ready to go?', a: 'We keep a lean, vetted pipeline rather than a generic bench, because bookkeeping roles vary by industry, software and duties. We source for your exact needs.' },
      { q: 'Is this full-charge bookkeeping or data entry?', a: 'Full-charge: reconciliations, payables and receivables, reporting and ongoing management of your books.' },
    ],
    cta: {
      headline: 'Stop chasing your own books.',
      shimmer: 'your own books.',
      copy: 'Get a bookkeeper who’s onboarded, accountable and backed by a team, not a freelancer you hope shows up.',
    },
    confirm: [
      'name and consent for the Virtual Assistant pictured (2026-11-20 shoot, _MG_3972), and a short video (the live video has no source)',
      'the full payroll support scope (capability "Payroll support")',
      'weekly hours for the part-time and full-time options, and whether full-time is $2,400 or $2,410 like the other roles',
      'pricing figures source (US hire range)',
    ],
  },
];
