import React, { useState } from "react";
import {
  ActivityItem,
  CatalogItem,
  FriendRecord,
  MessageRecord,
  PlaceItem,
  UserSession,
} from "../types";

/* ---------- HOME TAB ---------- */
interface HomeTabProps {
  session: UserSession;
  places: PlaceItem[];
  friends: FriendRecord[];
  activity: ActivityItem[];
  searchQuery: string;
  onSelectPlace: (place: PlaceItem) => void;
  onOpenGames: () => void;
  onOpenLogin: () => void;
  onOpenSignup: () => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  session,
  places,
  friends,
  activity,
  searchQuery,
  onSelectPlace,
  onOpenGames,
  onOpenLogin,
  onOpenSignup,
}) => {
  const [statusInput, setStatusInput] = useState("");
  const [localFeed, setLocalFeed] = useState<ActivityItem[]>(activity);

  if (session.isGuest) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center justify-center p-6 text-center">
        <div className="rbx-card-shadow w-full rounded-[4px] bg-white p-8">
          <img
            src="/assets/img/icon_home-ON@2x.png"
            alt=""
            className="mx-auto mb-4 h-12 w-12 object-contain"
          />
          <h2 className="mb-2 text-2xl font-semibold text-[#202020]">
            Welcome to ROBLOX!
          </h2>
          <p className="mx-auto mb-6 max-w-md text-[15px] leading-relaxed text-[#666]">
            Get the latest updates from your friends and groups, see who&apos;s
            online, and quickly access your favorite games.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onOpenSignup}
              className="rbx-btn-flat-shadow h-11 min-w-[140px] cursor-pointer rounded-[3px] bg-[#02B757] px-6 text-[15px] font-semibold text-white hover:bg-[#029e4b]"
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={onOpenLogin}
              className="rbx-btn-flat-shadow h-11 min-w-[140px] cursor-pointer rounded-[3px] border border-[#b8b8b8] bg-white px-6 text-[15px] font-semibold text-[#202020] hover:bg-[#f2f2f2]"
            >
              Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  const filteredPlaces = places.filter((p) =>
    searchQuery
      ? p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.creator.toLowerCase().includes(searchQuery.toLowerCase())
      : true
  );

  const onlineFriends = friends.filter((f) => !f.isRequest);

  const handleShareStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!statusInput.trim()) return;
    setLocalFeed((prev) => [
      {
        id: Date.now(),
        user: session.username,
        text: `shared: "${statusInput.trim()}"`,
        time: "Just now",
        type: "status",
      },
      ...prev,
    ]);
    setStatusInput("");
  };

  return (
    <div className="mx-auto max-w-5xl space-y-5 p-4">
      {/* Greeting Card */}
      <section className="rbx-card-shadow-sm flex flex-wrap items-center justify-between gap-4 rounded-[3px] bg-white p-4">
        <div className="flex items-center gap-3.5">
          <img
            src="/assets/img/profile.png"
            alt=""
            className="h-14 w-14 rounded-full border border-[#dcdcdc] bg-[#f2f2f2] object-cover"
          />
          <div>
            <h2 className="text-xl font-semibold text-[#202020]">
              Hello, {session.username}!
            </h2>
            <p className="text-sm text-[#757575]">
              {session.buildersClub} Member &middot;{" "}
              {session.robux.toLocaleString()} Robux &middot;{" "}
              {session.tickets.toLocaleString()} Tickets
            </p>
          </div>
        </div>

        <form
          onSubmit={handleShareStatus}
          className="flex w-full gap-2 sm:w-auto sm:min-w-[300px]"
        >
          <input
            type="text"
            value={statusInput}
            onChange={(e) => setStatusInput(e.target.value)}
            placeholder="Share what you're up to..."
            className="h-9 flex-1 rounded-[3px] border border-[#cccccc] bg-[#fafafa] px-3 text-sm outline-none focus:border-[#0074BD] focus:bg-white"
          />
          <button
            type="submit"
            className="h-9 cursor-pointer rounded-[3px] bg-[#0074BD] px-4 text-sm font-semibold text-white hover:bg-[#005f9a]"
          >
            Share
          </button>
        </form>
      </section>

      {/* Friends Strip */}
      <section className="rbx-card-shadow-sm rounded-[3px] bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[15px] font-semibold text-[#202020]">
            Friends ({onlineFriends.length})
          </h3>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-1">
          {onlineFriends.map((f) => (
            <div
              key={f.id}
              className="flex w-20 shrink-0 flex-col items-center text-center"
            >
              <div
                className="relative flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold text-white"
                style={{ backgroundColor: f.avatarColor }}
              >
                {f.username.slice(0, 2).toUpperCase()}
                <span
                  className={`absolute right-0 bottom-0 h-3.5 w-3.5 rounded-full border-2 border-white ${
                    f.status === "playing"
                      ? "bg-[#02B757]"
                      : f.status === "online"
                        ? "bg-[#00A2FF]"
                        : "bg-[#b8b8b8]"
                  }`}
                />
              </div>
              <span className="mt-1.5 w-full truncate text-xs font-semibold text-[#202020]">
                {f.username}
              </span>
              <span className="truncate text-[10px] text-[#757575]">
                {f.status === "playing" ? f.lastPlace : f.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Recently Played / Featured */}
      <section>
        <div className="mb-2.5 flex items-center justify-between">
          <h3 className="text-[15px] font-semibold text-[#202020]">
            Recently Played
          </h3>
          <button
            type="button"
            onClick={onOpenGames}
            className="cursor-pointer text-xs font-semibold text-[#0074BD] hover:underline"
          >
            See All
          </button>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPlaces.slice(0, 3).map((place) => (
            <button
              key={place.id}
              type="button"
              onClick={() => onSelectPlace(place)}
              className="rbx-card-shadow-sm group flex cursor-pointer flex-col overflow-hidden rounded-[3px] bg-white text-left transition-shadow hover:shadow-md"
            >
              <div className="relative h-32 w-full overflow-hidden bg-[#202020]">
                <img
                  src={place.image}
                  alt={place.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-3">
                <div className="truncate text-[15px] font-semibold text-[#202020]">
                  {place.title}
                </div>
                <div className="mt-0.5 text-xs text-[#757575]">
                  by {place.creator} &middot; {place.playing.toLocaleString()}{" "}
                  playing
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* My Feed */}
      <section className="rbx-card-shadow-sm rounded-[3px] bg-white p-4">
        <h3 className="mb-3 text-[15px] font-semibold text-[#202020]">
          My Feed
        </h3>
        <div className="divide-y divide-[#f2f2f2]">
          {localFeed.map((item) => (
            <div key={item.id} className="flex items-start justify-between py-2.5 text-sm">
              <div>
                <span className="font-semibold text-[#0074BD]">{item.user}</span>{" "}
                <span className="text-[#333]">{item.text}</span>
              </div>
              <span className="ml-3 shrink-0 text-xs text-[#999]">
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

/* ---------- GAMES TAB ---------- */
interface GamesTabProps {
  places: PlaceItem[];
  favoriteIds: number[];
  searchQuery: string;
  onSelectPlace: (place: PlaceItem) => void;
  onToggleFavorite: (id: number) => void;
}

export const GamesTab: React.FC<GamesTabProps> = ({
  places,
  favoriteIds,
  searchQuery,
  onSelectPlace,
  onToggleFavorite,
}) => {
  const [filter, setFilter] = useState<
    "All" | "Popular" | "Top Rated" | "Featured" | "Favorites"
  >("All");

  const filtered = places.filter((p) => {
    const matchesSearch =
      !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.creator.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.genre.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (filter === "All") return true;
    if (filter === "Favorites") return favoriteIds.includes(p.id);
    return p.category === filter;
  });

  return (
    <div className="mx-auto max-w-5xl p-4">
      <div className="mb-4 flex flex-wrap gap-2">
        {(["All", "Popular", "Top Rated", "Featured", "Favorites"] as const).map(
          (cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`cursor-pointer rounded-[3px] px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                filter === cat
                  ? "bg-[#02B757] text-white"
                  : "border border-[#cccccc] bg-white text-[#555] hover:bg-[#f2f2f2]"
              }`}
            >
              {cat}
            </button>
          )
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[3px] bg-white p-8 text-center text-sm text-[#757575]">
          No games match your filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((place) => {
            const totalVotes = place.likes + place.dislikes;
            const approval = Math.round((place.likes / totalVotes) * 100);
            const isFav = favoriteIds.includes(place.id);
            return (
              <div
                key={place.id}
                className="rbx-card-shadow-sm flex flex-col overflow-hidden rounded-[3px] bg-white"
              >
                <button
                  type="button"
                  onClick={() => onSelectPlace(place)}
                  className="relative h-36 w-full cursor-pointer overflow-hidden bg-[#202020]"
                >
                  <img
                    src={place.image}
                    alt={place.title}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <span className="absolute bottom-2 left-2 rounded bg-black/65 px-2 py-0.5 text-[11px] font-semibold text-white">
                    {place.genre}
                  </span>
                </button>
                <div className="flex flex-1 flex-col p-3">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectPlace(place)}
                      className="cursor-pointer truncate text-left text-[15px] font-semibold text-[#202020] hover:text-[#02B757]"
                    >
                      {place.title}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(place.id)}
                      className={`shrink-0 cursor-pointer text-xs font-semibold ${
                        isFav ? "text-[#f68802]" : "text-[#999] hover:text-[#f68802]"
                      }`}
                      title={isFav ? "Remove favorite" : "Add favorite"}
                    >
                      {isFav ? "★" : "☆"}
                    </button>
                  </div>
                  <div className="mt-0.5 text-xs text-[#757575]">
                    by {place.creator}
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-[#555]">
                    <span>{place.playing.toLocaleString()} playing</span>
                    <span className="font-semibold text-[#02B757]">
                      {approval}% liked
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectPlace(place)}
                    className="rbx-btn-flat-shadow mt-3 h-9 w-full cursor-pointer rounded-[3px] bg-[#02B757] text-sm font-semibold text-white hover:bg-[#029e4b]"
                  >
                    Play
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

/* ---------- CATALOG TAB ---------- */
interface CatalogTabProps {
  items: CatalogItem[];
  session: UserSession;
  searchQuery: string;
  onBuyItem: (item: CatalogItem, currency: "robux" | "tickets") => string | null;
  onToggleEquip: (itemId: number) => void;
  onOpenLogin: () => void;
}

export const CatalogTab: React.FC<CatalogTabProps> = ({
  items,
  session,
  searchQuery,
  onBuyItem,
  onToggleEquip,
  onOpenLogin,
}) => {
  const [typeFilter, setTypeFilter] = useState<
    "All" | "Hat" | "Gear" | "Shirt" | "Face"
  >("All");
  const [notice, setNotice] = useState<string | null>(null);

  const filtered = items.filter((item) => {
    const matchesSearch =
      !searchQuery ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.type.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    return typeFilter === "All" || item.type === typeFilter;
  });

  return (
    <div className="mx-auto max-w-5xl p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {(["All", "Hat", "Gear", "Shirt", "Face"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`cursor-pointer rounded-[3px] px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                typeFilter === t
                  ? "bg-[#02B757] text-white"
                  : "border border-[#cccccc] bg-white text-[#555] hover:bg-[#f2f2f2]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {!session.isGuest && (
          <div className="flex items-center gap-3 rounded-[3px] bg-white px-3 py-1.5 text-xs font-semibold shadow-sm">
            <span className="flex items-center gap-1 text-[#02B757]">
              <img
                src="/assets/drawables/robux_symbol2x.png"
                alt=""
                className="h-3.5 w-3.5 object-contain"
              />
              {session.robux.toLocaleString()}
            </span>
            <span className="flex items-center gap-1 text-[#f68802]">
              <img
                src="/assets/drawables/tix_symbol2x.png"
                alt=""
                className="h-3.5 w-3.5 object-contain"
              />
              {session.tickets.toLocaleString()}
            </span>
          </div>
        )}
      </div>

      {notice && (
        <div className="mb-4 flex items-center justify-between rounded-[3px] border border-[#02B757]/40 bg-[#02B757]/10 px-3 py-2 text-sm text-[#017a3a]">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="cursor-pointer text-xs font-semibold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((item) => {
          const owned = session.ownedItemIds.includes(item.id);
          const equipped = session.equippedItemIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="rbx-card-shadow-sm flex flex-col rounded-[3px] bg-white p-3"
            >
              <div
                className="relative mb-3 flex h-28 items-center justify-center rounded-[3px] text-white"
                style={{ backgroundColor: item.accentColor }}
              >
                <span className="text-sm font-bold uppercase tracking-wider opacity-90">
                  {item.type}
                </span>
                {item.limited && (
                  <span className="absolute bottom-1.5 left-1.5 rounded bg-[#02B757] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                    Limited
                  </span>
                )}
              </div>
              <h3 className="truncate text-[14px] font-semibold text-[#202020]">
                {item.name}
              </h3>
              <p className="mt-0.5 text-xs text-[#757575]">by {item.creator}</p>
              <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-[#666]">
                {item.description}
              </p>

              <div className="mt-3 flex flex-col gap-1.5">
                {session.isGuest ? (
                  <button
                    type="button"
                    onClick={onOpenLogin}
                    className="h-8 w-full cursor-pointer rounded-[3px] border border-[#02B757] text-xs font-semibold text-[#02B757] hover:bg-[#02B757]/10"
                  >
                    Login to Buy
                  </button>
                ) : owned ? (
                  <button
                    type="button"
                    onClick={() => onToggleEquip(item.id)}
                    className={`h-8 w-full cursor-pointer rounded-[3px] text-xs font-semibold ${
                      equipped
                        ? "bg-[#f68802] text-white hover:bg-[#dc7902]"
                        : "border border-[#0074BD] text-[#0074BD] hover:bg-[#0074BD]/10"
                    }`}
                  >
                    {equipped ? "Equipped" : "Equip"}
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const err = onBuyItem(item, "robux");
                        setNotice(
                          err || `Purchased "${item.name}"! Added to Inventory.`
                        );
                      }}
                      className="flex h-8 w-full cursor-pointer items-center justify-center gap-1 rounded-[3px] bg-[#02B757] text-xs font-semibold text-white hover:bg-[#029e4b]"
                    >
                      <img
                        src="/assets/drawables/robux_symbol2x.png"
                        alt=""
                        className="h-3.5 w-3.5 brightness-0 invert"
                      />
                      {item.priceRobux === 0
                        ? "Free"
                        : `R$ ${item.priceRobux.toLocaleString()}`}
                    </button>
                    {item.priceTickets !== undefined &&
                      item.priceTickets > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            const err = onBuyItem(item, "tickets");
                            setNotice(
                              err ||
                                `Purchased "${item.name}" with Tickets! Added to Inventory.`
                            );
                          }}
                          className="flex h-7 w-full cursor-pointer items-center justify-center gap-1 rounded-[3px] border border-[#f68802] text-xs font-semibold text-[#f68802] hover:bg-[#f68802]/10"
                        >
                          <img
                            src="/assets/drawables/tix_symbol2x.png"
                            alt=""
                            className="h-3 w-3 object-contain"
                          />
                          T$ {item.priceTickets.toLocaleString()}
                        </button>
                      )}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- FRIENDS TAB ---------- */
interface FriendsTabProps {
  session: UserSession;
  friends: FriendRecord[];
  onAcceptRequest: (id: number) => void;
  onDeclineRequest: (id: number) => void;
  onAddFriend: (username: string) => void;
  onOpenLogin: () => void;
}

export const FriendsTab: React.FC<FriendsTabProps> = ({
  session,
  friends,
  onAcceptRequest,
  onDeclineRequest,
  onAddFriend,
  onOpenLogin,
}) => {
  const [subTab, setSubTab] = useState<"friends" | "requests">("friends");
  const [newFriend, setNewFriend] = useState("");

  if (session.isGuest) {
    return (
      <div className="mx-auto max-w-lg p-6 text-center">
        <div className="rbx-card-shadow rounded-[4px] bg-white p-8">
          <img
            src="/assets/img/icon_friends-ON@2x.png"
            alt=""
            className="mx-auto mb-3 h-12 w-12 object-contain"
          />
          <h2 className="mb-2 text-xl font-semibold text-[#202020]">Friends</h2>
          <p className="mb-5 text-sm text-[#666]">
            Create an account or sign in to access this feature.
          </p>
          <button
            type="button"
            onClick={onOpenLogin}
            className="h-10 cursor-pointer rounded-[3px] bg-[#00A2FF] px-6 text-sm font-semibold text-white hover:bg-[#008ee0]"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  const friendList = friends.filter((f) => !f.isRequest);
  const requests = friends.filter((f) => f.isRequest);

  return (
    <div className="mx-auto max-w-4xl space-y-4 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSubTab("friends")}
            className={`cursor-pointer rounded-[3px] px-4 py-1.5 text-sm font-semibold ${
              subTab === "friends"
                ? "bg-[#00A2FF] text-white"
                : "border border-[#cccccc] bg-white text-[#555]"
            }`}
          >
            Friends ({friendList.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab("requests")}
            className={`cursor-pointer rounded-[3px] px-4 py-1.5 text-sm font-semibold ${
              subTab === "requests"
                ? "bg-[#00A2FF] text-white"
                : "border border-[#cccccc] bg-white text-[#555]"
            }`}
          >
            Requests ({requests.length})
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!newFriend.trim()) return;
            onAddFriend(newFriend.trim());
            setNewFriend("");
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={newFriend}
            onChange={(e) => setNewFriend(e.target.value)}
            placeholder="Search users..."
            className="h-9 rounded-[3px] border border-[#cccccc] bg-white px-3 text-sm outline-none focus:border-[#00A2FF]"
          />
          <button
            type="submit"
            className="h-9 cursor-pointer rounded-[3px] bg-[#00A2FF] px-3 text-xs font-semibold text-white hover:bg-[#008ee0]"
          >
            Add
          </button>
        </form>
      </div>

      {subTab === "friends" ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
          {friendList.map((f) => (
            <div
              key={f.id}
              className="rbx-card-shadow-sm flex items-center gap-3 rounded-[3px] bg-white p-3"
            >
              <div
                className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                style={{ backgroundColor: f.avatarColor }}
              >
                {f.username.slice(0, 2).toUpperCase()}
                <span
                  className={`absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-white ${
                    f.status === "playing"
                      ? "bg-[#02B757]"
                      : f.status === "online"
                        ? "bg-[#00A2FF]"
                        : "bg-[#b8b8b8]"
                  }`}
                />
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-[#202020]">
                  {f.username}
                </div>
                <div className="truncate text-xs text-[#757575]">
                  {f.status === "playing"
                    ? `In ${f.lastPlace}`
                    : f.status === "online"
                      ? "Online"
                      : "Offline"}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : requests.length === 0 ? (
        <div className="rounded-[3px] bg-white p-8 text-center text-sm text-[#757575]">
          No pending friend requests.
        </div>
      ) : (
        <div className="space-y-2">
          {requests.map((f) => (
            <div
              key={f.id}
              className="rbx-card-shadow-sm flex flex-wrap items-center justify-between gap-3 rounded-[3px] bg-white p-3"
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ backgroundColor: f.avatarColor }}
                >
                  {f.username.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#202020]">
                    {f.username}
                  </div>
                  <div className="text-xs text-[#757575]">Friend request</div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onAcceptRequest(f.id)}
                  className="h-8 cursor-pointer rounded-[3px] bg-[#02B757] px-4 text-xs font-semibold text-white hover:bg-[#029e4b]"
                >
                  Accept
                </button>
                <button
                  type="button"
                  onClick={() => onDeclineRequest(f.id)}
                  className="h-8 cursor-pointer rounded-[3px] border border-[#cccccc] bg-white px-4 text-xs font-semibold text-[#555] hover:bg-[#f2f2f2]"
                >
                  Ignore
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ---------- MESSAGES TAB ---------- */
interface MessagesTabProps {
  session: UserSession;
  messages: MessageRecord[];
  onReadMessage: (id: number) => void;
  onSendMessage: (to: string, subject: string, body: string) => void;
  onOpenLogin: () => void;
}

export const MessagesTab: React.FC<MessagesTabProps> = ({
  session,
  messages,
  onReadMessage,
  onSendMessage,
  onOpenLogin,
}) => {
  const [folder, setFolder] = useState<"inbox" | "sent">("inbox");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [composing, setComposing] = useState(false);
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  if (session.isGuest) {
    return (
      <div className="mx-auto max-w-lg p-6 text-center">
        <div className="rbx-card-shadow rounded-[4px] bg-white p-8">
          <img
            src="/assets/img/icon_messages-ON@2x.png"
            alt=""
            className="mx-auto mb-3 h-12 w-12 object-contain"
          />
          <h2 className="mb-2 text-xl font-semibold text-[#202020]">Messages</h2>
          <p className="mb-5 text-sm text-[#666]">
            Create an account or sign in to access this feature.
          </p>
          <button
            type="button"
            onClick={onOpenLogin}
            className="h-10 cursor-pointer rounded-[3px] bg-[#00A2FF] px-6 text-sm font-semibold text-white hover:bg-[#008ee0]"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  const visible = messages.filter((m) => m.folder === folder);
  const activeMsg = messages.find((m) => m.id === selectedId) || null;

  return (
    <div className="mx-auto max-w-4xl space-y-4 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setFolder("inbox");
              setSelectedId(null);
            }}
            className={`cursor-pointer rounded-[3px] px-4 py-1.5 text-sm font-semibold ${
              folder === "inbox"
                ? "bg-[#00A2FF] text-white"
                : "border border-[#cccccc] bg-white text-[#555]"
            }`}
          >
            Inbox
          </button>
          <button
            type="button"
            onClick={() => {
              setFolder("sent");
              setSelectedId(null);
            }}
            className={`cursor-pointer rounded-[3px] px-4 py-1.5 text-sm font-semibold ${
              folder === "sent"
                ? "bg-[#00A2FF] text-white"
                : "border border-[#cccccc] bg-white text-[#555]"
            }`}
          >
            Sent
          </button>
        </div>
        <button
          type="button"
          onClick={() => {
            setComposing(true);
            setTo("");
            setSubject("");
            setBody("");
          }}
          className="cursor-pointer rounded-[3px] bg-[#02B757] px-4 py-1.5 text-sm font-semibold text-white hover:bg-[#029e4b]"
        >
          New Message
        </button>
      </div>

      {composing ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!to.trim() || !subject.trim() || !body.trim()) return;
            onSendMessage(to.trim(), subject.trim(), body.trim());
            setComposing(false);
            setFolder("sent");
          }}
          className="rbx-card-shadow-sm space-y-3 rounded-[3px] bg-white p-4"
        >
          <h3 className="text-base font-semibold text-[#202020]">
            Compose Message
          </h3>
          <input
            type="text"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="To (username)"
            className="h-10 w-full rounded-[3px] border border-[#cccccc] px-3 text-sm outline-none focus:border-[#00A2FF]"
          />
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject"
            className="h-10 w-full rounded-[3px] border border-[#cccccc] px-3 text-sm outline-none focus:border-[#00A2FF]"
          />
          <textarea
            rows={4}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write your message..."
            className="w-full rounded-[3px] border border-[#cccccc] p-3 text-sm outline-none focus:border-[#00A2FF]"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setComposing(false)}
              className="h-9 cursor-pointer rounded-[3px] border border-[#cccccc] bg-white px-4 text-sm font-semibold text-[#555]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 cursor-pointer rounded-[3px] bg-[#00A2FF] px-5 text-sm font-semibold text-white hover:bg-[#008ee0]"
            >
              Send
            </button>
          </div>
        </form>
      ) : activeMsg ? (
        <div className="rbx-card-shadow-sm rounded-[3px] bg-white p-5">
          <div className="mb-3 flex items-start justify-between gap-2 border-b border-[#f2f2f2] pb-3">
            <div>
              <h3 className="text-lg font-semibold text-[#202020]">
                {activeMsg.subject}
              </h3>
              <p className="text-xs text-[#757575]">
                From: {activeMsg.from} &middot; To: {activeMsg.to} &middot;{" "}
                {activeMsg.date}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="cursor-pointer rounded border border-[#cccccc] px-3 py-1 text-xs font-semibold text-[#555] hover:bg-[#f2f2f2]"
            >
              Back
            </button>
          </div>
          <p className="whitespace-pre-line text-sm leading-relaxed text-[#333]">
            {activeMsg.body}
          </p>
          {activeMsg.folder === "inbox" && (
            <div className="mt-4 pt-3 border-t border-[#f2f2f2]">
              <button
                type="button"
                onClick={() => {
                  setTo(activeMsg.from);
                  setSubject(`Re: ${activeMsg.subject}`);
                  setBody("");
                  setComposing(true);
                }}
                className="h-9 cursor-pointer rounded-[3px] bg-[#00A2FF] px-4 text-xs font-semibold text-white hover:bg-[#008ee0]"
              >
                Reply
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="rbx-card-shadow-sm divide-y divide-[#f2f2f2] overflow-hidden rounded-[3px] bg-white">
          {visible.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#757575]">
              No messages in {folder}.
            </div>
          ) : (
            visible.map((msg) => (
              <button
                key={msg.id}
                type="button"
                onClick={() => {
                  setSelectedId(msg.id);
                  if (!msg.read) onReadMessage(msg.id);
                }}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#f9f9f9] ${
                  !msg.read ? "bg-[#00A2FF]/5" : ""
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {!msg.read && (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#00A2FF]" />
                    )}
                    <span
                      className={`truncate text-sm ${
                        !msg.read
                          ? "font-bold text-[#202020]"
                          : "font-semibold text-[#444]"
                      }`}
                    >
                      {msg.subject}
                    </span>
                  </div>
                  <div className="mt-0.5 truncate text-xs text-[#757575]">
                    {folder === "inbox" ? `From ${msg.from}` : `To ${msg.to}`} —{" "}
                    {msg.body}
                  </div>
                </div>
                <span className="shrink-0 text-xs text-[#999]">{msg.date}</span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
};
