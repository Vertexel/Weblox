import React, { useState } from "react";
import { ENVIRONMENTS, MONTHS } from "../data/shellData";
import { Gender, UserSession } from "../types";

interface LoginModalProps {
  onClose: () => void;
  onLogin: (username: string, password: string, rememberPassword: boolean) => string | null;
  onSwitchToSignup: () => void;
  defaultUsername?: string;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  onClose,
  onLogin,
  onSwitchToSignup,
  defaultUsername = "",
}) => {
  const [username, setUsername] = useState(defaultUsername);
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = onLogin(username.trim(), password, remember);
    if (err) setError(err);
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

        <div className="mb-5 flex flex-col items-center">
          <img
            src="/assets/drawables/roblox_logo_red_2x.png"
            alt="ROBLOX"
            className="mb-2 h-9 w-auto object-contain"
          />
          <h2 className="text-[22px] font-normal tracking-wide text-[#202020]">
            LOGIN
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#757575]">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError(null);
              }}
              placeholder="Username"
              autoFocus
              className="h-11 w-full rounded-[3px] border border-[#b8b8b8] bg-[#fafafa] px-3 text-[15px] text-[#202020] outline-none focus:border-[#00A2FF] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#757575]">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(null);
              }}
              placeholder="Password"
              className="h-11 w-full rounded-[3px] border border-[#b8b8b8] bg-[#fafafa] px-3 text-[15px] text-[#202020] outline-none focus:border-[#00A2FF] focus:bg-white"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-sm text-[#555]">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 accent-[#0074BD]"
            />
            Remember Password
          </label>

          {error && (
            <div className="rounded-[3px] border border-[#E2231A]/40 bg-[#E2231A]/10 px-3 py-2 text-sm text-[#b71c1c]">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="rbx-btn-flat-shadow h-11 w-full cursor-pointer rounded-[3px] bg-[#00A2FF] text-[16px] font-semibold text-white transition-colors hover:bg-[#008ee0]"
          >
            Login
          </button>

          <div className="flex items-center justify-between pt-1 text-sm">
            <button
              type="button"
              onClick={onSwitchToSignup}
              className="cursor-pointer font-semibold text-[#0074BD] hover:underline"
            >
              Create an account
            </button>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer text-[#757575] hover:text-[#202020]"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface SignupModalProps {
  onClose: () => void;
  onSignup: (payload: {
    username: string;
    password: string;
    birthMonth: number;
    birthDay: number;
    birthYear: number;
    gender: Gender;
    email: string;
  }) => string | null;
}

export const SignupModal: React.FC<SignupModalProps> = ({
  onClose,
  onSignup,
}) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [verifyPassword, setVerifyPassword] = useState("");
  const [birthMonth, setBirthMonth] = useState(1);
  const [birthDay, setBirthDay] = useState(1);
  const [birthYear, setBirthYear] = useState(2000);
  const [gender, setGender] = useState<Gender>("none");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const currentYear = new Date().getFullYear();
  const isUnder13 = currentYear - birthYear < 13;

  const usernameValid =
    username.length >= 3 &&
    username.length <= 20 &&
    /^[a-zA-Z0-9_]+$/.test(username) &&
    !username.startsWith("_") &&
    !username.endsWith("_");

  const digitCount = (password.match(/\d/g) || []).length;
  const passwordValid =
    password.length >= 6 && password.length <= 20 && digitCount >= 2;
  const verifyValid = verifyPassword.length > 0 && verifyPassword === password;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return setError("Please enter a username.");
    if (username.includes(" "))
      return setError("Username cannot contain spaces");
    if (username.length < 3 || username.length > 20)
      return setError(
        "Username is too short. Please select a name that is 3-20 alphanumeric characters."
      );
    if (!/^[a-zA-Z0-9_]+$/.test(username))
      return setError("Username contains invalid characters.");
    if (!password) return setError("You must enter a password!");
    if (!passwordValid)
      return setError(
        "Password must contain 6-20 characters with at least 2 numbers."
      );
    if (password !== verifyPassword)
      return setError(
        "Passwords do not match. Please retype your password."
      );
    if (gender === "none")
      return setError("No gender specified, please select a gender.");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return setError("Your email address appears to be invalid.");

    const err = onSignup({
      username: username.trim(),
      password,
      birthMonth,
      birthDay,
      birthYear,
      gender,
      email: email.trim(),
    });
    if (err) setError(err);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4">
      <div className="rbx-card-shadow relative my-auto w-full max-w-[440px] rounded-[4px] bg-white p-6">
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

        <h2 className="mb-4 text-center text-[22px] font-normal tracking-wide text-[#202020]">
          SIGN UP
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Birthday */}
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#757575]">
              Birthday
            </label>
            <div className="grid grid-cols-3 gap-2">
              <select
                value={birthMonth}
                onChange={(e) => setBirthMonth(Number(e.target.value))}
                className="h-10 rounded-[3px] border border-[#b8b8b8] bg-[#fafafa] px-2 text-sm outline-none focus:border-[#00A2FF]"
              >
                {MONTHS.map((m, i) => (
                  <option key={m} value={i + 1}>
                    {m}
                  </option>
                ))}
              </select>
              <select
                value={birthDay}
                onChange={(e) => setBirthDay(Number(e.target.value))}
                className="h-10 rounded-[3px] border border-[#b8b8b8] bg-[#fafafa] px-2 text-sm outline-none focus:border-[#00A2FF]"
              >
                {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <select
                value={birthYear}
                onChange={(e) => setBirthYear(Number(e.target.value))}
                className="h-10 rounded-[3px] border border-[#b8b8b8] bg-[#fafafa] px-2 text-sm outline-none focus:border-[#00A2FF]"
              >
                {Array.from({ length: 80 }, (_, i) => currentYear - i).map(
                  (y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>

          {/* Username */}
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#757575]">
              Username (3-20 characters)
            </label>
            <div className="relative">
              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError(null);
                }}
                placeholder="3-20 alphanumeric characters, no spaces"
                className="h-10 w-full rounded-[3px] border border-[#b8b8b8] bg-[#fafafa] pr-9 pl-3 text-sm outline-none focus:border-[#00A2FF] focus:bg-white"
              />
              {username.length > 0 && (
                <img
                  src={
                    usernameValid
                      ? "/assets/drawables/sign_up_checkmark.png"
                      : "/assets/drawables/sign_up_xmark.png"
                  }
                  alt=""
                  className="absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2"
                />
              )}
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#757575]">
              Password (6-20 chars, at least 2 numbers)
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(null);
                }}
                placeholder="6-20 characters with at least 2 numbers"
                className="h-10 w-full rounded-[3px] border border-[#b8b8b8] bg-[#fafafa] pr-9 pl-3 text-sm outline-none focus:border-[#00A2FF] focus:bg-white"
              />
              {password.length > 0 && (
                <img
                  src={
                    passwordValid
                      ? "/assets/drawables/sign_up_checkmark.png"
                      : "/assets/drawables/sign_up_xmark.png"
                  }
                  alt=""
                  className="absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2"
                />
              )}
            </div>
          </div>

          {/* Verify */}
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#757575]">
              Verify Password
            </label>
            <div className="relative">
              <input
                type="password"
                value={verifyPassword}
                onChange={(e) => {
                  setVerifyPassword(e.target.value);
                  setError(null);
                }}
                placeholder="Retype Password"
                className="h-10 w-full rounded-[3px] border border-[#b8b8b8] bg-[#fafafa] pr-9 pl-3 text-sm outline-none focus:border-[#00A2FF] focus:bg-white"
              />
              {verifyPassword.length > 0 && (
                <img
                  src={
                    verifyValid
                      ? "/assets/drawables/sign_up_checkmark.png"
                      : "/assets/drawables/sign_up_xmark.png"
                  }
                  alt=""
                  className="absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2"
                />
              )}
            </div>
          </div>

          {/* Gender */}
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#757575]">
              Gender
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setGender("female");
                  setError(null);
                }}
                className={`flex h-10 cursor-pointer items-center justify-center gap-2 rounded-[3px] border text-sm font-semibold transition-colors ${
                  gender === "female"
                    ? "border-[#E2231A] bg-[#E2231A]/10 text-[#E2231A]"
                    : "border-[#b8b8b8] bg-[#fafafa] text-[#555] hover:bg-[#f2f2f2]"
                }`}
              >
                <img
                  src={
                    gender === "female"
                      ? "/assets/drawables/icon_female_on.png"
                      : "/assets/drawables/icon_female.png"
                  }
                  alt=""
                  className="h-5 w-5 object-contain"
                />
                Girl
              </button>
              <button
                type="button"
                onClick={() => {
                  setGender("male");
                  setError(null);
                }}
                className={`flex h-10 cursor-pointer items-center justify-center gap-2 rounded-[3px] border text-sm font-semibold transition-colors ${
                  gender === "male"
                    ? "border-[#0074BD] bg-[#0074BD]/10 text-[#0074BD]"
                    : "border-[#b8b8b8] bg-[#fafafa] text-[#555] hover:bg-[#f2f2f2]"
                }`}
              >
                <img
                  src={
                    gender === "male"
                      ? "/assets/drawables/icon_male_on.png"
                      : "/assets/drawables/icon_male.png"
                  }
                  alt=""
                  className="h-5 w-5 object-contain"
                />
                Boy
              </button>
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#757575]">
              {isUnder13 ? "Parent's Email" : "Email (optional)"}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={
                isUnder13 ? "Parent's email address" : "email@example.com"
              }
              className="h-10 w-full rounded-[3px] border border-[#b8b8b8] bg-[#fafafa] px-3 text-sm outline-none focus:border-[#00A2FF] focus:bg-white"
            />
          </div>

          {error && (
            <div className="rounded-[3px] border border-[#E2231A]/40 bg-[#E2231A]/10 px-3 py-2 text-sm text-[#b71c1c]">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="rbx-btn-flat-shadow mt-1 h-11 w-full cursor-pointer rounded-[3px] bg-[#02B757] text-[16px] font-semibold text-white transition-colors hover:bg-[#029e4b]"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

interface AboutModalProps {
  session: UserSession;
  onChangeEnvironment: (env: string) => void;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({
  session,
  onChangeEnvironment,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#b8b8b8]/90 p-4">
      <div className="rbx-card-shadow relative w-full max-w-[540px] rounded-[3px] bg-[#d0d0d0] p-6 text-center text-[#202020]">
        <img
          src="/assets/drawables/roblox_logo.png"
          alt="ROBLOX"
          className="mx-auto mb-3 h-16 w-auto object-contain"
        />
        <p className="mb-4 text-sm leading-relaxed">
          ROBLOX, &apos;Online Building Toy&apos;, characters, logos, names, and
          all related indicia are trademarks of ROBLOX Corporation &copy;2015.
          US Patents 7,874,921. Patents pending.
        </p>

        <div className="mb-4 text-xs text-[#333]">
          Terms of Service - Licensing Agreement - Privacy Policy
        </div>

        <div className="mb-4 rounded-[3px] bg-white/80 p-3 text-left text-xs">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="font-semibold text-[#555]">Environment URL:</span>
            <select
              value={session.environment}
              onChange={(e) => onChangeEnvironment(e.target.value)}
              className="rounded border border-[#b8b8b8] bg-white px-2 py-1 text-xs text-[#202020] outline-none"
            >
              {ENVIRONMENTS.map((env) => (
                <option key={env} value={env}>
                  {env}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-[#555]">Client Version:</span>
            <span className="font-mono text-[#202020]">
              NativeShell v2.99.99 (Web Port)
            </span>
          </div>
          <div className="mt-1.5 text-[11px] text-[#666]">
            Imported from Cgun-art/x36-indexRBX. Legacy Android JNI/C++ engine
            (`libroblox` / `App.BulletPhysics`) replaced with an interactive web
            client shell.
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rbx-btn-flat-shadow h-10 min-w-[120px] cursor-pointer rounded-[3px] border border-[#b8b8b8] bg-white px-6 text-sm font-semibold text-[#202020] hover:bg-[#f2f2f2]"
        >
          Close
        </button>
      </div>
    </div>
  );
};
