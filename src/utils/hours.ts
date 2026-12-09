import { RESTAURANT_INFO } from '../data/restaurant';
import type { DayOfWeek } from '../types';

const DAYS: DayOfWeek[] = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

function timeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export function getOpenStatus(now: Date = new Date()): {
  isOpen: boolean;
  today: DayOfWeek;
  statusText: string;
  todayHoursLabel: string;
} {
  const today = DAYS[now.getDay()];
  const schedule = RESTAURANT_INFO.openingHours.find((h) => h.day === today);

  if (!schedule) {
    return {
      isOpen: false,
      today,
      statusText: 'Abhi band hai',
      todayHoursLabel: 'Closed',
    };
  }

  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const openMinutes = timeToMinutes(schedule.open);
  const closeMinutes = timeToMinutes(schedule.close);

  const isOpen = currentMinutes >= openMinutes && currentMinutes <= closeMinutes;

  return {
    isOpen,
    today,
    statusText: isOpen ? 'Abhi khula hai' : 'Abhi band hai',
    todayHoursLabel: schedule.label,
  };
}
