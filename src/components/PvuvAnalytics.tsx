"use client";

import { useEffect } from "react";

export function PvuvAnalytics() {
  useEffect(() => {
    if (document.querySelector('script[data-site="BBopefzu"]')) return;
    const script = document.createElement("script");
    script.src = "https://www.pvuv.ai/f.js";
    script.defer = true;
    script.setAttribute("data-site", "BBopefzu");
    script.setAttribute("data-api", "https://in.pvuv.ai");
    document.body.appendChild(script);
  }, []);

  return null;
}

