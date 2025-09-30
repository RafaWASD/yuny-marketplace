import { getTagLabel } from '../utils/tagMapping';

interface FilterBarProps {
  tags: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
}

export default function FilterBar({ tags, selected, onChange }: FilterBarProps) {
  const toggle = (tag: string) => {
    const next = selected.includes(tag)
      ? selected.filter((t) => t !== tag)
      : [...selected, tag];
    onChange(next);
  };

  return (
    <div style={{ margin: '12px 0' }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => toggle(tag)}
            aria-pressed={selected.includes(tag)}
            style={{
              padding: '6px 10px',
              borderRadius: 999,
              border: selected.includes(tag) ? '2px solid #000' : '1px solid #000',
              background: selected.includes(tag) ? '#000' : '#fff',
              color: selected.includes(tag) ? '#fff' : '#000',
              cursor: 'pointer',
            }}
          >
            {getTagLabel(tag)}
          </button>
        ))}
        {selected.length > 0 && (
          <button
            onClick={() => onChange([])}
            style={{ padding: '6px 10px', borderRadius: 8, background: '#f2f2f2', border: 'none', cursor: 'pointer' }}
          >
            Limpar
          </button>
        )}
      </div>
    </div>
  );
}
