import React, { useState } from "react";
import { UserSession } from "../types";

interface MainShellHeaderProps {
  title: string;
  color: string;
  session: UserSession;
  showSearch: boolean;
  showLogout: boolean;
  showBack: boolean;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onBack: () => void;
  onLogout: () => void;
  onOpenLogin: () => void;
}

export const MainShellHeader: React.FC<MainShellHeaderProps> = ({
  title,
  color,
  session,
  showSearch,
  showLogout,
  showBack,
  searchQuery,
  onSearchChange,
  onBack,
  onLogout,
  onOpenLogin,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState<"none" | "robux" | "bc">(
    "none"
  );

  return (
    <header
      className="rbx-toolbar-transition relative z-30 flex h-12 shrink-0 items-center justify-between px-3 text-white shadow-sm sm:px-4"
      style={{ backgroundColor: color }}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        {showBack ? (
          <button
            type="button"
            onClick={onBack}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded hover:bg-white/15"
            aria-label="Back to More"
          >
            <img
              src="/assets/drawables/right_arrow.png"
              alt=""
              className="h-4 w-4 rotate-180 brightness-0 invert"
            />
          </button>
        ) : (
          <img
            src="/assets/drawables/about_icon.png"
            alt=""
            className="h-6 w-6 shrink-0 object-contain opacity-95"
          />
        )}
        <h1 className="truncate text-[19px] font-semibold tracking-tight">
          {title}
        </h1>
      </div>

      {/* Expandable Search Input */}
      {searchOpen && showSearch ? (
        <div className="mx-2 flex flex-1 max-w-md items-center gap-2 rounded-[3px] bg-white/20 px-2.5 py-1">
          <img
            src="/assets/drawables/icon_search_white.png"
            alt=""
            className="h-4 w-4 shrink-0 opacity-90"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={`Search ${title.toLowerCase()}...`}
            autoFocus
            className="w-full bg-transparent text-sm text-white placeholder-white/75 outline-none"
          />
          <button
            type="button"
            onClick={() => {
              onSearchChange("");
              setSearchOpen(false);
            }}
            className="cursor-pointer text-xs font-semibold text-white/90 hover:text-white"
          >
            Close
          </button>
        </div>
      ) : null}

      {/* Right Toolbar Actions matching ActivityNativeMain resetMenuButtons */}
      <div className="relative flex shrink-0 items-center gap-1 sm:gap-2">
        {session.isLoggedIn && !session.isGuest ? (
          <>
            <button
              type="button"
              onClick={() =>
                setCurrencyOpen(currencyOpen === "robux" ? "none" : "robux")
              }
              title="Robux & Tickets"
              className="flex h-9 cursor-pointer items-center gap-1.5 rounded px-2 hover:bg-white/15"
            >
              <img
                src="/assets/drawables/icon_robux_32x32.png"
                alt="Robux"
                className="h-5 w-5 object-contain brightness-0 invert"
              />
              <span className="hidden text-xs font-semibold sm:inline">
                {session.robux.toLocaleString()}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                setCurrencyOpen(currencyOpen === "bc" ? "none" : "bc")
              }
              title="Builders Club"
              className="flex h-9 cursor-pointer items-center gap-1 rounded px-2 hover:bg-white/15"
            >
              <img
                src="/assets/drawables/icon_bc_32x32.png"
                alt="BC"
                className="h-5 w-5 object-contain brightness-0 invert"
              />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={onOpenLogin}
            className="mr-1 cursor-pointer rounded border border-white/50 px-2.5 py-1 text-xs font-semibold hover:bg-white/15"
          >
            Login
          </button>
        )}

        {showSearch && !searchOpen && (
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            title="Search"
            aria-label="Search"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded hover:bg-white/15"
          >
            <img
              src="/assets/drawables/icon_search_white.png"
              alt="Search"
              className="h-5 w-5 object-contain"
            />
          </button>
        )}

        {showLogout && (
          <button
            type="button"
            onClick={onLogout}
            title="Log Out"
            aria-label="Log Out"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded hover:bg-white/15"
          >
            <img
              src="/assets/drawables/icon_logout.png"
              alt="Log Out"
              className="h-5 w-5 object-contain brightness-0 invert"
            />
          </button>
        )}

        {/* Balance / BC Popover */}
        {currencyOpen === "robux" && (
          <div className="rbx-card-shadow absolute top-11 right-0 z-40 w-56 rounded-[3px] border border-[#cccccc] bg-white p-3 text-[#202020]">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#757575]">
              Account Balance
            </div>
            <div className="flex items-center justify-between py-1.5 text-sm">
              <span className="flex items-center gap-2">
                <img
                  src="/assets/drawables/robux_symbol2x.png"
                  alt=""
                  className="h-4 w-4 object-contain"
                />
                Robux
              </span>
              <span className="font-bold text-[#02B757]">
                {session.robux.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-[#f2f2f2] py-1.5 text-sm">
              <span className="flex items-center gap-2">
                <img
                  src="/assets/drawables/tix_symbol2x.png"
                  alt=""
                  className="h-4 w-4 object-contain"
                />
                Tickets
              </span>
              <span className="font-bold text-[#f68802]">
                {session.tickets.toLocaleString()}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setCurrencyOpen("none")}
              className="mt-2 w-full cursor-pointer rounded bg-[#f2f2f2] py-1 text-xs font-semibold text-[#555] hover:bg-[#e5e5e5]"
            >
              Close
            </button>
          </div>
        )}

        {currencyOpen === "bc" && (
          <div className="rbx-card-shadow absolute top-11 right-0 z-40 w-56 rounded-[3px] border border-[#cccccc] bg-white p-3 text-[#202020]">
            <div className="mb-1 flex items-center gap-2 text-sm font-bold text-[#0074BD]">
              <img
                src="/assets/drawables/icon_bc.png"
                alt=""
                className="h-5 w-5 object-contain"
              />
              Builders Club ({session.buildersClub})
            </div>
            <p className="text-xs leading-relaxed text-[#666]">
              Membership badge active inside the local mobile shell profile.
            </p>
            <button
              type="button"
              onClick={() => setCurrencyOpen("none")}
              className="mt-2 w-full cursor-pointer rounded bg-[#f2f2f2] py-1 text-xs font-semibold text-[#555] hover:bg-[#e5e5e5]"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
