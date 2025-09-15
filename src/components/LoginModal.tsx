import { useGlobal } from '../context/GlobalContext';
import { useNavigate } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import pt from '../i18n/pt';

export default function LoginModal() {
  const { showLoginModal, closeLoginModal } = useGlobal();
  const navigate = useNavigate();
  const modalRef = useRef<HTMLDivElement | null>(null);
  const firstButtonRef = useRef<HTMLButtonElement | null>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!showLoginModal) return;
    previouslyFocused.current = document.activeElement as HTMLElement | null;

    const id = setTimeout(() => {
      firstButtonRef.current?.focus();
    }, 0);

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLoginModal();
      }
    }

    document.addEventListener('keydown', onKeyDown as any);

    return () => {
      clearTimeout(id);
      document.removeEventListener('keydown', onKeyDown as any);
      previouslyFocused.current?.focus();
    };
  }, [showLoginModal, closeLoginModal]);

  if (!showLoginModal) return null;

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key !== 'Tab' || !modalRef.current) return;
    const nodes = modalRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
    const focusable = Array.from(nodes).filter((n) => n.offsetParent !== null);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-modal-title"
        onKeyDown={handleKeyDown}
        className="bg-white rounded-2xl shadow-lg p-8 max-w-sm w-full border border-gray-200 text-center"
      >
        <h3 id="login-modal-title" className="text-2xl font-bold mb-4 text-purple-700">{pt.loginModal.title}</h3>
        <p className="text-gray-600 mb-6">{pt.loginModal.desc}</p>
        <div className="flex gap-4 justify-center">
          <button
            ref={firstButtonRef}
            className="px-6 py-2 rounded-lg bg-purple-600 text-white font-bold hover:bg-purple-700"
            onClick={() => { closeLoginModal(); navigate('/login'); }}
          >
            {pt.loginModal.login}
          </button>
          <button
            className="px-6 py-2 rounded-lg bg-white border border-purple-600 text-purple-600 font-bold hover:bg-purple-50"
            onClick={() => { closeLoginModal(); navigate('/register'); }}
          >
            {pt.loginModal.createAccount}
          </button>
        </div>
        <button
          className="mt-6 text-xs text-gray-400 underline"
          onClick={closeLoginModal}
        >
          {pt.loginModal.cancel}
        </button>
      </div>
    </div>
  );
}

