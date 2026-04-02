export default function EventBanner({ event }: any) {
  if (!event) return null;

  return (
    <div className="bg-red-500/20 p-2 rounded mb-4">
      🎉 {event.title}
    </div>
  );
}