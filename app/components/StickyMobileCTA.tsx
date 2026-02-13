"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

const HOTMART_URL = "https://pay.hotmart.com/F104430311M";

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 border-t border-navy-700 bg-navy-950/95 backdrop-blur-sm transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <div>
          <p className="text-sm font-bold text-white">R$ 27,00</p>
          <p className="text-xs text-gray-400">Acesso imediato</p>
        </div>
        <a
          href={HOTMART_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({ event: "cta_click", cta_label: "Comprar Agora" });
          }}
          className="cta-glow rounded-lg bg-orange-500 px-6 py-3 text-sm font-bold uppercase text-white transition-colors hover:bg-orange-400"
        >
          Comprar Agora
        </a>
      </div>
    </div>
  );
}
