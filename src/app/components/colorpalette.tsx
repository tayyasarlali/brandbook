// components/ColorPalette.tsx
export default function ColorPalette() {
  const colors = [
    { name: "Primary", hex: "#C69AC9" },
    { name: "Secondary", hex: "#F2E6F5" },
    { name: "Neutral Dark", hex: "#333333" },
    { name: "Neutral Light", hex: "#F9F9F9" },
  ];
  return (
    <section className="py-20 px-8 bg-gray-50">
      <h2 className="mb-6 text-3xl font-bold">COLOR PALETTE</h2>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {colors.map((c) => (
          <div key={c.hex} className="flex flex-col items-center">
            <div
              className="w-100 h-90 rounded-lg shadow-md"
              style={{ backgroundColor: c.hex }}
            />
            <p className="mt-2 text-sm">{c.name}</p>
            <p className="text-xs text-gray-500">{c.hex}</p>
          </div>
        ))}
      </div>
    </section>
  );
}