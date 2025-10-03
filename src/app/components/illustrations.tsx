// components/Illustrations.tsx
export default function Illustrations() {
  return (
    <section className="py-20 px-8 bg-white">
      <h2 className="mb-6 text-3xl font-bold">ILLUSTRATIONS</h2>
      <p className="mb-8 max-w-3xl text-lg text-gray-700">
        Our illustration style is minimal, clean, and aligned with our 
        brand’s elegance.
      </p>
      <img
        src="/images/gr.jpeg"
        alt="Illustration Example"
        className="max-w-400 h-200 rounded-xl shadow-lg h"
      />
    </section>
  );
}