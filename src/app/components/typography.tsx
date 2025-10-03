// components/Typography.tsx
export default function Typography() {
  return (
    <section className="py-20 px-8 bg-gray-50">
      <h2 className="mb-6 text-3xl font-bold">TYPOGRAPHY</h2>
      <p className="mb-6 max-w-3xl text-lg text-gray-700">
        Typography communicates our elegance. We use a serif font for 
        headings and a sans-serif font for body text.
      </p>
      <div className="space-y-4">
        <h1 className="text-4xl font-serif">Heading Font Example</h1>
        <p className="text-lg font-sans text-gray-700">
          Body Font Example — readability and clarity matter.
         <img src="/images/tem.jpg" alt="Primary Logo" className="w-200 h-100" />
        </p>
      </div>
    </section>
  );
}