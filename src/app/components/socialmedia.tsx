// components/SocialMedia.tsx
export default function SocialMedia() {
  return (
    <section className="py-20 px-8 bg-gray-50">
      <h2 className="mb-6 text-3xl font-bold">SOCIAL MEDIA</h2>
      <p className="mb-8 max-w-3xl text-lg text-gray-700">
        Our social media reflects our brand personality — chic, modern, 
        and inspiring. Content is consistent in tone and style.
      </p>
      <img
        src="/images/sc.jpeg"
        alt="Social Media Style"
        className="max-w-400 h-200 rounded-xl shadow-lg"
      />
    </section>
  );
}