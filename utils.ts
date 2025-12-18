import { UTMParams, GeneratedUTM } from './types';

export const sanitizeString = (str: string): string => {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Remove accents
    .replace(/\s+/g, '_') // Replace spaces with underscore
    .replace(/[^a-z0-9_]/g, ''); // Remove special chars except underscore
};

export const formatDateForCampaign = (dateString: string): string => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}${month}${year}`;
};

export const generateCampaignName = (date: string, objective: string, detail: string): string => {
  const parts = [
    date ? formatDateForCampaign(date) : '',
    sanitizeString(objective),
    sanitizeString(detail)
  ].filter(Boolean);
  
  return parts.join('_');
};

export const buildFinalUrl = (params: UTMParams): GeneratedUTM => {
  const { url, source, medium, term, content, campaignDate, campaignObjective, campaignDetail } = params;
  
  const campaignName = generateCampaignName(campaignDate, campaignObjective, campaignDetail);
  
  let baseUrl = url.trim();
  if (!baseUrl) {
    return { fullUrl: '', campaignName };
  }

  // Handle existing query params
  const separator = baseUrl.includes('?') ? '&' : '?';
  
  const queryParams = new URLSearchParams();
  if (source) queryParams.set('utm_source', sanitizeString(source));
  if (medium) queryParams.set('utm_medium', sanitizeString(medium));
  if (campaignName) queryParams.set('utm_campaign', campaignName);
  if (term) queryParams.set('utm_term', sanitizeString(term));
  if (content) queryParams.set('utm_content', sanitizeString(content));

  const queryString = queryParams.toString();
  
  return {
    fullUrl: queryString ? `${baseUrl}${separator}${queryString}` : baseUrl,
    campaignName
  };
};

export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy', err);
    return false;
  }
};