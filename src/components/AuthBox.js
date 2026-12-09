"use client";
import { useState } from "react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import ForgotForm from "./ForgotForm";

// The white box on the login page: tabs plus the form that is open.
export default function AuthBox() {
  const [tab, setTab] = useState("login");   // "login", "register" or "forgot"
  const [notice, setNotice] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div className="login-box">
      <div className="form-tabs">
        <button type="button" className={"form-tab" + (tab === "login" ? " active" : "")} onClick={() => setTab("login")}>Log in</button>
        <button type="button" className={"form-tab" + (tab === "register" ? " active" : "")} onClick={() => setTab("register")}>Create account</button>
      </div>

      {tab === "login" && <LoginForm notice={notice} defaultEmail={email} onForgot={() => setTab("forgot")} />}
      {tab === "register" && <RegisterForm />}
      {tab === "forgot" && (
        <ForgotForm
          onBack={() => setTab("login")}
          onDone={doneEmail => { setEmail(doneEmail); setNotice("Password changed. Please log in with your new password."); setTab("login"); }}
        />
      )}
    </div>
  );
}
