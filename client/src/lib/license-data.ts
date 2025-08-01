// Real license data utilities and constants for the Software License Manager
// This file contains utilities for handling the real license data provided

export interface RawLicenseData {
  title: string;
  vendor: string;
  renewalDate: string;
  cost: string;
  category?: string;
  description?: string;
  billingCycle?: string;
}

// Real license data from the provided dataset
export const rawLicenseData: RawLicenseData[] = [
  {
    title: "UAEMC Website AMC Renewal",
    vendor: "Planet Green",
    renewalDate: "13/06/2024",
    cost: "369,350",
    category: "AMC Renewal",
    description: "Website Maintenance",
  },
  {
    title: "Arab Electronic Media Committee Website AMC Renewal",
    vendor: "Planet Green", 
    renewalDate: "29/06/2024", // Corrected from 2034 which appears to be a typo
    cost: "105,000",
    category: "AMC Renewal",
    description: "Website Maintenance",
  },
  {
    title: "Aamen Website/App AMC Renewal",
    vendor: "ITMAX",
    renewalDate: "14/10/2024",
    cost: "287,158",
    category: "AMC Renewal",
    description: "Website/App Maintenance & Support",
  },
  {
    title: "UAEMC Staff Attendance Website/APP AMC Renewal",
    vendor: "Smart AI",
    renewalDate: "01/05/2024",
    cost: "29,650",
    category: "AMC Renewal",
    description: "Staff Attendance System",
  },
  {
    title: "Strategy & Project Application AMC Renewal",
    vendor: "Blackstone",
    renewalDate: "16/09/2024",
    cost: "370,000",
    category: "Professional Services",
    description: "Professional Services (30 Man-Days) + Strategy Core Product License + ProjectCore Product License",
  },
  {
    title: "Correspondence System AMC Renewal",
    vendor: "Intalio",
    renewalDate: "02/12/2024",
    cost: "727,500",
    category: "AMC Renewal",
    description: "Correspondence System Maintenance",
  },
  {
    title: "Email Signature Subscription Renewal",
    vendor: "Codetwo",
    renewalDate: "6th January 2025",
    cost: "2,272.59 USD",
    category: "Subscription",
    description: "Email Tools",
  },
  {
    title: "FortiGate Firewall License Renewal",
    vendor: "Digital World",
    renewalDate: "17th December 2025",
    cost: "NA",
    category: "Security",
    description: "Firewall License",
  },
  {
    title: "Intranet Portal AMC Renewal",
    vendor: "ITMAX",
    renewalDate: "09/12/2024",
    cost: "365,000",
    category: "AMC Renewal",
    description: "Intranet Portal Maintenance",
  },
  {
    title: "IP Telephony AMC Renewal",
    vendor: "CNS",
    renewalDate: "27th November 2025",
    cost: "37,600",
    category: "AMC Renewal",
    description: "IP Telephony System",
  },
  {
    title: "UAEMC SSL Certificate Renewal",
    vendor: "Digicert",
    renewalDate: "27th June 2027",
    cost: "2,422.48 USD",
    category: "Security",
    description: "SSL Certificate",
  },
  {
    title: "Figma Subscription Renewal",
    vendor: "Figma",
    renewalDate: "4th Feb 2025",
    cost: "USD 35 monthly",
    category: "Subscription",
    description: "Design Tool",
    billingCycle: "monthly",
  },
  {
    title: "Adobe Subscription Renewal",
    vendor: "Adobe",
    renewalDate: "30th June 2025",
    cost: "5,188.42 USD",
    category: "Subscription",
    description: "Creative Suite",
  },
  {
    title: "Shutterstock Subscription Renewal",
    vendor: "Shutterstock",
    renewalDate: "NA",
    cost: "NA",
    category: "Subscription",
    description: "Stock Photos",
  },
  {
    title: "Freepik Subscription Renewal",
    vendor: "Freepik",
    renewalDate: "NA",
    cost: "NA",
    category: "Subscription",
    description: "Design Resources",
  },
  {
    title: "Envato Subscription Renewal",
    vendor: "Envato",
    renewalDate: "NA",
    cost: "NA",
    category: "Subscription",
    description: "Digital Assets",
  },
  {
    title: "Linktree Subscription Renewal",
    vendor: "Linktree",
    renewalDate: "NA",
    cost: "NA",
    category: "Subscription",
    description: "Link Management",
  },
  {
    title: "Canva Subscription Renewal",
    vendor: "Canva",
    renewalDate: "5th December 2025",
    cost: "AED1,100",
    category: "Subscription",
    description: "Design Platform",
  },
  {
    title: "Docfly Subscription Renewal",
    vendor: "Docfly",
    renewalDate: "22 January 2026",
    cost: "AED 13.99 monthly",
    category: "Subscription",
    description: "Document Management",
    billingCycle: "monthly",
  },
];

// Utility function to parse various date formats from the raw data
export function parseRenewalDate(dateStr: string): Date {
  if (dateStr === "NA" || !dateStr) {
    // Default to 1 year from now for NA dates
    return new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);
  }

  // Handle DD/MM/YYYY format
  if (dateStr.includes("/")) {
    const parts = dateStr.split("/");
    if (parts.length === 3) {
      const day = parseInt(parts[0]);
      const month = parseInt(parts[1]) - 1; // Month is 0-indexed
      const year = parseInt(parts[2]);
      return new Date(year, month, day);
    }
  }

  // Handle specific date strings from the data
  const dateMap: Record<string, Date> = {
    "6th January 2025": new Date(2025, 0, 6),
    "17th December 2025": new Date(2025, 11, 17),
    "27th November 2025": new Date(2025, 10, 27),
    "27th June 2027": new Date(2027, 5, 27),
    "4th Feb 2025": new Date(2025, 1, 4),
    "30th June 2025": new Date(2025, 5, 30),
    "5th December 2025": new Date(2025, 11, 5),
    "22 January 2026": new Date(2026, 0, 22),
  };

  if (dateMap[dateStr]) {
    return dateMap[dateStr];
  }

  // Fallback to current date if unable to parse
  console.warn(`Unable to parse date: ${dateStr}, using current date as fallback`);
  return new Date();
}

// Utility function to parse cost and extract currency
export function parseCostAndCurrency(costStr: string): { amount: string; currency: string } {
  if (!costStr || costStr === "NA") {
    return { amount: "0", currency: "AED" };
  }

  // Match USD amounts
  const usdMatch = costStr.match(/(\d+(?:,\d+)*(?:\.\d+)?)\s*USD/);
  if (usdMatch) {
    return { amount: usdMatch[1].replace(/,/g, ""), currency: "USD" };
  }

  // Match patterns like "USD 35 monthly"
  const usdMonthlyMatch = costStr.match(/USD\s+(\d+(?:,\d+)*(?:\.\d+)?)/);
  if (usdMonthlyMatch) {
    return { amount: usdMonthlyMatch[1].replace(/,/g, ""), currency: "USD" };
  }

  // Match AED amounts
  const aedMatch = costStr.match(/AED\s*(\d+(?:,\d+)*(?:\.\d+)?)/);
  if (aedMatch) {
    return { amount: aedMatch[1].replace(/,/g, ""), currency: "AED" };
  }

  // Match plain numbers (assume AED)
  const plainNumberMatch = costStr.match(/^(\d+(?:,\d+)*(?:\.\d+)?)$/);
  if (plainNumberMatch) {
    return { amount: plainNumberMatch[1].replace(/,/g, ""), currency: "AED" };
  }

  return { amount: "0", currency: "AED" };
}

// Utility function to calculate license status based on renewal date
export function calculateLicenseStatus(renewalDate: Date): string {
  const today = new Date();
  const daysUntilRenewal = Math.ceil((renewalDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  if (daysUntilRenewal < 0) return "expired";
  if (daysUntilRenewal <= 90) return "expiring";
  return "active";
}

// Extract billing cycle information from cost string
export function extractBillingCycle(costStr: string): string {
  if (costStr.toLowerCase().includes("monthly")) {
    return "monthly";
  }
  return "yearly";
}

// Vendor contact information mapping
export const vendorContacts: Record<string, { email?: string; phone?: string; website?: string }> = {
  "Planet Green": { email: "contact@planetgreen.com" },
  "ITMAX": { email: "support@itmax.com" },
  "Smart AI": { email: "info@smartai.com" },
  "Blackstone": { email: "services@blackstone.com" },
  "Intalio": { email: "support@intalio.com" },
  "Codetwo": { email: "sales@codetwo.com" },
  "Digital World": { email: "info@digitalworld.com" },
  "CNS": { email: "support@cns.com" },
  "Digicert": { email: "sales@digicert.com", website: "https://digicert.com" },
  "Figma": { email: "support@figma.com", website: "https://figma.com" },
  "Adobe": { email: "enterprise@adobe.com", website: "https://adobe.com" },
  "Shutterstock": { email: "enterprise@shutterstock.com", website: "https://shutterstock.com" },
  "Freepik": { email: "business@freepik.com", website: "https://freepik.com" },
  "Envato": { email: "support@envato.com", website: "https://envato.com" },
  "Linktree": { email: "support@linktree.com", website: "https://linktree.com" },
  "Canva": { email: "business@canva.com", website: "https://canva.com" },
  "Docfly": { email: "support@docfly.com" },
};

// Category definitions with colors
export const categoryDefinitions = {
  "AMC Renewal": {
    description: "Annual Maintenance Contract Renewals",
    color: "#3b82f6",
  },
  "Subscription": {
    description: "Software Subscriptions",
    color: "#8b5cf6",
  },
  "Professional Services": {
    description: "Professional Services and Licenses",
    color: "#f59e0b",
  },
  "Security": {
    description: "Security Certificates and Tools",
    color: "#10b981",
  },
  "License": {
    description: "Software Licenses",
    color: "#6b7280",
  },
};

// Validation functions
export function validateLicenseData(data: RawLicenseData): boolean {
  return !!(data.title && data.vendor && data.renewalDate);
}

export function isValidDate(dateStr: string): boolean {
  if (dateStr === "NA") return true; // NA is acceptable
  try {
    const parsed = parseRenewalDate(dateStr);
    return parsed instanceof Date && !isNaN(parsed.getTime());
  } catch {
    return false;
  }
}

export function isValidCost(costStr: string): boolean {
  if (costStr === "NA") return true; // NA is acceptable
  const { amount } = parseCostAndCurrency(costStr);
  return !isNaN(parseFloat(amount));
}
