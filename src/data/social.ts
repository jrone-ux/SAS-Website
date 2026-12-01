/**
 * SAS social profiles, used by the footer ("Follow us") and the homepage Organization structured data.
 * A network shows in the footer only once it has a URL, so nothing links to a guessed address.
 */
export interface SocialProfile {
  name: 'Facebook' | 'Instagram' | 'LinkedIn' | 'YouTube';
  url: string;
}

// URLs supplied by SAS (2026-11-27).
export const social: SocialProfile[] = [
  { name: 'Facebook', url: 'https://www.facebook.com/strategicassistant' },
  { name: 'Instagram', url: 'https://www.instagram.com/strategic_assistant/' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/company/strategic-assistant-staffing' },
  { name: 'YouTube', url: 'https://www.youtube.com/@strategicassistantservices9256' },
];

export const socialWithUrls = social.filter((s) => s.url);
