import React, { useEffect, useState } from "react";
import { HOME_BACKGROUNDS } from "../data/shellData";

interface StartScreenProps {
  onOpenLogin: () => void;
  onOpenSignup: () => void;
  onPlayNow: () => void;
  onOpenAbout: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  onOpenLogin,
  onOpenSignup,
  onPlayNow,
  onOpenAbout,
}) => {
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setBgIndex((prev) => (prev + 1) % HOME_BACKGROUNDS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="relative flex min-h-full w-full flex-col overflow-hidden bg-[#202020] select-none">
      {/* Rotating home_bg_1..6.jpg backgrounds matching ActivityStart */}
      {HOME_BACKGROUNDS.map((src, idx) => (
        <img
          key={src}
          src={src}
          alt=""
          aria-hidden="true"
          className={`rbx-bg-fade pointer-events-none absolute inset-0 h-full w-full object-cover ${
            idx === bgIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="pointer-events-none absolute inset-0 bg-black/35" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-1 flex-col justify-between px-4 py-8">
        <div className="flex flex-1 flex-col items-center justify-center pt-6">
          <img
            src="/assets/drawables/roblox_logo.png"
            alt="ROBLOX"
            className="mb-10 h-auto w-[240px] max-w-[75vw] drop-shadow-[0_3px_10px_rgba(0,0,0,0.45)] sm:w-[300px]"
          />

          <div className="flex w-full max-w-[260px] flex-col gap-4">
            <button
              type="button"
              onClick={onOpenLogin}
              className="rbx-btn-flat-shadow h-12 w-full cursor-pointer rounded-[3px] border border-[#d4d4d4] bg-white text-[17px] font-semibold text-[#202020] transition-colors hover:bg-[#f2f2f2] active:bg-[#e5e5e5]"
            >
              Login
            </button>

            <button
              type="button"
              onClick={onOpenSignup}
              className="rbx-btn-flat-shadow h-12 w-full cursor-pointer rounded-[3px] border border-[#029948] bg-[#02B757] text-[17px] font-semibold text-white transition-colors hover:bg-[#02a34d] active:bg-[#018c42]"
            >
              Sign Up
            </button>

            <button
              type="button"
              onClick={onPlayNow}
              className="rbx-btn-flat-shadow h-12 w-full cursor-pointer rounded-[3px] border border-[#d4d4d4] bg-white text-[17px] font-semibold text-[#202020] transition-colors hover:bg-[#f2f2f2] active:bg-[#e5e5e5]"
            >
              Play Now
            </button>
          </div>
        </div>

        {/* Footer matching activity_start.xml */}
        <div className="relative mt-8 flex flex-col items-center justify-end pb-2 text-center">
          <p className="max-w-xl rounded bg-black/45 px-4 py-2 text-xs leading-relaxed text-white/90 sm:text-sm">
            By tapping &apos;Sign Up&apos; above, you are agreeing to our Terms of
            Service, Licensing Agreement, and Privacy Policy. Local web shell
            port — accounts and data are stored only in this browser.
          </p>

          <button
            type="button"
            onClick={onOpenAbout}
            title="About"
            aria-label="About"
            className="mt-3 flex items-center gap-1.5 rounded bg-black/45 px-2.5 py-1.5 text-xs text-white/90 transition-colors hover:bg-black/65 sm:absolute sm:right-2 sm:bottom-1 sm:mt-0 cursor-pointer"
          >
            <img
              src="/assets/drawables/about_icon_2.png"
              alt=""
              className="h-5 w-5 object-contain brightness-0 invert"
            />
            <span className="sm:sr-only">About</span>
          </button>
        </div>
      </div>
    </div>
  );
};
