import React, { useState } from "react";

export function SafeImage({
  src,
  alt,
  fallbackTitle = "Radhe Krishna Coliving Space",
  className = "",
  eager = false,
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`media-fallback ${className}`} role="img" aria-label={alt || fallbackTitle}>
        <svg
          width="36"
          height="36"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16 48V30c0-8.837 7.163-16 16-16s16 7.163 16 16v18"
            stroke="#0e4d54"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M24 48V32c0-4.418 3.582-8 8-8s8 3.582 8 8v16"
            stroke="#9c7a3c"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line x1="12" y1="48" x2="52" y2="48" stroke="#0e4d54" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <span className="media-fallback-title">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
