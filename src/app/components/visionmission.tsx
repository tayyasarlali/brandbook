// components/VisionMission.tsx
export default function VisionMission() {
  return (
    <section className="py-20 px-8 bg-gray-50">
      <h2 className="mb-6 text-3xl font-bold">VISION & MISSION</h2>
      <p className="mb-6 max-w-3xl text-lg text-gray-700 leading-relaxed">
        <strong>Vision:</strong> To become the leading beauty lounge that 
        inspires confidence and elegance in every client.
      </p>
      <p className="max-w-3xl text-lg text-gray-700 leading-relaxed">
        <strong>Mission:</strong> To provide exceptional beauty services with 
        a blend of innovation, care, and artistry.
         <img src="/images/beauty.jpg" alt="Primary Logo" className="w-200 h-100" />
      </p>
    </section>
  );
}