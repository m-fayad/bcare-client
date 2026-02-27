import React from "react";
import { motion } from "framer-motion";

const cards = [
  {
    icon: "/assets/images/new/safe_route/insureOneMin.svg",
    title: "تأمينك في دقيقة",
    description: "نقارن لك كل عروض الأسعار بشكل فوري من كل شركات التأمين",
  },
  {
    icon: "/assets/images/new/safe_route/sprateInsure.svg",
    title: "فضل تأمينك",
    description:
      "أنواع تأمين متعددة: تأمين ضد الغير، تأمين مميز، تأمين شامل وقيمة تحمل متنوعة",
  },
  {
    icon: "/assets/images/new/safe_route/priceLess.svg",
    title: "أسعار أقل",
    description:
      "عندنا فريق يراقب كل صغيرة و كبيرة في السوق و يضمن أن سعرك الأقل و المناسب لك وفق احتياجك",
  },
  {
    icon: "/assets/images/new/safe_route/sechleInsure.svg",
    title: "جدول تأمينك",
    description:
      "نرسل لك إشعارات تذكيرية لتجديد تأمينك وتقدر تجدول تاريخ بدايته",
  },
  {
    icon: "/assets/images/new/safe_route/wind.svg",
    title: "هب ريح",
    description: "نربط وثيقتك في أسرع وقت مع نظام المرور ونجم",
  },
  {
    icon: "/assets/images/new/safe_route/discounts.svg",
    title: "خصومات تضبطك",
    description: "خصومات لبعض القطاعات الحكومية وشبه الحكومية والخاصة",
  },
  {
    icon: "/assets/images/new/safe_route/benfit.svg",
    title: "منافع تحميك",
    description:
      "خطط تأمين متنوعة مع المرونة في تحديد المنافع الإضافية اللي تناسبك",
  },
  {
    icon: "/assets/images/new/safe_route/oneWay.svg",
    title: "مكان واحد",
    description:
      "تدير كل وثائقك إلكترونية كاملة من مكان واحد وتجددها في أي وقت",
  },
];

const SafeRouteSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#fdfdfd]" dir="rtl">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-extrabold text-center text-[#146394] mb-20 md:mb-24"
        >
          طريقك آمن مع بي كير
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-[32px] shadow-[0_15px_60px_-15px_rgba(20,99,148,0.1)] hover:shadow-[0_25px_80px_-15px_rgba(20,99,148,0.2)] transition-all duration-500 flex flex-col items-center text-center group border border-slate-50"
            >
              <div className="mb-4 size-8 flex items-center justify-center transition-transform duration-500 group-hover:drop-shadow-xl">
                <img
                  src={card.icon}
                  alt={card.title}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-[#146394] mb-5">
                {card.title}
              </h3>
              <p className="text-[#3b7092] leading-relaxed text-sm md:text-base font-medium">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SafeRouteSection;
