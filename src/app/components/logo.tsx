// components/Logo.tsx
export default function Logo() {
  return (
    <section className="py-20 px-8 bg-white">
      <h2 className="mb-6 text-3xl font-bold">LOGO</h2>
      <p className="mb-8 max-w-3xl text-lg text-gray-700">
        Our logo is the core of our identity. It should always appear 
        clear, elegant, and uncluttered. Below are primary and secondary 
        variations.
      </p>
      <div className="flex flex-col gap-6 sm:flex-row">
        <img src="/images/log.png" alt="Primary Logo" className="w-200 h-100" />
        <img src="/images/logo.jpeg" alt="Alt Logo" className="w-200 h-100" />
      </div>
    </section>
  );
}