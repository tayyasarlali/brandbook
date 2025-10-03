// components/Photography.tsx
export default function Photography() {
  return (
    <section className="py-20 px-8 bg-white">
      <h2 className="mb-6 text-3xl font-bold">PHOTOGRAPHY</h2>
      <p className="mb-8 max-w-3xl text-lg text-gray-700">
        Photography style is natural, warm, and minimalistic. We use 
        soft lighting and authentic moments to capture elegance.
      </p>
      <img
        src="/images/gr.jpeg"
        alt="Photography Example"
        className="max-w-600 h-200 rounded-xl shadow-lg"
      />
    </section>
  );
}