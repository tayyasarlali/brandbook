// components/Mockups.tsx
export default function Mockups() {
  return (
    <section className="py-20 px-8 bg-white">
      <h2 className="mb-6 text-3xl font-bold">MOCKUPS</h2>
      <p className="mb-8 max-w-3xl text-lg text-gray-700">
        Our mockups showcase how the brand identity looks across 
        real-world applications such as packaging, business cards, and 
        digital platforms.
      </p>
      <img
        src="/images/mo.jpeg"
        alt="Mockup Example"
        className="max-w-600 h-200 rounded-xl shadow-lg"
      />
    </section>
  );
}