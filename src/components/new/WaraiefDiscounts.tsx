import React from "react";
import { motion } from "framer-motion";

const discountCards = [
  {
    name: "روش ريحان",
    discount: "خصم 15%",
    logo: "/assets/images/new/discounts_partners/RoshRayhaan.jpg",
  },
  {
    name: "نون",
    discount: "خصم 15%",
    logo: "/assets/images/new/discounts_partners/none.svg",
  },
  {
    name: "الوزن المثالي",
    discount: "خصم 50%",
    logo: "/assets/images/new/discounts_partners/perfectWight.png",
  },
  {
    name: "درايف 7",
    discount: "خصم 20%",
    logo: "/assets/images/new/discounts_partners/drive7.png",
  },
  {
    name: "سويتر",
    discount: "خصم 20%",
    logo: "/assets/images/new/discounts_partners/swater.jpg",
  },
  {
    name: "سيفي",
    discount: "خصم 10%",
    logo: "/assets/images/new/discounts_partners/sivvi.svg",
  },
  {
    name: "فيزيوثيرابيا",
    discount: "خصم 20%",
    logo: "/assets/images/new/discounts_partners/Physiotherabia.jpg",
  },
  {
    name: "نوفميد",
    discount: "خصم 15%",
    logo: "/assets/images/new/discounts_partners/Group 6444.svg",
  },
];

const WaraiefDiscounts: React.FC = () => {
  return (
    <section className="py-20 bg-[#fafbff]" dir="rtl">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16 md:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-center text-[#146394] mb-14"
          >
            خصومات وريف
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl font-medium text-[#3b7092] max-w-4xl mx-auto leading-relaxed px-4"
          >
            خصومات وعروض مباشرة من مختلف المتاجر العالمية والمحلية لعملاء بي كير
            (أفراد، شركات)
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {discountCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-[24px] shadow-[0_15px_50px_-15px_rgba(20,99,148,0.1)] hover:shadow-[0_25px_70px_-15px_rgba(20,99,148,0.18)] transition-all duration-500 flex items-center justify-between group border border-white/50 min-h-[110px]"
            >
              <div className="w-16 h-16 flex items-center justify-center bg-white rounded-xl">
                <img
                  src={card.logo}
                  alt={card.name}
                  className="object-contain group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="flex flex-col text-right">
                <span className="text-[15px] font-bold text-[#3b7092] mb-0.5 group-hover:text-[#146394] transition-colors">
                  {card.name}
                </span>
                <span className="text-xl md:text-2xl font-black text-[#146394]">
                  {card.discount}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex justify-center md:justify-end"
        >
          <button className="px-10 py-3.5 bg-white max-lg:underline md:border border-[#146394] text-[#146394] text-lg lg:text-xl font-bold rounded-md hover:bg-[#146394] hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg active:scale-[0.98]">
            عرض المزيد من الخصومات
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default WaraiefDiscounts;
