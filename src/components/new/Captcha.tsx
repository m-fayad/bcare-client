import { useState, useEffect, useCallback } from "react";
import Refresh from "@mui/icons-material/Refresh";

const CAPTCHA_COLORS = [
  "#146394", // Primary Blue
  "#cd5b91", // Magenta
  "#694f46", // Brown
  "#f9a825", // Orange
  "#2d3748", // Dark Gray
];

interface CaptchaProps {
  onCodeChange?: (code: string) => void;
}

export default function Captcha({ onCodeChange }: CaptchaProps) {
  const [code, setCode] = useState("");
  const [styles, setStyles] = useState<any[]>([]);

  const generateCaptcha = useCallback(() => {
    const newCode = Math.floor(1000 + Math.random() * 9000).toString();
    const newStyles = Array.from({ length: 4 }).map(() => ({
      color: CAPTCHA_COLORS[Math.floor(Math.random() * CAPTCHA_COLORS.length)],
      rotate: Math.floor(Math.random() * 20) - 10 + "deg",
      translateY: Math.floor(Math.random() * 6) - 3 + "px",
      fontSize: Math.floor(Math.random() * 4) + 20 + "px",
    }));

    setCode(newCode);
    setStyles(newStyles);
    onCodeChange?.(newCode);
  }, [onCodeChange]);

  useEffect(() => {
    generateCaptcha();
  }, []);

  return (
    <div className="flex h-11 rounded-lg border border-slate-200 overflow-hidden bg-white focus-within:border-[var(--color-primary-blue)] focus-within:ring-1 focus-within:ring-[var(--color-primary-blue)] transition-all">
      {/* Input */}
      <input
        type="text"
        className="w-full h-full px-2 outline-none font-bold text-center text-lg bg-transparent"
        maxLength={4}
        placeholder="----"
      />

      {/* Refresh Button */}
      <button
        type="button"
        onClick={generateCaptcha}
        className="flex-shrink-0 px-2 text-slate-400 hover:text-[var(--color-primary-blue)] transition-colors active:rotate-180 duration-500"
      >
        <Refresh sx={{ fontSize: 20 }} />
      </button>

      {/* Captcha Image Display */}
      <div className="flex-shrink-0 bg-[#f4f7f4] px-4 flex items-center justify-center gap-1.5 relative select-none border-l border-slate-100 min-w-[100px]">
        {code.split("").map((char, index) => (
          <span
            key={index}
            className="font-black italic drop-shadow-sm"
            style={{
              color: styles[index]?.color,
              transform: `rotate(${styles[index]?.rotate}) translateY(${styles[index]?.translateY})`,
              fontSize: styles[index]?.fontSize,
            }}
          >
            {char}
            {index === 3 && (
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-current opacity-30" />
            )}
          </span>
        ))}
        {/* Background Overlay Pattern */}
        <div className="absolute inset-0 pointer-events-none opacity-10 pattern-grid" />
        {/* Anti-bot lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
          <line
            x1="0"
            y1="20"
            x2="100%"
            y2="25"
            stroke="currentColor"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="30"
            x2="100%"
            y2="15"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </div>
    </div>
  );
}
