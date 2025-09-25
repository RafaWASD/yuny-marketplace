// Lightweight wrapper around react-hot-toast that fails gracefully when the
// dependency is missing. This avoids the entire app breaking during dev if
// the package hasn't been installed yet.
import React from 'react';

export async function safeToastSuccess(msg: string) {
  try {
    const rt = await import('react-hot-toast');
    rt.toast.success(msg);
  } catch (e) {
    // dependency missing or failed to load - ignore
  }
}

export async function safeToastError(msg: string) {
  try {
    const rt = await import('react-hot-toast');
    rt.toast.error(msg);
  } catch (e) {
    // ignore
  }
}

export const ToasterShim: React.FC = () => {
  const [ToasterComp, setToasterComp] = React.useState<React.ComponentType | null>(null);
  React.useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const rt = await import('react-hot-toast');
        if (mounted) setToasterComp(() => rt.Toaster as any);
      } catch (e) {
        // ignore
      }
    })();
    return () => { mounted = false; };
  }, []);
  if (!ToasterComp) return null;
  return React.createElement(ToasterComp as any, {});
};

export default {
  success: safeToastSuccess,
  error: safeToastError,
};
