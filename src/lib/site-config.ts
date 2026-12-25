export const siteConfig = {
  name: "SraSphere",
  tagline: "Technology. Simplified. Business. Amplified.",
  description:
    "SraSphere is a digital solutions studio building digital experiences, custom software and intelligent business solutions that help businesses operate smarter and grow faster.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.srasphere.com",
  links: {
    email: "srasphereofficial@gmail.com",
    instagram: "https://instagram.com/srasphere",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  },
  navItems: [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/work", label: "Our Work" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  legalItems: [
    { href: "/legal/privacy-policy", label: "Privacy Policy" },
    { href: "/legal/terms-of-service", label: "Terms of Service" },
  ],
} as const;

export const rfqServiceOptions = [
  "Custom Software Development",
  "Website Development",
  "Web Application",
  "Mobile Application",
  "Business Automation",
  "UI/UX Design",
  "Cloud & Deployment",
  "Other",
] as const;

export const rfqTimelineOptions = [
  "ASAP",
  "Within 1 Month",
  "1-3 Months",
  "3-6 Months",
  "Flexible / Not Decided",
] as const;

export const rfqBudgetOptions = [
  "Under $500",
  "$500-$1,000",
  "$1,000-$3,000",
  "$3,000-$5,000",
  "$5,000-$10,000",
  "$10,000+",
  "Not Sure Yet",
] as const;

export const rfqReferralOptions = [
  "Google search",
  "Instagram",
  "Referral from a friend or colleague",
  "LinkedIn",
  "Other",
] as const;

// Maps a service card slug on the site to the matching RFQ service dropdown
// value, so "Discuss Your Project" CTAs can preselect the right service.
export const rfqServiceBySlug: Record<string, string> = {
  "custom-software-development": "Custom Software Development",
  "website-development": "Website Development",
  "web-application-development": "Web Application",
  "mobile-app-development": "Mobile Application",
  "business-process-automation": "Business Automation",
  "ui-ux-product-design": "UI/UX Design",
  "cloud-deployment-maintenance": "Cloud & Deployment",
};
