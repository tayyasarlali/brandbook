// components/BrandStory.tsx
export default function BrandStory() {
  return (
    <section className="py-20 px-8 bg-gray-50">
      <h2 className="mb-6 text-3xl font-bold">BRAND STORY</h2>
      <p className="max-w-3xl text-lg text-gray-700 leading-relaxed">
        Mea Beauty Lounge was born out of a vision to create more than just a 
        salon. Our story is about passion, creativity, and a commitment to 
        excellence. We believe beauty should empower and inspire confidence 
        in every individual.
      </p>
      <div className="mt-8">
        <img
          src="/images/brand.jpeg"
          alt="Brand Story"
          className="w-800 max-w-md-6 rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
}