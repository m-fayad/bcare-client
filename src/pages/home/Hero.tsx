import DirectionsCar from "@mui/icons-material/DirectionsCar";
import MonitorHeart from "@mui/icons-material/MonitorHeart";
import MedicalServices from "@mui/icons-material/MedicalServices";
import Flight from "@mui/icons-material/Flight";
import Home from "@mui/icons-material/Home";
import Info from "@mui/icons-material/Info";
import Captcha from "@/components/new/Captcha";
import { useState } from "react";

const tabs = [
  { id: "vehicles", label: "مركبات", icon: DirectionsCar },
  { id: "medical", label: "طبي", icon: MonitorHeart },
  { id: "malpractice", label: "أخطاء طبية", icon: MedicalServices },
  { id: "travel", label: "سفر", icon: Flight },
  { id: "domestic", label: "العمالة المنزلية", icon: Home },
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState("vehicles");
  const [insuranceType, setInsuranceType] = useState("new"); // new | transfer
  const [vehicleRegType, setVehicleRegType] = useState("istimara"); // istimara | custom
  const [showIstimaraInfo, setShowIstimaraInfo] = useState(false);

  return (
    <section className="relative w-full min-h-[600px] flex flex-col items-center justify-start overflow-hidden dir-rtl">
      {/* Background with building silhouettes */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="max-h-[50dvh] absolute right-0 top-0 w-full h-full bg-no-repeat bg-right"
          style={{
            backgroundImage: "url('/assets/images/new/hero_bg.svg')",
            backgroundSize: "cover",
          }}
        />
      </div>

      {/* Top Banner Content */}
      <div className="container relative z-10 w-full flex flex-col pt-12 md:pt-16 pb-8 px-4">
        <img
          src="/assets/images/new/foundingdaylogo.svg"
          alt="founding day logo"
          className="w-32 md:self-start self-center mb-4"
        />
        <div className="text-center space-y-4 max-w-4xl mx-auto">
          <h1 className="text-xl md:text-[56px] font-black text-[var(--color-brown)] mt-2 leading-tight">
            أمن بخصومات يوم التأسيس
          </h1>
          <h2 className="text-xl md:text-3xl font-bold text-[var(--color-brown)] opacity-90">
            وادخل السحب على كاش باك{" "}
            <span className="text-[var(--color-primary-orange)] md:text-5xl drop-shadow-sm">
              %100
            </span>
          </h2>
        </div>
      </div>

      {/* Main card */}
      <div className="relative z-20 container p-0 bg-white rounded-2xl shadow-[0_30px_60px_-15px_rgba(20,99,148,0.22)] overflow-hidden border border-white/40 mb-20 md:mb-32 animate-in fade-in slide-in-from-bottom-5 duration-700">
        {/* Tab Navigation */}
        <div className="flex w-full overflow-x-auto bg-white hide-scrollbar px-4 pt-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center gap-1.5 py-4 px-3 md:px-6 min-w-fit transition-all duration-300 relative group ${
                activeTab === tab.id
                  ? "text-[var(--color-primary-blue)] font-bold scale-105"
                  : "text-[#9ca3af] hover:text-[var(--color-primary-blue)]"
              }`}
            >
              <tab.icon
                sx={{ fontSize: 26 }}
                className={`${
                  activeTab === tab.id
                    ? "text-[var(--color-magenta)]"
                    : "text-[#9ca3af] group-hover:text-[var(--color-primary-blue)]"
                } transition-colors`}
              />
              <span className="text-[15px] font-medium whitespace-nowrap">
                {tab.label}
              </span>
              {/* Active Animation bar */}
              <div
                className={`absolute bottom-0 left-0 w-full h-[3px] bg-[var(--color-primary-orange)] rounded-full transition-transform duration-300 origin-center ${activeTab === tab.id ? "scale-x-100" : "scale-x-0"}`}
              />
            </button>
          ))}
        </div>

        {/* Separator Bar */}
        <div className="w-full h-11 bg-[#f3f4f6] flex items-center px-6 border-b border-[#e5e7eb]">
          {/* This bar stays gray as in the image */}
        </div>

        {/* Form Area */}
        {activeTab === "vehicles" && (
          <div className="p-6 md:p-10 bg-white">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              {/* Column 1: Insurance Purpose */}
              <div className="flex flex-col gap-2">
                <div className="flex flex-col">
                  <span className="text-[14px] font-bold text-[var(--color-primary-blue)]">
                    الغرض من التأمين
                  </span>
                  <div className="flex bg-[#f3f4f6] rounded-lg p-0 h-8 border border-slate-100 relative group overflow-hidden">
                    <button
                      onClick={() => setInsuranceType("new")}
                      className={`flex-1 flex items-center gap-2 px-4 transition-all duration-300 relative z-10 ${
                        insuranceType === "new"
                          ? "text-white"
                          : "text-[var(--color-primary-blue)]"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${insuranceType === "new" ? "border-[#f9a825]" : "border-slate-300 bg-white"}`}
                      >
                        {insuranceType === "new" && (
                          <div className="w-2.5 h-2.5 rounded-full bg-[#f9a825]" />
                        )}
                      </div>
                      <span className="text-[14px] font-bold">تأمين جديد</span>
                    </button>
                    <button
                      onClick={() => setInsuranceType("transfer")}
                      className={`flex-1 flex items-center gap-2 px-4 transition-all duration-300 relative z-10 ${
                        insuranceType === "transfer"
                          ? "text-white"
                          : "text-[var(--color-primary-blue)]"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${insuranceType === "transfer" ? "border-[#f9a825]" : "border-slate-300 bg-white"}`}
                      >
                        {insuranceType === "transfer" && (
                          <div className="w-2.5 h-2.5 rounded-full bg-[#f9a825]" />
                        )}
                      </div>
                      <span className="text-[14px] font-bold">نقل ملكية</span>
                    </button>
                    {/* Animated Tab Background Indicator */}
                    <div
                      className="absolute top-0 bottom-0 w-1/2 bg-[#146394] transition-all duration-300 ease-in-out z-0"
                      style={{ right: insuranceType === "new" ? "0%" : "50%" }}
                    />
                  </div>
                </div>

                <input
                  type="text"
                  placeholder="رقم الهوية / الإقامة"
                  className="w-full h-12 px-4 rounded-lg bg-white border border-slate-200 outline-none focus:border-[var(--color-primary-blue)] transition-all placeholder:text-slate-200 font-medium text-[15px]"
                />
              </div>

              {/* Column 2: Vehicle Reg Type */}
              <div className="flex flex-col gap-2">
                <div className="flex flex-col">
                  <span className="text-[14px] font-bold text-[var(--color-primary-blue)]">
                    نوع تسجيل المركبة
                  </span>
                  <div className="flex bg-[#f3f4f6] rounded-lg p-0 h-8 border border-slate-100 relative group overflow-hidden">
                    <button
                      onClick={() => setVehicleRegType("istimara")}
                      className={`flex-1 flex items-center gap-2 px-4 transition-all duration-300 relative z-10 ${
                        vehicleRegType === "istimara"
                          ? "text-white"
                          : "text-[var(--color-primary-blue)]"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${vehicleRegType === "istimara" ? "border-[#f9a825]" : "border-slate-300 bg-white"}`}
                      >
                        {vehicleRegType === "istimara" && (
                          <div className="w-2.5 h-2.5 rounded-full bg-[#f9a825]" />
                        )}
                      </div>
                      <span className="text-[14px] font-bold">استمارة</span>
                    </button>
                    <button
                      onClick={() => setVehicleRegType("custom")}
                      className={`flex-1 flex items-center gap-2 px-4 transition-all duration-300 relative z-10 ${
                        vehicleRegType === "custom"
                          ? "text-white"
                          : "text-[var(--color-primary-blue)]"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${vehicleRegType === "custom" ? "border-[#f9a825]" : "border-slate-300 bg-white"}`}
                      >
                        {vehicleRegType === "custom" && (
                          <div className="w-2.5 h-2.5 rounded-full bg-[#f9a825]" />
                        )}
                      </div>
                      <span className="text-[14px] font-bold">
                        بطاقة جمركية
                      </span>
                    </button>
                    {/* Animated Tab Background Indicator */}
                    <div
                      className="absolute top-0 bottom-0 w-1/2 bg-[#146394] transition-all duration-300 ease-in-out z-0"
                      style={{
                        right: vehicleRegType === "istimara" ? "0%" : "50%",
                      }}
                    />
                  </div>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    placeholder="الرقم التسلسلي"
                    className="w-full h-12 px-4 rounded-lg bg-white border border-slate-200 outline-none focus:border-[var(--color-primary-blue)] transition-all placeholder:text-slate-200 font-medium text-[15px]"
                  />
                  <div
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-primary-blue)] bg-blue-50 p-1 rounded-full cursor-pointer hover:bg-blue-100 transition-colors z-20 group"
                    onMouseEnter={() => setShowIstimaraInfo(true)}
                    onMouseLeave={() => setShowIstimaraInfo(false)}
                  >
                    <Info sx={{ fontSize: 18 }} />

                    {/* Istimara Preview Tooltip */}
                    {showIstimaraInfo && (
                      <div className="absolute left-0 bottom-full mb-4 w-[350px] max-w-[80dvw] bg-white rounded-2xl shadow-2xl p-2 border border-slate-100 z-[100] animate-in fade-in zoom-in-95 pointer-events-none">
                        <img
                          src="/assets/images/new/car-id.png"
                          alt="istimara info"
                          className="w-full h-auto rounded-xl"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Column 3: Captcha & Submit Button */}
              <div className="flex flex-col gap-4 md:flex-row items-end justify-end">
                <div className="flex-1 flex flex-col gap-2 pt-1">
                  <span className="text-[14px] font-semibold text-[var(--color-gray-dark)] h-6">
                    رمز التحقق
                  </span>
                  <Captcha />
                </div>

                <div className="flex-1 w-full flex flex-col gap-3 pt-1">
                  <button className="w-full h-12 bg-[#f9a825] hover:bg-[#e89c22] text-white font-black text-[20px] rounded-lg shadow-md transition-all active:scale-[0.98] transform hover:shadow-lg">
                    إظهار العروض
                  </button>
                  <div className="flex items-center gap-2 px-1">
                    <div className="relative flex items-center justify-center w-4 h-4">
                      <input
                        type="checkbox"
                        id="agree"
                        className="peer appearance-none w-4 h-4 rounded-sm border border-slate-300 bg-white checked:bg-[var(--color-primary-orange)] checked:border-[var(--color-primary-orange)] transition-all cursor-pointer focus:ring-0"
                      />
                      <svg
                        className="absolute w-2.5 h-2.5 text-white pointer-events-none hidden peer-checked:block"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <label
                      htmlFor="agree"
                      className="text-[11px] font-bold text-slate-400 leading-tight cursor-pointer select-none"
                    >
                      أوافق على منح حق الاستخراج
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
