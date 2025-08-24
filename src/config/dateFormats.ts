/**
 * AI-Generated Date Format Configuration
 * 
 * AI used: Claude Sonnet 4
 * Prompt: "Create a config for supported date formats with regex patterns and month names"
 * Support formats: MM/DD/YYYY, DD/MM/YYYY, MMM DD YYYY, DD MMM YYYY, YYYY/MM/DD, DD-MM-YYYY, YYYY-MM-DD"
 * 
 * Why Approved: Good date format support with regex patterns for parsing dates
 */

export const SUPPORTED_DATE_FORMATS = [
  "MM/DD/YYYY",
  "DD/MM/YYYY", 
  "MMM DD, YYYY",
  "DD MMM YYYY",
  "YYYY/MM/DD",
  "DD-MM-YYYY",
  "YYYY-MM-DD"
] as const;

export type DateFormat = typeof SUPPORTED_DATE_FORMATS[number];

export const DATE_FORMAT_PATTERNS = {
  "MM/DD/YYYY": /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/,
  "DD/MM/YYYY": /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/,
  "MMM DD, YYYY": /^([A-Za-z]{3})\s+(\d{1,2}),\s+(\d{4})$/,
  "DD MMM YYYY": /^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})$/,
  "YYYY/MM/DD": /^(\d{4})\/(\d{1,2})\/(\d{1,2})$/,
  "DD-MM-YYYY": /^(\d{1,2})-(\d{1,2})-(\d{4})$/,
  "YYYY-MM-DD": /^(\d{4})-(\d{1,2})-(\d{1,2})$/
};

export const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];
