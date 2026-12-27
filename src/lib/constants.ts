import type { StateAliasInfo } from '../types';

export const CIN_MIN_YEAR = 1850;
export const CIN_LENGTH = 21;
export const LLPIN_CLEAN_LENGTH = 7;

/**
 * Canonical MCA State & Union Territory codes covering all 36 Indian States & UTs.
 * Note: MCA retains both historical codes DN (Dadra & Nagar Haveli) and DD (Daman & Diu)
 * after the 2020 UT merger, so 37 canonical 2-letter codes are listed.
 */
export const INDIAN_STATES: Record<string, string> = {
  AN: 'Andaman & Nicobar Islands',
  AP: 'Andhra Pradesh',
  AR: 'Arunachal Pradesh',
  AS: 'Assam',
  BR: 'Bihar',
  CH: 'Chandigarh',
  CT: 'Chhattisgarh',
  DD: 'Daman & Diu',
  DL: 'Delhi',
  DN: 'Dadra & Nagar Haveli',
  GA: 'Goa',
  GJ: 'Gujarat',
  HP: 'Himachal Pradesh',
  HR: 'Haryana',
  JH: 'Jharkhand',
  JK: 'Jammu & Kashmir',
  KA: 'Karnataka',
  KL: 'Kerala',
  LA: 'Ladakh',
  LD: 'Lakshadweep',
  MH: 'Maharashtra',
  ML: 'Meghalaya',
  MN: 'Manipur',
  MP: 'Madhya Pradesh',
  MZ: 'Mizoram',
  NL: 'Nagaland',
  OR: 'Odisha',
  PB: 'Punjab',
  PY: 'Puducherry',
  RJ: 'Rajasthan',
  SK: 'Sikkim',
  TG: 'Telangana',
  TN: 'Tamil Nadu',
  TR: 'Tripura',
  UP: 'Uttar Pradesh',
  UR: 'Uttarakhand',
  WB: 'West Bengal',
};

/**
 * Alternate / legacy / GST-style state codes accepted with an amber warning flag.
 * Per user requirement: do NOT mark these invalid — accept them, highlight them,
 * and explain the canonical MCA code clearly.
 */
export const STATE_CODE_ALIASES: Record<string, StateAliasInfo> = {
  TS: {
    canonicalCode: 'TG',
    stateName: 'Telangana',
    note: 'Uses alternate state code "TS" (ISO/postal/GST style) instead of MCA\'s standard CIN code "TG". Accepted as valid Telangana — verify exact CIN on the MCA portal if filing.',
  },
  UK: {
    canonicalCode: 'UR',
    stateName: 'Uttarakhand',
    note: 'Uses alternate state code "UK" (ISO/postal/GST style) instead of MCA\'s standard CIN code "UR". Accepted as valid Uttarakhand — verify exact CIN on the MCA portal if filing.',
  },
  UA: {
    canonicalCode: 'UR',
    stateName: 'Uttarakhand',
    note: 'Uses legacy state code "UA" (Uttaranchal, pre-2007) instead of MCA\'s standard CIN code "UR". Accepted as valid Uttarakhand — older filings may retain "UA".',
  },
  OD: {
    canonicalCode: 'OR',
    stateName: 'Odisha',
    note: 'Uses alternate state code "OD" (ISO/postal/GST style) instead of MCA\'s standard CIN code "OR". Accepted as valid Odisha — verify exact CIN on the MCA portal if filing.',
  },
  CG: {
    canonicalCode: 'CT',
    stateName: 'Chhattisgarh',
    note: 'Uses alternate state code "CG" (ISO/postal/GST style) instead of MCA\'s standard CIN code "CT". Accepted as valid Chhattisgarh — verify exact CIN on the MCA portal if filing.',
  },
  DH: {
    canonicalCode: 'DN',
    stateName: 'Dadra & Nagar Haveli and Daman & Diu',
    note: 'Uses merged UT code "DH" instead of MCA\'s legacy CIN codes "DN" or "DD". Accepted as valid — verify exact CIN on the MCA portal if filing.',
  },
};

/**
 * Official MCA 3-letter Company Type / Ownership codes (positions 13–15 of a CIN).
 */
export const COMPANY_TYPES: Record<string, string> = {
  PTC: 'Private Limited Company',
  PLC: 'Public Limited Company',
  OPC: 'One Person Company',
  GOI: 'Union Government Company',
  SGC: 'State Government Company',
  NPL: 'Section 8 / Non-Profit Company',
  FTC: 'Subsidiary of Foreign Company',
  ULL: 'Unlimited Company (Private)',
  ULT: 'Unlimited Company (Public)',
  GAP: 'General Association (Public)',
  GAT: 'General Association (Private)',
};

/**
 * NIC 2-digit industry division hints for the first two digits of the 5-digit NIC code.
 * Gives CAs and business owners quick sector context while preserving the exact 5-digit code.
 */
export const NIC_DIVISIONS: Record<string, string> = {
  '01': 'Agriculture, Hunting & Related Services',
  '02': 'Forestry & Logging',
  '03': 'Fishing & Aquaculture',
  '05': 'Fishing / Coal & Lignite Mining',
  '06': 'Extraction of Crude Petroleum & Natural Gas',
  '07': 'Mining of Metal Ores',
  '08': 'Other Mining & Quarrying',
  '09': 'Mining Support Services',
  '10': 'Coal Mining / Food Products Manufacturing',
  '11': 'Oil & Gas / Beverages Manufacturing',
  '13': 'Mining / Textiles Manufacturing',
  '14': 'Quarrying / Wearing Apparel',
  '15': 'Food & Beverages / Leather Products',
  '16': 'Tobacco / Wood Products',
  '17': 'Textiles / Paper Products',
  '18': 'Apparel / Printing & Media',
  '19': 'Leather / Coke & Refined Petroleum',
  '20': 'Wood / Chemicals & Chemical Products',
  '21': 'Paper / Pharmaceuticals & Medicinal Products',
  '22': 'Publishing & Printing / Rubber & Plastics',
  '23': 'Refined Petroleum / Non-Metallic Minerals',
  '24': 'Chemicals / Basic Metals',
  '25': 'Rubber & Plastics / Fabricated Metals',
  '26': 'Non-Metallic Minerals / Electronics & Optics',
  '27': 'Basic Metals / Electrical Equipment',
  '28': 'Fabricated Metals / Machinery & Equipment',
  '29': 'Machinery / Motor Vehicles & Trailers',
  '30': 'Office Machinery / Other Transport Equipment',
  '31': 'Electrical Machinery / Furniture',
  '32': 'Electronics & Telecom / Other Manufacturing',
  '33': 'Precision Instruments / Repair & Installation',
  '34': 'Motor Vehicles & Trailers',
  '35': 'Electricity, Gas & Steam Supply',
  '36': 'Furniture / Water Collection & Supply',
  '37': 'Recycling / Sewerage',
  '38': 'Waste Collection, Treatment & Recovery',
  '40': 'Electricity, Gas & Water Supply',
  '41': 'Construction of Buildings',
  '42': 'Civil Engineering',
  '43': 'Specialized Construction Activities',
  '45': 'Construction / Motor Vehicle Trade',
  '46': 'Wholesale Trade',
  '47': 'Retail Trade',
  '49': 'Land Transport & Pipelines',
  '50': 'Motor Vehicle Sale / Water Transport',
  '51': 'Wholesale Trade / Air Transport',
  '52': 'Retail Trade / Warehousing & Support',
  '55': 'Hotels, Restaurants & Accommodation',
  '56': 'Food & Beverage Service Activities',
  '58': 'Publishing Activities',
  '59': 'Motion Picture, Video & Sound Production',
  '60': 'Land Transport / Broadcasting',
  '61': 'Water Transport / Telecommunications',
  '62': 'Air Transport / Computer Programming & IT',
  '63': 'Transport Support / Information Services',
  '64': 'Post & Telecom / Financial Services',
  '65': 'Financial Intermediation / Insurance',
  '66': 'Insurance & Pension / Auxiliary Finance',
  '67': 'Financial Auxiliary Activities',
  '68': 'Real Estate Activities',
  '69': 'Legal & Accounting Activities',
  '70': 'Real Estate / Head Offices & Management Consultancy',
  '71': 'Equipment Rental / Architecture & Engineering',
  '72': 'Computer & Related Activities / R&D',
  '73': 'R&D / Advertising & Market Research',
  '74': 'Business & Professional Services',
  '75': 'Veterinary Activities',
  '77': 'Rental & Leasing Activities',
  '78': 'Employment & Staffing Activities',
  '79': 'Travel Agency & Tour Operators',
  '80': 'Education / Security & Investigation',
  '82': 'Office Admin & Business Support',
  '85': 'Health & Social Work / Education',
  '86': 'Human Health Activities',
  '88': 'Social Work Activities',
  '90': 'Sewage & Waste / Creative Arts & Entertainment',
  '91': 'Libraries, Museums & Cultural Activities',
  '92': 'Recreational, Cultural & Sporting Activities',
  '93': 'Other Service Activities / Sports & Amusement',
  '95': 'Repair of Computers & Personal Goods',
  '96': 'Other Personal Service Activities',
  '99': 'Extra-Territorial Organisations',
};

/**
 * Realistic mixed sample entries for the one-click "Try Sample List" button.
 * Showcases valid Companies, Listed, OPC, Govt, Non-Profit, legacy state warnings,
 * valid LLPs (with/without hyphen, lowercase), and pinpoint errors.
 */
export const SAMPLE_ENTRIES: string[] = [
  'L17110MH1973PLC019786',
  'L85110KA1981PLC013115',
  'U72200DL2019PTC345678',
  'U74999TN2021OPC142310',
  'L65191DL1988GOI032693',
  'U85300KA2020NPL134567',
  'U72900TS2022PTC165432',
  'U45200OD2018PTC029411',
  'AAA-1234',
  'aab5678',
  'U72200MH2019PTC123',
  'X72200XX2099ZZZ123456',
  'U72A00KA2020PTC123456',
  'L17110MH1973PLC01978A',
  'AB12-345',
  'INVALID_ENTRY_WITH_EXCESSIVE_LENGTH_ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
];

export const CIN_REGEX = /^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/;
export const LLPIN_REGEX = /^[A-Z]{3}-?[0-9]{4}$/;
