// src/components/TopMarquee.jsx
import Marquee from 'react-fast-marquee';

const quotes = [
  'समदोषः समाग्निश्च समधातु मलक्रियः । प्रसन्नात्मेन्द्रियमनः स्वस्थ इत्यभिधीयते ॥',
  'आरोग्यं परमं भाग्यं स्वास्थ्यं सर्वार्थसाधनम् ॥',
  'सर्वेषां दरिद्राणाम् आरोग्यं प्रथमां संपत्तिः ॥'
];

export default function TopMarquee() {
  return (
    <div className="w-full bg-emerald-800 text-emerald-50 text-xs sm:text-sm border-b border-emerald-700">
      <Marquee
        pauseOnHover
        speed={40}
        gradient={true}
        gradientColor={[6, 95, 70]} // emerald-800 rgb
        gradientWidth={80}
        className="py-2"
      >
        {quotes.map((q, i) => (
          <span key={i} className="mx-10">
            {q}
          </span>
        ))}
      </Marquee>
    </div>
  );
}
