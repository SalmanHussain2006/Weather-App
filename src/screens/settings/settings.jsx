export default function WeatherAppSettingsPanel() {
  const items = [
    { label: "Driving Mode", icon: "🚗", bg: "bg-sky-500" },
    { label: "Preferences", icon: "✓", bg: "bg-green-600" },
    { label: "Notifications", icon: "🔔", bg: "bg-fuchsia-400" },
    { label: "General", icon: "⚙", bg: "bg-cyan-400" },
    { label: "Language", icon: "🌐", bg: "bg-blue-500" },
    { label: "Help & FAQ", icon: "?", bg: "bg-indigo-500" },
    { label: "About", icon: "i", bg: "bg-cyan-500" },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md overflow-hidden rounded-[28px] bg-[#efeff1] shadow-xl border border-slate-200">
        <div className="flex items-center justify-between bg-white px-5 py-6 border-b border-slate-200">
          <button
            aria-label="Back"
            className="text-[34px] leading-none text-slate-700"
          >
            ←
          </button>

          <h1 className="text-[28px] font-semibold tracking-[-0.02em] text-slate-900 flex-1 ml-4">
            Settings
          </h1>

          <button
            aria-label="Close"
            className="text-[34px] leading-none text-slate-500"
          >
            ×
          </button>
        </div>

        <div className="bg-[#f3f3f5] py-2">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-6 bg-[#efeff1] px-6 py-5 border-t border-[#d6d6da] first:border-t-0"
            >
              <div
                className={`h-14 w-14 rounded-full ${item.bg} flex items-center justify-center text-white text-[30px] font-semibold shrink-0`}
              >
                <span className="translate-y-[-1px]">{item.icon}</span>
              </div>

              <span className="text-[22px] font-semibold tracking-[-0.02em] text-slate-900">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
