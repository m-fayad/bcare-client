import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaYoutube,
  FaWhatsapp,
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaChevronDown,
  FaPhoneAlt,
} from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";

const footerLinks = [
  {
    title: "عن بي كير",
    links: [
      { name: "خصومات وريف", href: "#" },
      { name: "سياسة الخصوصية", href: "#" },
      { name: "الشروط والأحكام", href: "#" },
      { name: "وظائف", href: "#" },
    ],
  },
  {
    title: "منتجاتنا",
    links: [
      { name: "تأمين المركبات", href: "#" },
      { name: "التأمين الطبي", href: "#" },
      { name: "تأمين السفر", href: "#" },
      { name: "تأمين الأخطاء الطبية", href: "#" },
      { name: "تأمين العمالة المنزلية", href: "#" },
    ],
  },
  {
    title: "الدعم الفني",
    links: [
      { name: "المدونة", href: "#" },
      { name: "إلغاء وثيقتك", href: "#" },
      { name: "رفع تذكرة", href: "#" },
      { name: "اطبع وثيقتك", href: "#" },
    ],
  },
  {
    title: "روابط مهمة",
    links: [
      { name: "هيئة التأمين", href: "#" },
      { name: "طريقة رفع شكوى لهيئة التأمين", href: "#" },
      { name: "قواعد ولوائح هيئة التأمين", href: "#" },
      { name: "شهادة ضريبة القيمة المضافة", href: "#" },
    ],
  },
];

const Footer: React.FC = () => {
  const [openSections, setOpenSections] = useState<string[]>([]);

  const toggleSection = (title: string) => {
    setOpenSections((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title],
    );
  };

  return (
    <footer className="bg-[#146394] text-white pt-16 pb-8" dir="rtl">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Desktop View */}
        <div className="hidden lg:grid lg:grid-cols-6 gap-8 mb-16">
          {/* Logo & Info Section */}
          <div className="col-span-1 flex flex-col items-start gap-6">
            <img
              src="/assets/images/new/Bcare-logo.svg"
              alt="Bcare"
              className="h-14 brightness-0 invert"
            />
            <div className="flex items-center gap-3 text-2xl font-bold">
              <FaPhoneAlt className="rotate-[-90deg] text-3xl" />
              <span>8001180044</span>
            </div>
            {/* App Stores (Placeholders) */}
            <div className="flex flex-col gap-3 w-full max-w-[160px]">
              <div className="bg-white/10 p-2 rounded-lg border border-white/20 flex items-center gap-2 cursor-pointer hover:bg-white/20 transition-colors">
                <div className="w-8 h-8 rounded bg-white/20" />
                <div className="flex flex-col">
                  <span className="text-[10px] opacity-70">Get it on</span>
                  <span className="text-xs font-bold leading-none">
                    Google Play
                  </span>
                </div>
              </div>
              <div className="bg-white/10 p-2 rounded-lg border border-white/20 flex items-center gap-2 cursor-pointer hover:bg-white/20 transition-colors">
                <div className="w-8 h-8 rounded bg-white/20" />
                <div className="flex flex-col">
                  <span className="text-[10px] opacity-70">
                    Download on the
                  </span>
                  <span className="text-xs font-bold leading-none">
                    App Store
                  </span>
                </div>
              </div>
              <div className="bg-white/10 p-2 rounded-lg border border-white/20 flex items-center gap-2 cursor-pointer hover:bg-white/20 transition-colors">
                <div className="w-8 h-8 rounded bg-white/20" />
                <div className="flex flex-col">
                  <span className="text-[10px] opacity-70">Explore it on</span>
                  <span className="text-xs font-bold leading-none">
                    AppGallery
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Links Sections (4 columns) */}
          {footerLinks.map((section) => (
            <div key={section.title} className="col-span-1">
              <h3 className="text-xl font-bold mb-6">{section.title}</h3>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-white/80 hover:text-white transition-colors text-[15px] font-medium block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Payment Methods (Placeholder) */}
          <div className="col-span-1 flex flex-col items-center">
            <div className="bg-white/5 border border-white/10 p-4 rounded-xl w-full flex flex-wrap justify-center gap-3">
              <div className="w-12 h-6 bg-white/20 rounded opacity-50" />
              <div className="w-12 h-6 bg-white/20 rounded opacity-50" />
              <div className="w-12 h-6 bg-white/20 rounded opacity-50" />
              <div className="w-12 h-6 bg-white/20 rounded opacity-50" />
              <div className="w-12 h-6 bg-white/20 rounded opacity-50" />
            </div>
          </div>
        </div>

        {/* Mobile View */}
        <div className="lg:hidden flex flex-col items-center gap-8 mb-12">
          <img
            src="/assets/images/new/Bcare-logo.svg"
            alt="Bcare"
            className="h-12 brightness-0 invert"
          />

          <div className="flex items-center gap-3 text-2xl font-bold">
            <FaPhoneAlt className="rotate-[-90deg]" />
            <span>8001180044</span>
          </div>

          {/* App Stores Mobile (Placeholders) */}
          <div className="flex flex-col gap-3 w-full max-w-[280px]">
            <div className="bg-white/10 p-3 rounded-xl border border-white/20 h-14" />
            <div className="bg-white/10 p-3 rounded-xl border border-white/20 h-14" />
            <div className="bg-white/10 p-3 rounded-xl border border-white/20 h-14" />
          </div>

          {/* Accordion Links */}
          <div className="w-full space-y-2">
            {footerLinks.map((section) => (
              <div key={section.title} className="border-b border-white/10">
                <button
                  onClick={() => toggleSection(section.title)}
                  className="w-full flex justify-between items-center py-4 text-lg font-bold"
                >
                  <span className="flex-1 text-right">{section.title}</span>
                  <motion.div
                    animate={{
                      rotate: openSections.includes(section.title) ? 180 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <FaChevronDown className="text-white/60" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openSections.includes(section.title) && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden space-y-3 pb-4"
                    >
                      {section.links.map((link) => (
                        <li key={link.name}>
                          <a
                            href={link.href}
                            className="text-white/70 block py-1 pr-4"
                          >
                            {link.name}
                          </a>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-sm font-medium white-space-nowrap opacity-90 leading-relaxed">
            2026 © جميع الحقوق محفوظة، شركة عناية الوسيط لو ساطة التأمين
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {[
              { icon: FaFacebookF, color: "bg-white/10" },
              { icon: FaInstagram, color: "bg-white/10" },
              { icon: FaLinkedinIn, color: "bg-white/10" },
              { icon: RiTwitterXFill, color: "bg-white/10" },
              { icon: FaWhatsapp, color: "bg-white/10" },
              { icon: FaYoutube, color: "bg-white/10" },
            ].map((social, i) => (
              <div
                key={i}
                className={`${social.color} w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center hover:bg-white/20 cursor-pointer transition-all hover:scale-110`}
              >
                <social.icon className="text-xl" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
