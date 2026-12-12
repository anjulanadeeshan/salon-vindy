"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { formatTime, getOpenStatus, isAllDay, weekdays, type OpenStatus as Status } from "@/lib/open-status";

/** "Open now · until 7:00 PM" chip. Renders nothing until opening hours are set in the site config. */
export function OpenStatus({ className = "" }: { className?: string }) {
  const hours = siteConfig.openingHours;
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    if (!hours) return;
    // Computed on the client so the status reflects the visitor's current time, not the build time.
    const update = () => setStatus(getOpenStatus(hours));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, [hours]);

  if (!hours || !status) return null;

  return (
    <span className={`open-status ${status.isOpen ? "is-open" : "is-closed"} ${className}`}>
      <span className="open-status-dot" aria-hidden="true" />
      {status.label}
    </span>
  );
}

/** Weekly hours table. Renders nothing until opening hours are set. */
export function OpeningHoursList() {
  const hours = siteConfig.openingHours;
  if (!hours) return null;

  if (weekdays.every((day) => hours[day] && isAllDay(hours[day]))) {
    return (
      <dl className="opening-hours">
        <div>
          <dt>Every day</dt>
          <dd>Open 24 hours</dd>
        </div>
      </dl>
    );
  }

  return (
    <dl className="opening-hours">
      {weekdays.map((day) => {
        const time = hours[day];
        return (
          <div key={day}>
            <dt>{day.charAt(0).toUpperCase() + day.slice(1)}</dt>
            <dd>{!time ? "Closed" : isAllDay(time) ? "Open 24 hours" : `${formatTime(time.open)} – ${formatTime(time.close)}`}</dd>
          </div>
        );
      })}
    </dl>
  );
}
