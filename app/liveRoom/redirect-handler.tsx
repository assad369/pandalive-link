"use client";

import { useEffect, useState } from "react";

/**
 * Auto-redirects to the app on page load.
 * - Android Chrome: uses intent:// URL (raw custom schemes are blocked by Chrome)
 * - iOS Safari: uses custom scheme directly
 * - Fallback: shows "Open in App" button after a short delay
 */
export default function RedirectHandler({ query }: { query: string }) {
  const [showFallback, setShowFallback] = useState(false);

  // Forward the full query string (id, liveId, hostUserId, hostUserName,
  // hostUserPhotoUrl) into the app so it can join the room and render host info.
  const suffix = query ? `?${query}` : "";
  const intentUrl = `intent://liveRoom${suffix}#Intent;scheme=pandalive;package=com.panda.live;end`;
  const customSchemeUrl = `pandalive://liveRoom${suffix}`;

  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    const isAndroid = ua.includes("android");
    const isIOS = /iphone|ipad|ipod/.test(ua);

    if (isAndroid) {
      window.location.href = intentUrl;
    } else if (isIOS) {
      window.location.href = customSchemeUrl;
    }

    // If the app didn't open (not installed, or desktop), show fallback UI
    const timer = setTimeout(() => setShowFallback(true), 1500);
    return () => clearTimeout(timer);
  }, [intentUrl, customSchemeUrl]);

    if (!showFallback) {
    return (
      <p style={{ marginTop: "2rem", fontSize: "1rem", opacity: 0.8 }}>
        Opening pandalive…
      </p>
    );
  }

  return (
    <>
      <a
        href={intentUrl}
        style={{
          marginTop: "2rem",
          padding: "0.9rem 2rem",
          background: "#fff",
          color: "#7C3AED",
          borderRadius: 12,
          textDecoration: "none",
          fontWeight: 700,
          fontSize: "1.1rem",
        }}
      >
        Open in App
      </a>

      <p style={{ marginTop: "2rem", fontSize: "0.9rem", opacity: 0.8 }}>
        Don&apos;t have the app yet?
      </p>

      <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem" }}>
        {/* TODO: Replace # with actual store URLs when published */}
        <a
          href="#"
          style={{
            padding: "0.6rem 1.2rem",
            background: "#000",
            color: "#fff",
            borderRadius: 8,
            textDecoration: "none",
            fontWeight: 600,
            fontSize: "0.9rem",
          }}
        >
          App Store
        </a>
        <a
          href="#"
          style={{
            padding: "0.6rem 1.2rem",
            background: "#000",
            color: "#fff",
            borderRadius: 8,
            textDecoration: "none",
            fontWeight: 600,
            fontSize: "0.9rem",
          }}
        >
          Google Play
        </a>
      </div>
    </>
  );
}
