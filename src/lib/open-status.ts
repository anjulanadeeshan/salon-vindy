import type { OpeningHours, Weekday } from "@/config/site";

const TIME_ZONE = "Asia/Colombo";
export const weekdays: Weekday[] = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

/** "19:00" → "7:00 PM" */
export function formatTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

function nowInSalonTime(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: TIME_ZONE, weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(date);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return { day: get("weekday").toLowerCase() as Weekday, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export const isAllDay = (time: { open: string; close: string }) => time.open === "00:00" && time.close === "24:00";

export type OpenStatus = { isOpen: boolean; label: string };

export function getOpenStatus(hours: OpeningHours, date = new Date()): OpenStatus {
  const { day, minutes } = nowInSalonTime(date);
  const today = hours[day];

  if (today && isAllDay(today)) {
    return { isOpen: true, label: "Open now · 24 hours" };
  }

  if (today && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    return { isOpen: true, label: `Open now · until ${formatTime(today.close)}` };
  }
  if (today && minutes < toMinutes(today.open)) {
    return { isOpen: false, label: `Closed · opens ${formatTime(today.open)}` };
  }

  // Find the next day the salon opens.
  const start = weekdays.indexOf(day);
  for (let offset = 1; offset <= 7; offset += 1) {
    const nextDay = weekdays[(start + offset) % 7];
    const next = hours[nextDay];
    if (next) {
      const when = offset === 1 ? "tomorrow" : nextDay.charAt(0).toUpperCase() + nextDay.slice(1);
      return { isOpen: false, label: `Closed · opens ${when} ${formatTime(next.open)}` };
    }
  }
  return { isOpen: false, label: "Closed" };
}
