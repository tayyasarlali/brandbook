// components/TableOfContents.tsx
export default function TableOfContents() {
  return (
    <section className="py-16 px-8 bg-gradient-to-b from-gray-50 to-gray-100">
      <h2 className="mb-10 text-4xl font-bold text-center tracking-wide">
        TABLE OF CONTENTS
      </h2>
      <div className="grid grid-cols-2 gap-8 mx-auto max-w-3xl text-lg text-gray-700">
        <ul className="space-y-3">
          <li>About the Brand — 4</li>
          <li>Brand Story — 5</li>
          <li>Purpose — 6</li>
          <li>Vision & Mission — 7</li>
          <li>Values — 8</li>
          <li>Greatest Strengths — 10</li>
          <li>Brand Voice — 11</li>
        </ul>
        <ul className="space-y-3">
          <li>Color Palette — 17</li>
          <li>Logo — 21</li>
          <li>Typography — 29</li>
          <li>Illustrations — 34</li>
          <li>Patterns — 36</li>
          <li>Photography — 38</li>
          <li>Social Media — 46</li>
          <li>Mockups — 49</li>
        </ul>
      </div>
    </section>
  );
}