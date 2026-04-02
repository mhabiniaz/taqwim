export interface EventType {
  date: string;
  title: string;
  holiday: boolean;
}

export interface PrayerTimes {
  Fajr?: string;
  Sunrise?: string;
  Dhuhr?: string;
  Maghrib?: string;
  Isha?: string;
}