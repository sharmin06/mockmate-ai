export default function Stats() {
  const items = [
    { label: "Roles", value: "10+" },
    { label: "Questions", value: "50+" },
    { label: "AI Feedback", value: "Real-time" },
    { label: "Practice", value: "24/7" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

      {items.map((item, i) => (
        <div
          key={i}
          className="p-6 rounded-2xl bg-[#181118] border border-white/10 hover:border-pink-500/40 transition"
        >

          <h3 className="text-2xl font-bold text-white">
            {item.value}
          </h3>

          <p className="text-gray-400 text-sm mt-1">
            {item.label}
          </p>

        </div>
      ))}

    </div>
  );
}