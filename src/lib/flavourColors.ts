export interface FlavourAccent {
  label: string;
  color: string;
}

const FLAVOUR_ACCENTS: Array<{ keywords: string[]; label: string; color: string }> = [
  {
    keywords: ['strawberry', 'berry', 'cherry', 'black forest', 'blackforest', 'tutti'],
    label: 'Strawberry',
    color: '#F15B70',
  },
  {
    keywords: ['chocolate', 'choco', 'cocoa', 'coffee', 'espresso'],
    label: 'Chocolate',
    color: '#75412F',
  },
  {
    keywords: ['mango', 'alphonso'],
    label: 'Mango',
    color: '#F4B64B',
  },
  {
    keywords: ['pista', 'pistachio', 'kesar'],
    label: 'Pistachio',
    color: '#A7BC65',
  },
  {
    keywords: ['butterscotch', 'caramel', 'honey', 'anjeer', 'almond', 'praline', 'toffee', 'nut'],
    label: 'Butterscotch',
    color: '#DDAA85',
  },
  {
    keywords: ['black current', 'blackcurrant', 'currant', 'lychee', 'sundae', 'mello'],
    label: 'Black Currant',
    color: '#B66AA7',
  },
];

export function getFlavourAccent(nameOrId: string): FlavourAccent | null {
  const lower = nameOrId.toLowerCase();
  for (const entry of FLAVOUR_ACCENTS) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return { label: entry.label, color: entry.color };
    }
  }
  return null;
}

export function getFlavourSwatchesForText(text: string): FlavourAccent[] {
  const lower = text.toLowerCase();
  const seen = new Set<string>();
  const matches: FlavourAccent[] = [];
  for (const entry of FLAVOUR_ACCENTS) {
    if (entry.keywords.some((kw) => lower.includes(kw)) && !seen.has(entry.label)) {
      seen.add(entry.label);
      matches.push({ label: entry.label, color: entry.color });
    }
  }
  return matches.slice(0, 4);
}

export function getAllFlavourAccents(): FlavourAccent[] {
  return FLAVOUR_ACCENTS.map(({ label, color }) => ({ label, color }));
}

