// pages/App.jsx
import React, { useState } from "react";
import { MdArrowForward } from "react-icons/md";
import InputField from "./components/InputField";
import Button from "./components/Button";
import authBg from "./assets/bg-auth.png"
import logo from "./assets/fav-logo.png"


// ── Sign-In Form ───────────────────────────────────────────────────────
const SignInForm = ({ onSwitchToSignUp }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="w-full flex flex-col gap-5">
      <div>
        <h1 className="text-xl font-bold text-gray-800">Sign In to DeepWell</h1>
      </div>

      <div className="flex flex-col gap-3">
        <InputField
          label="Email"
          type="email"
          icon="email"
          placeholder="example@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <InputField
          label="Password"
          type="password"
          icon="password"
          placeholder="••••••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <Button
        variant="primary"
        size="md"
        fullWidth
        icon={<MdArrowForward size={16} />}
        onClick={() => {}}
      >
        Sign In
      </Button>

      <div className="flex flex-col items-center gap-1 text-xs text-gray-500">
        <p>
          Don't have an account?{" "}
          <button
            onClick={onSwitchToSignUp}
            className="text-teal-500 font-semibold hover:underline"
          >
            Sign Up
          </button>
        </p>
        <button className="text-teal-500 hover:underline font-medium">
          Forgot Password
        </button>
      </div>
    </div>
  );
};

// ── Sign-Up Form ───────────────────────────────────────────────────────
const SignUpForm = ({ onSwitchToSignIn }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  return (
    <div className="w-full flex flex-col gap-5">
      <div>
        <h1 className="text-xl font-bold text-gray-800">Sign Up to DeepWell</h1>
      </div>

      <div className="flex flex-col gap-3">
        <InputField
          label="Email"
          type="email"
          icon="email"
          placeholder="example@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <InputField
          label="Password"
          type="password"
          icon="password"
          placeholder="••••••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <InputField
          label="Confirm Password"
          type="password"
          icon="password"
          placeholder="••••••••••••"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
      </div>

      <Button
        variant="primary"
        size="md"
        fullWidth
        icon={<MdArrowForward size={16} />}
        onClick={() => {}}
      >
        Sign Up
      </Button>

      <p className="text-center text-xs text-gray-500">
        Already have an account?{" "}
        <button
          onClick={onSwitchToSignIn}
          className="text-teal-500 font-semibold hover:underline"
        >
          Sign In
        </button>
      </p>
    </div>
  );
};

// ── Auth Page (main) ───────────────────────────────────────────────────
const App = () => {
  const [mode, setMode] = useState("signin"); // "signin" | "signup"

  return (
    <div className="min-h-screen flex lg:items-center justify-center lg:p-0">
      <div className="w-full max-w-sm lg:max-w-4xl bg-white lg:rounded-3xl lg:shadow-xl lg:pt-0 pt-30 overflow-hidden lg:grid lg:grid-cols-2 lg:min-h-[580px]">

        {/* ── Left / Form panel ── */}
        <div className="flex relative flex-col justify-between p-8 lg:p-12">
          {/* Logo */}
          <div className="mb-6">
            {/* <DeepWellLogo /> */}
            <div className="bg-[#C9F8FA] w-full rounded-full absolute h-100 z-1 left-0 flex items-end -top-100 lg:-top-70 pb-5 justify-center">
              <img src={logo} alt="" className="w-20 h-20" />
            </div>
          </div>

          {/* Form */}
          <div className="flex-1 flex items-center">
            {mode === "signin" ? (
              <SignInForm onSwitchToSignUp={() => setMode("signup")} />
            ) : (
              <SignUpForm onSwitchToSignIn={() => setMode("signin")} />
            )}
          </div>
        </div>

        {/* ── Right / Desktop panel ── */}
        {/* <DesktopPanel /> */}
        <img src={authBg} className="hidden md:block z-10" alt="" />
      </div>
    </div>
  );
};

export default App;