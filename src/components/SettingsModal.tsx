import React, { useState } from "react";
import { UserSession } from "../types";

interface SettingsModalProps {
  session: UserSession;
  onClose: () => void;
  onUpdateEmail: (email: string) => void;
  onUpdatePassword: (password: string) => void;
  onClearCookies: () => void;
  onOpenAbout: () => void;
}

type SettingsView = "main" | "password" | "email";

export const SettingsModal: React.FC<SettingsModalProps> = ({
  session,
  onClose,
  onUpdateEmail,
  onUpdatePassword,
  onClearCookies,
  onOpenAbout,
}) => {
  const [view, setView] = useState<SettingsView>("main");
  const [oldPw, setOldPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [newEmail, setNewEmail] = useState(session.email);
  const [currentPwForEmail, setCurrentPwForEmail] = useState("");
  const [message, setMessage] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  const isUnder13 = new Date().getFullYear() - session.birthYear < 13;

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPw)
      return setMessage({
        type: "error",
        text: "You must enter your current password!",
      });
    if (session.password && oldPw !== session.password)
      return setMessage({ type: "error", text: "Wrong password!" });
    if (!newPw)
      return setMessage({
        type: "error",
        text: "You must enter a new password!",
      });
    const digits = (newPw.match(/\d/g) || []).length;
    if (newPw.length < 6 || newPw.length > 20 || digits < 2)
      return setMessage({
        type: "error",
        text: "Password must contain 6-20 characters with at least 2 numbers.",
      });
    if (newPw !== confirmPw)
      return setMessage({
        type: "error",
        text: "Your new passwords must match!",
      });
    onUpdatePassword(newPw);
    setOldPw("");
    setNewPw("");
    setConfirmPw("");
    setMessage({ type: "success", text: "Password updated." });
  };

  const handleSaveEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail))
      return setMessage({
        type: "error",
        text: "Your email address appears to be invalid.",
      });
    if (newEmail.trim() === session.email)
      return setMessage({
        type: "error",
        text: "This is your current email!",
      });
    if (!currentPwForEmail)
      return setMessage({
        type: "error",
        text: "You must enter your current password!",
      });
    if (session.password && currentPwForEmail !== session.password)
      return setMessage({ type: "error", text: "Wrong password!" });
    onUpdateEmail(newEmail.trim());
    setCurrentPwForEmail("");
    setMessage({
      type: "success",
      text: "Email saved. Notification badge cleared.",
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="rbx-card-shadow relative w-full max-w-[400px] rounded-[4px] bg-white p-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 cursor-pointer p-1 opacity-70 hover:opacity-100"
        >
          <img
            src="/assets/drawables/icon_close_black.png"
            alt="Close"
            className="h-4 w-4"
          />
        </button>

        {view === "main" && (
          <div>
            <h2 className="mb-5 text-center text-[22px] font-normal text-[#202020]">
              Settings
            </h2>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMessage(null);
                  setView("password");
                }}
                className="rbx-btn-flat-shadow flex h-12 w-full cursor-pointer items-center justify-between rounded-[3px] border border-[#cccccc] bg-white px-4 text-[15px] font-semibold text-[#202020] hover:bg-[#f2f2f2]"
              >
                <span className="flex items-center gap-2">
                  Password
                  {session.passwordNotificationEnabled &&
                    !session.hasPassword && (
                      <span className="h-2.5 w-2.5 rounded-full bg-[#E2231A]" />
                    )}
                </span>
                <img
                  src="/assets/drawables/right_arrow.png"
                  alt=""
                  className="h-3.5 w-3.5 opacity-60"
                />
              </button>

              <button
                type="button"
                onClick={() => {
                  setMessage(null);
                  setView("email");
                }}
                className="rbx-btn-flat-shadow flex h-12 w-full cursor-pointer items-center justify-between rounded-[3px] border border-[#cccccc] bg-white px-4 text-[15px] font-semibold text-[#202020] hover:bg-[#f2f2f2]"
              >
                <span className="flex items-center gap-2">
                  Email
                  {session.emailNotificationEnabled && !session.email && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E2231A]" />
                  )}
                </span>
                <span className="flex items-center gap-2 text-xs font-normal text-[#757575]">
                  {session.email || "Not set"}
                  <img
                    src="/assets/drawables/right_arrow.png"
                    alt=""
                    className="h-3.5 w-3.5 opacity-60"
                  />
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenAbout}
                className="rbx-btn-flat-shadow flex h-12 w-full cursor-pointer items-center justify-between rounded-[3px] border border-[#cccccc] bg-white px-4 text-[15px] font-semibold text-[#202020] hover:bg-[#f2f2f2]"
              >
                <span>About</span>
                <img
                  src="/assets/drawables/right_arrow.png"
                  alt=""
                  className="h-3.5 w-3.5 opacity-60"
                />
              </button>

              <button
                type="button"
                onClick={() => {
                  onClearCookies();
                  setMessage({
                    type: "success",
                    text: "Roblox Cookies are cleared",
                  });
                }}
                className="rbx-btn-flat-shadow flex h-12 w-full cursor-pointer items-center justify-center rounded-[3px] border border-[#E2231A]/40 bg-white px-4 text-[15px] font-semibold text-[#E2231A] hover:bg-[#E2231A]/5"
              >
                Clear Cookies
              </button>
            </div>

            {message && (
              <div
                className={`mt-4 rounded-[3px] px-3 py-2 text-center text-sm ${
                  message.type === "error"
                    ? "bg-[#E2231A]/10 text-[#b71c1c]"
                    : "bg-[#02B757]/10 text-[#017a3a]"
                }`}
              >
                {message.text}
              </div>
            )}

            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={onClose}
                className="rbx-btn-flat-shadow h-10 min-w-[120px] cursor-pointer rounded-[3px] border border-[#cccccc] bg-white px-6 text-sm font-semibold text-[#202020] hover:bg-[#f2f2f2]"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {view === "password" && (
          <form onSubmit={handleSavePassword} className="space-y-3">
            <h2 className="mb-3 text-center text-[20px] font-normal text-[#202020]">
              CHANGE PASSWORD
            </h2>
            <input
              type="password"
              value={oldPw}
              onChange={(e) => setOldPw(e.target.value)}
              placeholder="Old Password"
              className="h-10 w-full rounded-[3px] border border-[#b8b8b8] bg-[#fafafa] px-3 text-sm outline-none focus:border-[#00A2FF]"
            />
            <input
              type="password"
              value={newPw}
              onChange={(e) => setNewPw(e.target.value)}
              placeholder="New Password"
              className="h-10 w-full rounded-[3px] border border-[#b8b8b8] bg-[#fafafa] px-3 text-sm outline-none focus:border-[#00A2FF]"
            />
            <input
              type="password"
              value={confirmPw}
              onChange={(e) => setConfirmPw(e.target.value)}
              placeholder="Confirm New Password"
              className="h-10 w-full rounded-[3px] border border-[#b8b8b8] bg-[#fafafa] px-3 text-sm outline-none focus:border-[#00A2FF]"
            />

            {message && (
              <div
                className={`rounded-[3px] px-3 py-2 text-sm ${
                  message.type === "error"
                    ? "bg-[#E2231A]/10 text-[#b71c1c]"
                    : "bg-[#02B757]/10 text-[#017a3a]"
                }`}
              >
                {message.text}
              </div>
            )}

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMessage(null);
                  setView("main");
                }}
                className="h-10 flex-1 cursor-pointer rounded-[3px] border border-[#cccccc] bg-white text-sm font-semibold text-[#202020] hover:bg-[#f2f2f2]"
              >
                Back
              </button>
              <button
                type="submit"
                className="h-10 flex-1 cursor-pointer rounded-[3px] bg-[#02B757] text-sm font-semibold text-white hover:bg-[#029e4b]"
              >
                Save
              </button>
            </div>
          </form>
        )}

        {view === "email" && (
          <form onSubmit={handleSaveEmail} className="space-y-3">
            <h2 className="mb-2 text-center text-[20px] font-normal text-[#202020]">
              {isUnder13 ? "CHANGE PARENT'S EMAIL" : "CHANGE EMAIL"}
            </h2>
            <p className="text-center text-xs leading-relaxed text-[#666]">
              {isUnder13
                ? "Users under the age of 13 cannot change their email without a parent's email."
                : "You should add an email address to your account to prevent it from being lost or stolen!"}
            </p>
            <input
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder={isUnder13 ? "New Parent's Email" : "New Email"}
              className="h-10 w-full rounded-[3px] border border-[#b8b8b8] bg-[#fafafa] px-3 text-sm outline-none focus:border-[#00A2FF]"
            />
            <input
              type="password"
              value={currentPwForEmail}
              onChange={(e) => setCurrentPwForEmail(e.target.value)}
              placeholder="Current Password"
              className="h-10 w-full rounded-[3px] border border-[#b8b8b8] bg-[#fafafa] px-3 text-sm outline-none focus:border-[#00A2FF]"
            />

            {message && (
              <div
                className={`rounded-[3px] px-3 py-2 text-sm ${
                  message.type === "error"
                    ? "bg-[#E2231A]/10 text-[#b71c1c]"
                    : "bg-[#02B757]/10 text-[#017a3a]"
                }`}
              >
                {message.text}
              </div>
            )}

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMessage(null);
                  setView("main");
                }}
                className="h-10 flex-1 cursor-pointer rounded-[3px] border border-[#cccccc] bg-white text-sm font-semibold text-[#202020] hover:bg-[#f2f2f2]"
              >
                Back
              </button>
              <button
                type="submit"
                className="h-10 flex-1 cursor-pointer rounded-[3px] bg-[#02B757] text-sm font-semibold text-white hover:bg-[#029e4b]"
              >
                Save
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
