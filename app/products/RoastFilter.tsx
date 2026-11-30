"use client";

import { useRouter, useSearchParams } from "next/navigation";

export function RoastFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeRoast = searchParams.get("roast") || "all";

  const handleFilter = (roast: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (roast === "all") {
      params.delete("roast");
    } else {
      params.set("roast", roast);
    }
    router.push(`/products?${params.toString()}`);
  };

  const options = [
    { label: "Alle Röstungen", value: "all" },
    { label: "Hell (Light)", value: "light" },
    { label: "Mittel (Medium)", value: "medium" },
    { label: "Dunkel (Dark)", value: "dark" },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2 bg-stone-100 p-1.5 rounded-xl border border-stone-200 text-sm">
      <span className="text-stone-500 font-medium px-2 hidden sm:inline">Röstgrad:</span>
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => handleFilter(opt.value)}
          className={`px-3 py-1.5 rounded-lg transition text-xs font-semibold ${
            activeRoast === opt.value
              ? "bg-amber-900 text-white shadow-sm"
              : "text-stone-700 hover:bg-stone-200"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
