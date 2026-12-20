import React, { useEffect, useMemo, useState } from "react";
import { AboutModal, LoginModal, SignupModal } from "./components/AuthModals";
import { BottomTabBar } from "./components/BottomTabBar";
import { MainShellHeader } from "./components/MainShellHeader";
import { MoreSection } from "./components/MoreSection";
import {
  CatalogTab,
  FriendsTab,
  GamesTab,
  HomeTab,
  MessagesTab,
} from "./components/PrimaryTabs";
import { SettingsModal } from "./components/SettingsModal";
import { StartScreen } from "./components/StartScreen";
import {
  DEFAULT_ACTIVITY,
  DEFAULT_CATALOG,
  DEFAULT_FRIENDS,
  DEFAULT_MESSAGES,
  DEFAULT_PLACES,
  DEFAULT_SESSION,
  RBX_COLORS,
} from "./data/shellData";
import {
  AuthModal,
  CatalogItem,
  FriendRecord,
  Gender,
  MainTab,
  MessageRecord,
  MoreSubPage,
  PlaceItem,
  UserSession,
} from "./types";

const STORAGE_KEY = "rbx_nativeshell_state_v1";

interface PersistedState {
  session: UserSession;
  friends: FriendRecord[];
  messages: MessageRecord[];
}

function loadState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        session: { ...DEFAULT_SESSION, ...(parsed.session || {}) },
        friends: Array.isArray(parsed.friends)
          ? parsed.friends
          : DEFAULT_FRIENDS,
        messages: Array.isArray(parsed.messages)
          ? parsed.messages
          : DEFAULT_MESSAGES,
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    session: DEFAULT_SESSION,
    friends: DEFAULT_FRIENDS,
    messages: DEFAULT_MESSAGES,
  };
}

export const App: React.FC = () => {
  const initial = useMemo(() => loadState(), []);
  const [session, setSession] = useState<UserSession>(initial.session);
  const [friends, setFriends] = useState<FriendRecord[]>(initial.friends);
  const [messages, setMessages] = useState<MessageRecord[]>(initial.messages);

  const [authModal, setAuthModal] = useState<AuthModal>("none");
  const [activeTab, setActiveTab] = useState<MainTab>("home");
  const [moreSubPage, setMoreSubPage] = useState<MoreSubPage>("menu");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlace, setSelectedPlace] = useState<PlaceItem | null>(null);
  const [launchNotice, setLaunchNotice] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);

  useEffect(() => {
    try {
      const payload: PersistedState = { session, friends, messages };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage errors
    }
  }, [session, friends, messages]);

  const hasSettingsNotification =
    session.isLoggedIn &&
    !session.isGuest &&
    ((session.emailNotificationEnabled && !session.email) ||
      (session.passwordNotificationEnabled && !session.hasPassword));

  const unreadMessages =
    session.isLoggedIn && !session.isGuest
      ? messages.filter((m) => m.folder === "inbox" && !m.read).length
      : 0;

  // Header title & animated color matching ActivityNativeMain.java & main.js
  const headerConfig = useMemo(() => {
    if (activeTab === "home") {
      return {
        title: "Home",
        color: RBX_COLORS.blue3,
        showSearch: true,
        showLogout: false,
        showBack: false,
      };
    }
    if (activeTab === "games") {
      return {
        title: "Games",
        color: RBX_COLORS.green1,
        showSearch: true,
        showLogout: false,
        showBack: false,
      };
    }
    if (activeTab === "catalog") {
      return {
        title: "Catalog",
        color: RBX_COLORS.green1,
        showSearch: true,
        showLogout: false,
        showBack: false,
      };
    }
    if (activeTab === "friends") {
      return {
        title: "Friends",
        color: RBX_COLORS.blue1,
        showSearch: false,
        showLogout: false,
        showBack: false,
      };
    }
    if (activeTab === "messages") {
      return {
        title: "Messages",
        color: RBX_COLORS.blue1,
        showSearch: false,
        showLogout: false,
        showBack: false,
      };
    }

    // More tab & its sub-pages
    switch (moreSubPage) {
      case "catalog":
        return {
          title: "Catalog",
          color: RBX_COLORS.green1,
          showSearch: true,
          showLogout: false,
          showBack: true,
        };
      case "profile":
        return {
          title: "Profile",
          color: RBX_COLORS.orange,
          showSearch: false,
          showLogout: false,
          showBack: true,
        };
      case "character":
        return {
          title: "Character",
          color: RBX_COLORS.orange,
          showSearch: false,
          showLogout: false,
          showBack: true,
        };
      case "inventory":
        return {
          title: "Inventory",
          color: RBX_COLORS.orange,
          showSearch: false,
          showLogout: false,
          showBack: true,
        };
      case "trade":
        return {
          title: "Trade",
          color: RBX_COLORS.green1,
          showSearch: false,
          showLogout: false,
          showBack: true,
        };
      case "groups":
        return {
          title: "Groups",
          color: RBX_COLORS.green1,
          showSearch: false,
          showLogout: false,
          showBack: true,
        };
      case "forum":
        return {
          title: "Forum",
          color: RBX_COLORS.purple,
          showSearch: false,
          showLogout: false,
          showBack: true,
        };
      case "blog":
        return {
          title: "Blog",
          color: RBX_COLORS.blue1,
          showSearch: false,
          showLogout: false,
          showBack: true,
        };
      case "help":
        return {
          title: "Help",
          color: RBX_COLORS.purple,
          showSearch: false,
          showLogout: false,
          showBack: true,
        };
      default:
        return {
          title: "More",
          color: RBX_COLORS.black,
          showSearch: false,
          showLogout: session.isLoggedIn && !session.isGuest,
          showBack: false,
        };
    }
  }, [activeTab, moreSubPage, session.isGuest, session.isLoggedIn]);

  const handleLogin = (
    username: string,
    password: string,
    rememberPassword: boolean
  ): string | null => {
    if (!username || !password) return "Login missing a required field!";
    if (username.length < 3)
      return "Username is too short. Please select a name that is 3-20 alphanumeric characters.";
    setSession((prev) => ({
      ...prev,
      isLoggedIn: true,
      isGuest: false,
      username,
      password,
      rememberPassword,
      hasPassword: true,
    }));
    setAuthModal("none");
    setActiveTab("home");
    setMoreSubPage("menu");
    return null;
  };

  const handleSignup = (payload: {
    username: string;
    password: string;
    birthMonth: number;
    birthDay: number;
    birthYear: number;
    gender: Gender;
    email: string;
  }): string | null => {
    setSession({
      ...DEFAULT_SESSION,
      isLoggedIn: true,
      isGuest: false,
      username: payload.username,
      password: payload.password,
      birthMonth: payload.birthMonth,
      birthDay: payload.birthDay,
      birthYear: payload.birthYear,
      gender: payload.gender,
      email: payload.email,
      emailNotificationEnabled: !payload.email,
      userId: Math.floor(100000 + Math.random() * 900000),
    });
    setAuthModal("none");
    setActiveTab("home");
    setMoreSubPage("menu");
    return null;
  };

  const handlePlayNow = () => {
    setSession((prev) => ({
      ...prev,
      isLoggedIn: true,
      isGuest: true,
      username: "Guest",
    }));
    setActiveTab("games");
    setMoreSubPage("menu");
  };

  const handleLogout = () => {
    setSession((prev) => ({
      ...prev,
      isLoggedIn: false,
      isGuest: false,
      password: prev.rememberPassword ? prev.password : "",
    }));
    setLogoutConfirmOpen(false);
    setSettingsOpen(false);
    setMoreSubPage("menu");
    setActiveTab("home");
  };

  const handleBuyItem = (
    item: CatalogItem,
    currency: "robux" | "tickets"
  ): string | null => {
    if (session.ownedItemIds.includes(item.id)) return null;
    if (currency === "robux") {
      if (session.robux < item.priceRobux) return "Insufficient Robux balance.";
      setSession((prev) => ({
        ...prev,
        robux: prev.robux - item.priceRobux,
        ownedItemIds: [...prev.ownedItemIds, item.id],
      }));
    } else {
      const price = item.priceTickets ?? 0;
      if (session.tickets < price) return "Insufficient Tickets balance.";
      setSession((prev) => ({
        ...prev,
        tickets: prev.tickets - price,
        ownedItemIds: [...prev.ownedItemIds, item.id],
      }));
    }
    return null;
  };

  const handleToggleEquip = (itemId: number) => {
    setSession((prev) => {
      const equipped = prev.equippedItemIds.includes(itemId);
      return {
        ...prev,
        equippedItemIds: equipped
          ? prev.equippedItemIds.filter((id) => id !== itemId)
          : [...prev.equippedItemIds, itemId],
      };
    });
  };

  const handleToggleFavorite = (placeId: number) => {
    setSession((prev) => {
      const exists = prev.favoriteGameIds.includes(placeId);
      return {
        ...prev,
        favoriteGameIds: exists
          ? prev.favoriteGameIds.filter((id) => id !== placeId)
          : [...prev.favoriteGameIds, placeId],
      };
    });
  };

  const handleClearCookies = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setFriends(DEFAULT_FRIENDS);
    setMessages(DEFAULT_MESSAGES);
    setSession((prev) => ({
      ...DEFAULT_SESSION,
      isLoggedIn: prev.isLoggedIn,
      isGuest: prev.isGuest,
      username: prev.username,
      password: prev.password,
      email: "",
      emailNotificationEnabled: true,
    }));
  };

  const showStartScreen = !session.isLoggedIn;

  return (
    <div className="flex h-full w-full flex-col bg-[#f2f2f2]">
      {showStartScreen ? (
        <StartScreen
          onOpenLogin={() => setAuthModal("login")}
          onOpenSignup={() => setAuthModal("signup")}
          onPlayNow={handlePlayNow}
          onOpenAbout={() => setAuthModal("about")}
        />
      ) : (
        <div className="flex h-full w-full flex-col overflow-hidden">
          <MainShellHeader
            title={headerConfig.title}
            color={headerConfig.color}
            session={session}
            showSearch={headerConfig.showSearch}
            showLogout={headerConfig.showLogout}
            showBack={headerConfig.showBack}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onBack={() => {
              setMoreSubPage("menu");
              setSearchQuery("");
            }}
            onLogout={() => setLogoutConfirmOpen(true)}
            onOpenLogin={() => setAuthModal("login")}
          />

          <main className="flex-1 overflow-y-auto bg-[#f2f2f2]">
            {activeTab === "home" && (
              <HomeTab
                session={session}
                places={DEFAULT_PLACES}
                friends={friends}
                activity={DEFAULT_ACTIVITY}
                searchQuery={searchQuery}
                onSelectPlace={(p) => {
                  setLaunchNotice(null);
                  setSelectedPlace(p);
                }}
                onOpenGames={() => {
                  setActiveTab("games");
                  setSearchQuery("");
                }}
                onOpenLogin={() => setAuthModal("login")}
                onOpenSignup={() => setAuthModal("signup")}
              />
            )}

            {activeTab === "games" && (
              <GamesTab
                places={DEFAULT_PLACES}
                favoriteIds={session.favoriteGameIds}
                searchQuery={searchQuery}
                onSelectPlace={(p) => {
                  setLaunchNotice(null);
                  setSelectedPlace(p);
                }}
                onToggleFavorite={handleToggleFavorite}
              />
            )}

            {activeTab === "catalog" && (
              <CatalogTab
                items={DEFAULT_CATALOG}
                session={session}
                searchQuery={searchQuery}
                onBuyItem={handleBuyItem}
                onToggleEquip={handleToggleEquip}
                onOpenLogin={() => setAuthModal("login")}
              />
            )}

            {activeTab === "friends" && (
              <FriendsTab
                session={session}
                friends={friends}
                onAcceptRequest={(id) =>
                  setFriends((prev) =>
                    prev.map((f) =>
                      f.id === id ? { ...f, isRequest: false } : f
                    )
                  )
                }
                onDeclineRequest={(id) =>
                  setFriends((prev) => prev.filter((f) => f.id !== id))
                }
                onAddFriend={(name) => {
                  if (
                    friends.some(
                      (f) => f.username.toLowerCase() === name.toLowerCase()
                    )
                  ) {
                    return;
                  }
                  setFriends((prev) => [
                    ...prev,
                    {
                      id: Date.now(),
                      username: name,
                      status: "online",
                      avatarColor: "#0074BD",
                    },
                  ]);
                }}
                onOpenLogin={() => setAuthModal("login")}
              />
            )}

            {activeTab === "messages" && (
              <MessagesTab
                session={session}
                messages={messages}
                onReadMessage={(id) =>
                  setMessages((prev) =>
                    prev.map((m) => (m.id === id ? { ...m, read: true } : m))
                  )
                }
                onSendMessage={(to, subject, body) =>
                  setMessages((prev) => [
                    {
                      id: Date.now(),
                      from: session.username,
                      to,
                      subject,
                      body,
                      date: "Today",
                      read: true,
                      folder: "sent",
                    },
                    ...prev,
                  ])
                }
                onOpenLogin={() => setAuthModal("login")}
              />
            )}

            {activeTab === "more" && (
              <MoreSection
                subPage={moreSubPage}
                session={session}
                catalog={DEFAULT_CATALOG}
                hasSettingsNotification={hasSettingsNotification}
                searchQuery={searchQuery}
                onNavigate={(page) => {
                  setMoreSubPage(page);
                  setSearchQuery("");
                }}
                onOpenSettings={() => setSettingsOpen(true)}
                onToggleEquip={handleToggleEquip}
                onBuyItem={handleBuyItem}
                onUpdateBlurb={(blurb) =>
                  setSession((prev) => ({ ...prev, blurb }))
                }
                onOpenLogin={() => setAuthModal("login")}
              />
            )}
          </main>

          <BottomTabBar
            activeTab={activeTab}
            onSelectTab={(tab) => {
              if (tab === activeTab && tab === "more") {
                setMoreSubPage("menu");
              }
              setActiveTab(tab);
              setSearchQuery("");
            }}
            hasMoreNotification={hasSettingsNotification}
            unreadMessages={unreadMessages}
          />
        </div>
      )}

      {/* Auth Modals */}
      {authModal === "login" && (
        <LoginModal
          defaultUsername={session.rememberPassword ? session.username : ""}
          onClose={() => setAuthModal("none")}
          onLogin={handleLogin}
          onSwitchToSignup={() => setAuthModal("signup")}
        />
      )}
      {authModal === "signup" && (
        <SignupModal
          onClose={() => setAuthModal("none")}
          onSignup={handleSignup}
        />
      )}
      {authModal === "about" && (
        <AboutModal
          session={session}
          onChangeEnvironment={(env) =>
            setSession((prev) => ({ ...prev, environment: env }))
          }
          onClose={() => setAuthModal("none")}
        />
      )}

      {/* Settings Modal */}
      {settingsOpen && (
        <SettingsModal
          session={session}
          onClose={() => setSettingsOpen(false)}
          onUpdateEmail={(email) =>
            setSession((prev) => ({
              ...prev,
              email,
              emailNotificationEnabled: false,
            }))
          }
          onUpdatePassword={(password) =>
            setSession((prev) => ({
              ...prev,
              password,
              hasPassword: true,
              passwordNotificationEnabled: false,
            }))
          }
          onClearCookies={handleClearCookies}
          onOpenAbout={() => {
            setSettingsOpen(false);
            setAuthModal("about");
          }}
        />
      )}

      {/* Place Detail Modal */}
      {selectedPlace && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="rbx-card-shadow relative w-full max-w-[460px] overflow-hidden rounded-[4px] bg-white">
            <div className="relative h-44 bg-[#202020]">
              <img
                src={selectedPlace.image}
                alt={selectedPlace.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedPlace(null)}
                aria-label="Close"
                className="absolute top-3 right-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/90 hover:bg-white"
              >
                <img
                  src="/assets/drawables/icon_close_black.png"
                  alt="Close"
                  className="h-3.5 w-3.5"
                />
              </button>
            </div>
            <div className="p-5">
              <h2 className="text-xl font-semibold text-[#202020]">
                {selectedPlace.title}
              </h2>
              <p className="text-xs text-[#757575]">
                by {selectedPlace.creator} &middot; {selectedPlace.genre}{" "}
                &middot; Updated {selectedPlace.updated}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#444]">
                {selectedPlace.description}
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-[3px] bg-[#f2f2f2] p-2.5 text-center text-xs">
                <div>
                  <div className="font-bold text-[#202020]">
                    {selectedPlace.playing.toLocaleString()}
                  </div>
                  <div className="text-[#757575]">Playing</div>
                </div>
                <div>
                  <div className="font-bold text-[#202020]">
                    {selectedPlace.visits}
                  </div>
                  <div className="text-[#757575]">Visits</div>
                </div>
                <div>
                  <div className="font-bold text-[#202020]">
                    {selectedPlace.parts.toLocaleString()}
                  </div>
                  <div className="text-[#757575]">Parts</div>
                </div>
              </div>

              {launchNotice && (
                <div className="mt-3 rounded-[3px] border border-[#f68802]/40 bg-[#f68802]/10 px-3 py-2 text-xs leading-relaxed text-[#8a4c00]">
                  {launchNotice}
                </div>
              )}

              <button
                type="button"
                onClick={() =>
                  setLaunchNotice(
                    "Game launching requires the legacy Android C++ engine (libroblox / App.BulletPhysics), which cannot run directly in a web browser."
                  )
                }
                className="rbx-btn-flat-shadow mt-4 h-11 w-full cursor-pointer rounded-[3px] bg-[#02B757] text-[16px] font-semibold text-white hover:bg-[#029e4b]"
              >
                Play
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal (replaces window.confirm) */}
      {logoutConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="rbx-card-shadow w-full max-w-[340px] rounded-[4px] bg-white p-5 text-center">
            <h3 className="mb-2 text-lg font-semibold text-[#202020]">
              Log Out
            </h3>
            <p className="mb-5 text-sm text-[#555]">
              Do you want to log out?
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setLogoutConfirmOpen(false)}
                className="h-10 flex-1 cursor-pointer rounded-[3px] border border-[#cccccc] bg-white text-sm font-semibold text-[#202020] hover:bg-[#f2f2f2]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="h-10 flex-1 cursor-pointer rounded-[3px] bg-[#E2231A] text-sm font-semibold text-white hover:bg-[#c81f17]"
              >
                Log Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
