export default function Clock({ time, date }: any) {
  return (
    <>
      <div className="text-6xl font-bold mb-4">{time}</div>
      <div className="text-gray-300">{date}</div>
    </>
  );
}