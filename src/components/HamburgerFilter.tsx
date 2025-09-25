import { useState, useRef, useEffect } from 'react';
import { useGlobal } from '../context/GlobalContext';

export default function HamburgerFilter() {
  const { categories, selectedCategory, setSelectedCategory } = useGlobal();
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (menuRef.current && btnRef.current) {
        if (!menuRef.current.contains(e.target as Node) && !btnRef.current.contains(e.target as Node)) {
          setOpen(false);
        }
      }
    }
    if (open) document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  return (
    <div className="relative">
      <button
        ref={btnRef}
        aria-label="Abrir filtros"
        className="p-2 mr-4 text-gray-700 hover:text-purple-600"
        onClick={() => setOpen((v) => !v)}
      >
        <span style={{ display: 'inline-block', width: 20 }}>
          <svg width="20" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect y="1" width="20" height="2" rx="1" fill="currentColor" />
            <rect y="6" width="20" height="2" rx="1" fill="currentColor" />
            <rect y="11" width="20" height="2" rx="1" fill="currentColor" />
          </svg>
        </span>
      </button>

      {open && (
        <div ref={menuRef} className="absolute right-0 mt-2 w-48 bg-white border rounded shadow z-50">
          <div className="p-2">
            <div className="font-semibold px-2 py-1">Categorias</div>
            <div className="flex flex-col gap-1 max-h-48 overflow-auto p-2">
              <button
                className={`text-left px-2 py-1 rounded ${selectedCategory === null ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                onClick={() => { setSelectedCategory(null); setOpen(false); }}
              >
                Todas
              </button>
              {categories.map((c) => (
                <button
                  key={c}
                  className={`text-left px-2 py-1 rounded ${selectedCategory === c ? 'bg-gray-100 font-semibold' : 'hover:bg-gray-50'}`}
                  onClick={() => { setSelectedCategory(c); setOpen(false); }}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
