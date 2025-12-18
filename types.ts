export interface UTMParams {
  url: string;
  source: string;
  medium: string;
  campaignDate: string;
  campaignObjective: string;
  campaignDetail: string;
  term: string;
  content: string;
}

export interface GeneratedUTM {
  fullUrl: string;
  campaignName: string;
}

export interface Preset {
  label: string;
  source: string;
  medium: string;
}

export enum CampaignObjective {
  AWARENESS = 'awareness',
  CONVERSAO = 'conversao',
  RETENCAO = 'retencao',
  WINBACK = 'winback',
  TRAFEGO = 'trafego',
  LEADS = 'leads'
}
