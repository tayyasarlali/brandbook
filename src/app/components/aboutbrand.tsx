// components/AboutBrand.tsx
export default function AboutBrand() {
  return (
    <section className="py-20 px-8 bg-white">
      <h2 className="mb-6 text-3xl font-bold">ABOUT THE BRAND</h2>
      <p className="max-w-3xl text-lg text-gray-700 leading-relaxed">
        At Mea Beauty Lounge, we’re inspired to bring you a beauty experience 
        that feels like a retreat close to home. With years of experience in 
        luxury beauty, we wanted to create a salon that blends expertise with 
        a personal touch in a warm and welcoming environment.
      </p>
      <div className="mt-8">
        <img
          src="/images/grw.jpeg"
          alt="About Brand"
          className="w-800 max-w-md-6 rounded-x8 shadow-lg"
        />
      </div>
    </section>
  );
}