'use client';

import { useEffect } from 'react';

/** Drops ?error=… from the address bar once shown, so it doesn't stick after the next action. */
export default function ClearErrorParam() {
  useEffect(() => {
    const url = new URL(window.location.href);
    if (!url.searchParams.has('error')) return;
    url.searchParams.delete('error');
    window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
  }, []);
  return null;
}
