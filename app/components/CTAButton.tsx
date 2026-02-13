"use client";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

const HOTMART_URL = "https://pay.hotmart.com/F104430311M";

interface CTAButtonProps {
  label: string;
  sublabel?: string;
  size?: "default" | "large";
  className?: string;
}

export default function CTAButton({
  label,
  sublabel,
  size = "default",
  className = "",
}: CTAButtonProps) {
  const sizeClasses =
    size === "large"
      ? "px-10 py-5 text-lg md:text-xl"
      : "px-8 py-4 text-base md:text-lg";

  return (
    <a
      href={HOTMART_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "cta_click", cta_label: label });
      }}
      className={`cta-glow inline-flex flex-col items-center justify-center rounded-xl bg-orange-500 font-bold uppercase tracking-wide text-white transition-all duration-300 hover:bg-orange-400 hover:scale-105 ${sizeClasses} ${className}`}
    >
      <span>{label}</span>
      {sublabel && (
        <span className="mt-1 text-sm font-normal normal-case opacity-90">
          {sublabel}
        </span>
      )}
    </a>
  );
}
