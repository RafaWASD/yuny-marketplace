export interface TagDetails {
  id: string;
  label: string;
}

export const tagMap: Record<string, TagDetails> = {
  'software': {
    id: 'software',
    label: 'Software'
  },
  'hardware': {
    id: 'hardware',
    label: 'Hardware'
  },
  'security': {
    id: 'security',
    label: 'Segurança'
  },
  'home': {
    id: 'home',
    label: 'Casa'
  },
  'kitchen': {
    id: 'kitchen',
    label: 'Cozinha'
  },
  'electronics': {
    id: 'electronics',
    label: 'Eletrônica'
  },
  'tablet': {
    id: 'tablet',
    label: 'Tablet'
  },
  'health': {
    id: 'health',
    label: 'Saúde'
  },
  'supplements': {
    id: 'supplements',
    label: 'Suplementos'
  },
  'nootropics': {
    id: 'nootropics',
    label: 'Nootrópicos'
  },
  'sleep': {
    id: 'sleep',
    label: 'Sono'
  }
};

export function getTagLabel(tagId: string): string {
  return tagMap[tagId]?.label || tagId;
}

export function getTagId(label: string): string {
  const entry = Object.entries(tagMap).find(([_, details]) => details.label === label);
  return entry ? entry[0] : label.toLowerCase();
}
