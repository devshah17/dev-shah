"use client";

import { useEffect, useState } from "react";

export function LiveIstClock({ className }: { className?: string }) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    function formatNow() {
      try {
        return new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
      } catch {
        return "IST";
      }
    }

    const initial = window.setTimeout(() => setTime(formatNow()), 0);
    const interval = window.setInterval(() => setTime(formatNow()), 30000);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <span className={className} suppressHydrationWarning>
      {time ? `${time} IST` : "India · IST"}
    </span>
  );
}
