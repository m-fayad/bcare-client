import React from "react";
import { motion } from "framer-motion";

const reasons = [
  {
    icon: "/assets/images/new/why_us/saudi.svg",
    title: "منك وفيك",
  },
  {
    icon: "/assets/images/new/why_us/catalog.svg",
    title: "عروض تفهمك",
  },
  {
    icon: "/assets/images/new/why_us/payments.svg",
    title: "سعرك يرضيك",
  },
  {
    icon: "/assets/images/new/why_us/speed-clock.svg",
    title: "إصدار سريع",
  },
  {
    icon: "/assets/images/new/why_us/triple-checks.svg",
    title: "نقسط تأمينك",
  },
  {
    icon: "/assets/images/new/why_us/flame.svg",
    title: "نفزع لك",
  },
];

const WhyUsSection: React.FC = () => {
  return (
    <section className="py-24 bg-white" dir="rtl">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-extrabold text-center text-[#146394] mb-24 lg:mb-32"
        >
          ليش بي كير خيارك الأول في التأمين؟
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-20 gap-x-12">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center group"
            >
              <div className="mb-8 h-12 w-12 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                <img
                  src={reason.icon}
                  alt={reason.title}
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-xl font-bold text-[#146394]">
                {reason.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
