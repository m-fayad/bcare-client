import { motion } from "framer-motion";

const sliderLogos = [
  "/assets/images/new/home_slider/ACIG.svg",
  "/assets/images/new/home_slider/AXA.svg",
  "/assets/images/new/home_slider/AlRajhi.svg",
  "/assets/images/new/home_slider/Aljazira-Takaful.svg",
  "/assets/images/new/home_slider/Allianz.svg",
  "/assets/images/new/home_slider/Amana.svg",
  "/assets/images/new/home_slider/GGI.svg",
  "/assets/images/new/home_slider/MedGulf.svg",
  "/assets/images/new/home_slider/Tawuniya.svg",
  "/assets/images/new/home_slider/UCA.svg",
  "/assets/images/new/home_slider/ACIG.svg",
  "/assets/images/new/home_slider/AXA.svg",
  "/assets/images/new/home_slider/AlRajhi.svg",
  "/assets/images/new/home_slider/Aljazira-Takaful.svg",
  "/assets/images/new/home_slider/Allianz.svg",
  "/assets/images/new/home_slider/Amana.svg",
  "/assets/images/new/home_slider/GGI.svg",
  "/assets/images/new/home_slider/MedGulf.svg",
  "/assets/images/new/home_slider/Tawuniya.svg",
  "/assets/images/new/home_slider/UCA.svg",
  "/assets/images/new/home_slider/ACIG.svg",
  "/assets/images/new/home_slider/AXA.svg",
  "/assets/images/new/home_slider/AlRajhi.svg",
  "/assets/images/new/home_slider/Aljazira-Takaful.svg",
  "/assets/images/new/home_slider/Allianz.svg",
  "/assets/images/new/home_slider/Amana.svg",
  "/assets/images/new/home_slider/GGI.svg",
  "/assets/images/new/home_slider/MedGulf.svg",
  "/assets/images/new/home_slider/Tawuniya.svg",
  "/assets/images/new/home_slider/UCA.svg",
];

export default function PartnerSlider() {
  // Use a large repetition factor for a smooth infinite scroll
  // Doubling the array so the animation can transition seamlessly from 0 to -50%
  const repeatedLogos = [
    ...sliderLogos,
    ...sliderLogos,
    ...sliderLogos,
    ...sliderLogos,
  ];

  return (
    <div className="w-full flex justify-center px-4 mb-28 dir-rtl">
      <div className="container p-0 bg-white rounded-2xl shadow-[0_20px_50px_-12px_rgba(20,99,148,0.15)] border border-slate-50 h-28 md:h-40 flex items-center overflow-hidden">
        {/* Fixed Section (Right-most in RTL) */}
        <div className="flex items-center h-full shrink-0">
          {/* IA Logo (Always visible on far right) */}
          <div className="h-full px-4 md:px-8 flex items-center justify-center border-l border-slate-100 bg-white z-20">
            <img
              src="/assets/images/new/home_slider/insurance-auth.svg"
              alt="Insurance Authority"
              className="h-8 md:h-16 w-auto"
            />
          </div>

          {/* 23 Logo (Desktop only, to the left of IA) */}
          <div className="hidden md:flex h-full items-center px-6 md:px-10 border-l border-slate-100 bg-white z-20">
            <img
              src="/assets/images/new/home_slider/23arbicComp.svg"
              alt="23 Companies"
              className="h-10 md:h-16 w-auto"
            />
          </div>
        </div>

        {/* Sliding Section */}
        <div className="flex-1 h-full overflow-hidden relative flex items-center">
          {/* Inner Shadow / Fading Effect for Slider */}
          <div className="absolute inset-y-0 left-0 w-16 md:w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-16 md:w-24 bg-gradient-to-l from-white to-transparent z-10" />

          <motion.div
            className="flex items-center gap-12 md:gap-20 whitespace-nowrap"
            initial={{ x: 0 }}
            animate={{ x: "50%" }}
            transition={{
              duration: 80,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {repeatedLogos.map((logo, index) => (
              <div
                key={index}
                className="h-8 md:h-12 shrink-0 flex items-center justify-center transition-all duration-500 hover:opacity-100 cursor-pointer"
              >
                <img
                  src={logo}
                  alt={`Partner logo ${index}`}
                  className="h-full w-auto object-contain"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Navigation Indicator / Arrow (Leftmost) */}
        <div className="hidden md:flex items-center px-8 shrink-0 bg-white z-20">
          <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-[var(--color-primary-blue)] hover:opacity-90 hover:bg-white hover:shadow-md transition-all cursor-pointer">
            <svg
              className="w-5 h-5 translate-x-[-1px]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
