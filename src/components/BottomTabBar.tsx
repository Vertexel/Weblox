import React from "react";
import { RBX_COLORS } from "../data/shellData";
import { MainTab } from "../types";

interface BottomTabBarProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
  hasMoreNotification: boolean;
  unreadMessages: number;
}

interface TabDef {
  id: MainTab;
  label: string;
  mobileLabel?: string;
  icon: string;
  iconOn: string;
  activeColor: string;
  hideOnPhone?: boolean;
}

const TABS: TabDef[] = [
  {
    id: "home",
    label: "Home",
    icon: "/assets/img/icon_home@2x.png",
    iconOn: "/assets/img/icon_home-ON@2x.png",
    activeColor: RBX_COLORS.blue3,
  },
  {
    id: "games",
    label: "Games",
    icon: "/assets/img/icon_game@2x.png",
    iconOn: "/assets/img/icon_game-ON@2x.png",
    activeColor: RBX_COLORS.green1,
  },
  {
    id: "catalog",
    label: "Catalog",
    icon: "/assets/img/icon_catalog@2x.png",
    iconOn: "/assets/img/icon_catalog-ON@2x.png",
    activeColor: RBX_COLORS.green1,
    hideOnPhone: true,
  },
  {
    id: "friends",
    label: "Friends",
    icon: "/assets/img/icon_friends@2x.png",
    iconOn: "/assets/img/icon_friends-ON@2x.png",
    activeColor: RBX_COLORS.blue1,
  },
  {
    id: "messages",
    label: "Messages",
    mobileLabel: "MSGs",
    icon: "/assets/img/icon_messages@2x.png",
    iconOn: "/assets/img/icon_messages-ON@2x.png",
    activeColor: RBX_COLORS.blue1,
  },
  {
    id: "more",
    label: "More",
    icon: "/assets/img/icon_more@2x.png",
    iconOn: "/assets/img/icon_more-ON@2x.png",
    activeColor: RBX_COLORS.black,
  },
];

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  activeTab,
  onSelectTab,
  hasMoreNotification,
  unreadMessages,
}) => {
  return (
    <nav
      aria-label="Main navigation"
      className="z-30 flex h-[60px] shrink-0 items-stretch border-t border-[#dcdcdc] bg-[#f9f9f9]"
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            className={`relative flex flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 border-b-[3px] transition-colors hover:bg-[#efefef] ${
              tab.hideOnPhone ? "hidden sm:flex" : "flex"
            }`}
            style={{
              borderBottomColor: isActive ? tab.activeColor : "transparent",
            }}
          >
            <div className="relative">
              <img
                src={isActive ? tab.iconOn : tab.icon}
                alt=""
                className="h-6 w-6 object-contain"
              />
              {tab.id === "more" && hasMoreNotification && (
                <span className="absolute -top-0.5 -right-1 h-2.5 w-2.5 rounded-full border border-white bg-[#E2231A]" />
              )}
              {tab.id === "messages" && unreadMessages > 0 && (
                <span className="absolute -top-1 -right-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E2231A] px-1 text-[10px] font-bold leading-none text-white">
                  {unreadMessages}
                </span>
              )}
            </div>
            <span
              className="text-[11px] font-semibold leading-tight"
              style={{
                color: isActive ? tab.activeColor : RBX_COLORS.gray2,
              }}
            >
              {tab.mobileLabel ? (
                <>
                  <span className="sm:hidden">{tab.mobileLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </>
              ) : (
                tab.label
              )}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
