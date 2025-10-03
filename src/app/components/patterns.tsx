// components/Patterns.tsx
export default function Patterns() {
  return (
    <section className="py-20 px-8 bg-gray-50">
      <h2 className="mb-6 text-3xl font-bold">PATTERNS</h2>
      <p className="mb-8 max-w-3xl text-lg text-gray-700">
        Patterns provide visual identity in backgrounds, packaging, and 
        marketing.
      </p>
      <img
        src="/images/rd.jpeg"
        alt="Pattern Example"
        className="max-w-800 h-200 rounded-xl shadow-md"
      />
    </section>
  );
}