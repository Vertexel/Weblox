export type MainTab =
  | "home"
  | "games"
  | "catalog"
  | "friends"
  | "messages"
  | "more";

export type MoreSubPage =
  | "menu"
  | "catalog"
  | "profile"
  | "character"
  | "inventory"
  | "trade"
  | "groups"
  | "forum"
  | "blog"
  | "help";

export type AuthModal = "none" | "login" | "signup" | "about";

export type Gender = "none" | "male" | "female";

export interface UserSession {
  isLoggedIn: boolean;
  isGuest: boolean;
  username: string;
  userId: number;
  email: string;
  password: string;
  birthMonth: number;
  birthDay: number;
  birthYear: number;
  gender: Gender;
  robux: number;
  tickets: number;
  buildersClub: "None" | "BC" | "TBC" | "OBC";
  blurb: string;
  rememberPassword: boolean;
  environment: string;
  hasPassword: boolean;
  emailNotificationEnabled: boolean;
  passwordNotificationEnabled: boolean;
  equippedItemIds: number[];
  ownedItemIds: number[];
  favoriteGameIds: number[];
}

export interface PlaceItem {
  id: number;
  title: string;
  creator: string;
  category: "Popular" | "Top Rated" | "Featured";
  playing: number;
  visits: string;
  likes: number;
  dislikes: number;
  maxPlayers: number;
  genre: string;
  updated: string;
  parts: number;
  description: string;
  image: string;
}

export interface CatalogItem {
  id: number;
  name: string;
  creator: string;
  type: "Hat" | "Gear" | "Shirt" | "Face";
  priceRobux: number;
  priceTickets?: number;
  description: string;
  accentColor: string;
  limited?: boolean;
}

export interface FriendRecord {
  id: number;
  username: string;
  status: "online" | "playing" | "offline";
  lastPlace?: string;
  isRequest?: boolean;
  avatarColor: string;
}

export interface MessageRecord {
  id: number;
  from: string;
  to: string;
  subject: string;
  body: string;
  date: string;
  read: boolean;
  folder: "inbox" | "sent";
}

export interface ActivityItem {
  id: number;
  user: string;
  text: string;
  time: string;
  type: "status" | "game" | "badge";
}

export interface GroupRecord {
  id: number;
  name: string;
  members: string;
  rank: string;
  shout: string;
  accent: string;
}

export interface ForumPost {
  id: number;
  board: string;
  title: string;
  author: string;
  replies: number;
  views: number;
  lastPost: string;
}

export interface BlogPost {
  id: number;
  title: string;
  date: string;
  author: string;
  summary: string;
}
