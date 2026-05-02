"use client";

import { useEffect } from "react";

export default function PwaRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    const registerServiceWorker = async () => {
      try {
        await navigator.serviceWorker.register("/sw.js");
      } catch {
        // Registration can fail in unsupported or restricted browser contexts.
      }
    };

    registerServiceWorker();
  }, []);

  return null;
}
