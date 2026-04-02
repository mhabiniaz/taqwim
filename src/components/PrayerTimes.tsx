export default function PrayerTimesBox({ times }: any) {
  return (
    <div className="grid grid-cols-2 gap-3 text-sm">
      <div>صبح: {times.Fajr ?? "--:--"}</div>
      <div>طلوع: {times.Sunrise ?? "--:--"}</div>
      <div>ظهر: {times.Dhuhr ?? "--:--"}</div>
      <div>مغرب: {times.Maghrib ?? "--:--"}</div>
    </div>
  );
}