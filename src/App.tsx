import { useEffect, useState } from "react";

import Clock from "./components/Clock";
import EventBanner from "./components/EventBanner";
import PrayerTimesBox from "./components/PrayerTimes";
import CalendarBox from "./components/CalendarBox";

import { events } from "./data/events";
import { getPersianDate } from "./utils/date";
import { getPrayerTimes } from "./services/api";

// ✅ فقط تغییر مهم اینجاست
import type { EventType, PrayerTimes } from "./types";

export default function App() {
  const [time, setTime] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [city, setCity] = useState<string>("Tehran");
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimes>({});
  const [todayEvent, setTodayEvent] = useState<EventType | null>(null);
  const [selectedDate, setSelectedDate] = useState<any>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      setTime(now.toLocaleTimeString("fa-IR"));
      setDate(
        now.toLocaleDateString("fa-IR", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      );

      const today = getPersianDate(now);
      const found = events.find((e) => e.date === today);

      setTodayEvent(found || null);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    getPrayerTimes(city).then(setPrayerTimes);
  }, [city]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-black to-gray-900 flex items-center justify-center text-white p-4">
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-8 w-full max-w-md text-center">

        <select
          className="mb-6 w-full p-2 rounded-lg bg-white/20"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          <option>Tehran</option>
          <option>Mashhad</option>
          <option>Shiraz</option>
        </select>

        <Clock time={time} date={date} />
        <EventBanner event={todayEvent} />
        <PrayerTimesBox times={prayerTimes} />
        <CalendarBox value={selectedDate} onChange={setSelectedDate} />

      </div>
    </div>
  );
}