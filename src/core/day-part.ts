export type DayPart = "morning" | "noon" | "afternoon" | "evening" | "night";

const MIN = 60_000;
const DAY = 1440 * MIN;
interface Sun { state: string; attributes: Record<string, any> }

/**
 * Which part of the day it is, from the real sunrise and sunset of HA's `sun.sun`, so it moves with the seasons.
 * Daylight is split into morning, noon and afternoon; the evening starts half an hour before sunset and
 * lasts until 21:00, or an hour after sunset where the sun sets late.
 */
export function dayPart(sun: Sun | undefined, now = new Date()): DayPart {
  const t = now.getTime();
  const rising = Date.parse(sun?.attributes.next_rising);
  const setting = Date.parse(sun?.attributes.next_setting);
  if (!rising || !setting) return sun?.state === "below_horizon" ? "night" : "noon";
  if (setting < rising) {
    const start = rising - DAY;
    if (setting - t < 30 * MIN) return "evening";
    const gone = (t - start) / (setting - start);
    return gone < 0.3 ? "morning" : gone < 0.65 ? "noon" : "afternoon";
  }
  if (rising - t < 30 * MIN) return "morning";
  const hour = now.getHours();
  return t - (setting - DAY) < 60 * MIN || (hour >= 12 && hour < 21) ? "evening" : "night";
}
