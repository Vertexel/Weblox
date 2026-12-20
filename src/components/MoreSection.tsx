import React from "react";
import {
  DEFAULT_BLOG_POSTS,
  DEFAULT_FORUM_POSTS,
  DEFAULT_GROUPS,
} from "../data/shellData";
import { CatalogItem, MoreSubPage, UserSession } from "../types";
import { CatalogTab } from "./PrimaryTabs";

interface MoreSectionProps {
  subPage: MoreSubPage;
  session: UserSession;
  catalog: CatalogItem[];
  hasSettingsNotification: boolean;
  searchQuery: string;
  onNavigate: (page: MoreSubPage) => void;
  onOpenSettings: () => void;
  onToggleEquip: (itemId: number) => void;
  onBuyItem: (item: CatalogItem, currency: "robux" | "tickets") => string | null;
  onUpdateBlurb: (blurb: string) => void;
  onOpenLogin: () => void;
}

interface MoreTile {
  id: MoreSubPage | "settings";
  label: string;
  icon: string;
}

const MORE_TILES: MoreTile[] = [
  { id: "profile", label: "Profile", icon: "/assets/img/icon_profile@2x.png" },
  {
    id: "character",
    label: "Character",
    icon: "/assets/img/icon_character@2x.png",
  },
  {
    id: "inventory",
    label: "Inventory",
    icon: "/assets/img/icon_inventory@2x.png",
  },
  { id: "trade", label: "Trade", icon: "/assets/img/icon_trade@2x.png" },
  { id: "groups", label: "Groups", icon: "/assets/img/icon_groups@2x.png" },
  { id: "forum", label: "Forum", icon: "/assets/img/icon_forum@2x.png" },
  { id: "blog", label: "Blog", icon: "/assets/img/icon_blog@2x.png" },
  { id: "help", label: "Help", icon: "/assets/img/icon_help@2x.png" },
  {
    id: "settings",
    label: "Settings",
    icon: "/assets/img/icon_settings@2x.png",
  },
];

export const MoreSection: React.FC<MoreSectionProps> = ({
  subPage,
  session,
  catalog,
  hasSettingsNotification,
  searchQuery,
  onNavigate,
  onOpenSettings,
  onToggleEquip,
  onBuyItem,
  onUpdateBlurb,
  onOpenLogin,
}) => {
  // Faithful port of Android/NativeShell/assets/html/more.html & more_phone.html
  if (subPage === "menu") {
    return (
      <div className="mx-auto w-full max-w-[680px] px-5 py-6">
        {/* Phone-only Open Catalog banner from more_phone.html */}
        <button
          type="button"
          onClick={() => onNavigate("catalog")}
          className="rbx-card-shadow mb-4 flex h-16 w-full cursor-pointer items-center justify-center gap-3 bg-white text-[18px] text-[#202020] transition-colors active:bg-[#d8d8d8] sm:hidden"
        >
          <img
            src="/assets/img/icon_catalog@2x.png"
            alt=""
            className="h-8 w-8 object-contain"
          />
          <span>Open Catalog</span>
        </button>

        {/* Exact 3x3 white card grid matching more.html */}
        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          {MORE_TILES.map((tile) => {
            const isSettingsWithAlert =
              tile.id === "settings" && hasSettingsNotification;
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => {
                  if (tile.id === "settings") {
                    onOpenSettings();
                  } else {
                    onNavigate(tile.id);
                  }
                }}
                className="rbx-card-shadow flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 bg-white px-2 text-center text-[13px] text-[#202020] transition-colors hover:bg-[#fafafa] active:bg-[#727272] active:text-white sm:text-[16px]"
              >
                <img
                  src={
                    isSettingsWithAlert
                      ? "/assets/img/icon_settings_notification.png"
                      : tile.icon
                  }
                  alt=""
                  className="h-9 w-9 object-contain sm:h-12 sm:w-12"
                />
                <span>{tile.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (subPage === "catalog") {
    return (
      <CatalogTab
        items={catalog}
        session={session}
        searchQuery={searchQuery}
        onBuyItem={onBuyItem}
        onToggleEquip={onToggleEquip}
        onOpenLogin={onOpenLogin}
      />
    );
  }

  if (subPage === "profile") {
    return (
      <div className="mx-auto max-w-3xl space-y-4 p-4">
        <div className="rbx-card-shadow-sm flex flex-wrap items-center gap-5 rounded-[3px] bg-white p-5">
          <img
            src="/assets/img/profile.png"
            alt=""
            className="h-24 w-24 rounded-full border-2 border-[#f68802] bg-[#f2f2f2] object-cover"
          />
          <div className="min-w-0 flex-1">
            <h2 className="text-2xl font-semibold text-[#202020]">
              {session.isGuest ? "Guest" : session.username}
            </h2>
            <p className="text-xs text-[#757575]">
              ID: {session.userId} &middot; Builders Club:{" "}
              {session.buildersClub}
            </p>
            <textarea
              value={session.blurb}
              onChange={(e) => onUpdateBlurb(e.target.value)}
              rows={2}
              className="mt-3 w-full rounded-[3px] border border-[#dcdcdc] bg-[#fafafa] p-2 text-sm text-[#333] outline-none focus:border-[#f68802]"
            />
          </div>
        </div>
      </div>
    );
  }

  if (subPage === "character") {
    const owned = catalog.filter((i) => session.ownedItemIds.includes(i.id));
    return (
      <div className="mx-auto max-w-4xl space-y-4 p-4">
        <div className="rbx-card-shadow-sm rounded-[3px] bg-white p-4">
          <h2 className="mb-3 text-lg font-semibold text-[#202020]">
            Currently Wearing ({session.equippedItemIds.length})
          </h2>
          {session.equippedItemIds.length === 0 ? (
            <p className="text-sm text-[#757575]">
              No items equipped. Equip something from your owned list below.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {catalog
                .filter((i) => session.equippedItemIds.includes(i.id))
                .map((i) => (
                  <button
                    key={i.id}
                    type="button"
                    onClick={() => onToggleEquip(i.id)}
                    className="cursor-pointer rounded-[3px] px-3 py-1.5 text-xs font-semibold text-white"
                    style={{ backgroundColor: i.accentColor }}
                  >
                    {i.name} &times;
                  </button>
                ))}
            </div>
          )}
        </div>

        <div className="rbx-card-shadow-sm rounded-[3px] bg-white p-4">
          <h3 className="mb-3 text-base font-semibold text-[#202020]">
            Wardrobe ({owned.length})
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {owned.map((item) => {
              const equipped = session.equippedItemIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-[3px] border border-[#e2e2e2] p-3"
                >
                  <div>
                    <div
                      className="mb-2 h-16 rounded-[2px]"
                      style={{ backgroundColor: item.accentColor }}
                    />
                    <div className="text-sm font-semibold text-[#202020]">
                      {item.name}
                    </div>
                    <div className="text-xs text-[#757575]">{item.type}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleEquip(item.id)}
                    className={`mt-3 h-8 cursor-pointer rounded-[3px] text-xs font-semibold ${
                      equipped
                        ? "bg-[#f68802] text-white"
                        : "border border-[#f68802] text-[#f68802]"
                    }`}
                  >
                    {equipped ? "Unequip" : "Wear"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (subPage === "inventory") {
    const owned = catalog.filter((i) => session.ownedItemIds.includes(i.id));
    return (
      <div className="mx-auto max-w-4xl p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {owned.map((item) => (
            <div
              key={item.id}
              className="rbx-card-shadow-sm rounded-[3px] bg-white p-4"
            >
              <div
                className="mb-2.5 flex h-20 items-center justify-center rounded-[2px] text-xs font-bold uppercase text-white"
                style={{ backgroundColor: item.accentColor }}
              >
                {item.type}
              </div>
              <div className="text-sm font-semibold text-[#202020]">
                {item.name}
              </div>
              <div className="mt-0.5 text-xs text-[#757575]">
                by {item.creator}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (subPage === "trade") {
    return (
      <div className="mx-auto max-w-3xl p-4">
        <div className="rbx-card-shadow-sm rounded-[3px] bg-white p-6 text-center">
          <img
            src="/assets/img/icon_trade@2x.png"
            alt=""
            className="mx-auto mb-3 h-12 w-12 object-contain"
          />
          <h2 className="mb-1 text-lg font-semibold text-[#202020]">
            Trade System
          </h2>
          <p className="text-sm text-[#666]">
            No inbound trade requests right now. Acquire Limited items in the
            Catalog to trade with other Builders Club members.
          </p>
        </div>
      </div>
    );
  }

  if (subPage === "groups") {
    return (
      <div className="mx-auto max-w-4xl space-y-3 p-4">
        {DEFAULT_GROUPS.map((g) => (
          <div
            key={g.id}
            className="rbx-card-shadow-sm flex items-start gap-4 rounded-[3px] bg-white p-4"
          >
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[3px] text-lg font-bold text-white"
              style={{ backgroundColor: g.accent }}
            >
              {g.name.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-[#202020]">
                  {g.name}
                </h3>
                <span className="text-xs font-semibold text-[#02B757]">
                  {g.rank} &middot; {g.members} members
                </span>
              </div>
              <p className="mt-1 text-sm text-[#555]">&ldquo;{g.shout}&rdquo;</p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (subPage === "forum") {
    return (
      <div className="mx-auto max-w-4xl p-4">
        <div className="rbx-card-shadow-sm divide-y divide-[#f2f2f2] overflow-hidden rounded-[3px] bg-white">
          {DEFAULT_FORUM_POSTS.map((post) => (
            <div
              key={post.id}
              className="flex flex-wrap items-center justify-between gap-2 p-4"
            >
              <div>
                <div className="text-xs font-semibold text-[#6b4c9a]">
                  {post.board}
                </div>
                <div className="text-[15px] font-semibold text-[#202020]">
                  {post.title}
                </div>
                <div className="text-xs text-[#757575]">
                  Posted by {post.author} &middot; Last post {post.lastPost}
                </div>
              </div>
              <div className="text-right text-xs text-[#555]">
                <div>{post.replies} replies</div>
                <div>{post.views} views</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (subPage === "blog") {
    return (
      <div className="mx-auto max-w-4xl space-y-4 p-4">
        {DEFAULT_BLOG_POSTS.map((post) => (
          <article
            key={post.id}
            className="rbx-card-shadow-sm rounded-[3px] bg-white p-5"
          >
            <div className="text-xs font-semibold text-[#00A2FF]">
              {post.date} &middot; {post.author}
            </div>
            <h2 className="mt-1 text-lg font-semibold text-[#202020]">
              {post.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#555]">
              {post.summary}
            </p>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-3 p-4">
      <div className="rbx-card-shadow-sm rounded-[3px] bg-white p-5">
        <h2 className="mb-2 text-lg font-semibold text-[#202020]">
          ROBLOX Mobile Shell Help
        </h2>
        <p className="text-sm leading-relaxed text-[#555]">
          This web app preserves the UI shell, Source Sans Pro fonts, icons,
          color transitions, and Settings/Auth flows from the imported{" "}
          <strong>Cgun-art/x36-indexRBX</strong> Android repository
          (`Android/NativeShell`).
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#555]">
          Because the original Android NDK C++ engine (`libroblox`),
          `App.BulletPhysics`, and Gradle 1.5 APK build cannot execute inside a
          Node.js browser runtime, game launching displays a local notice while
          navigation, catalog purchasing, wardrobe equipping, messages, friends,
          and account settings operate locally in your browser.
        </p>
      </div>
    </div>
  );
};
