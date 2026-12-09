"use client";
import { useState } from "react";
import { postJson } from "@/lib/api";

// Step 1: ask for the email and get a code. Step 2: enter the code and a new password.
export default function ForgotForm({ onBack, onDone }) {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [demoCode, setDemoCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  async function getCode(e) {
    e.preventDefault();
    const { ok, data } = await postJson("/api/auth/forgot", { email });
    if (!ok) { setError(data.error || "Something went wrong."); return; }
    setDemoCode(data.demoCode);
    setError("");
    setStep(2);
  }

  async function changePassword(e) {
    e.preventDefault();
    if (password !== confirm) { setError("The two passwords do not match."); return; }
    const { ok, data } = await postJson("/api/auth/reset", { email, code, newPassword: password });
    if (!ok) { setError(data.error || "Something went wrong."); return; }
    onDone(email);
  }

  if (step === 1) {
    return (
      <form onSubmit={getCode}>
        <h2 className="form-title">Reset your password</h2>
        <p className="form-help">Enter the email of your account and we will give you a reset code.</p>
        <label htmlFor="forgotEmail">Email</label>
        <input type="email" id="forgotEmail" value={email} onChange={e => setEmail(e.target.value)} required />
        <button type="submit" className="button button-blue">Get reset code</button>
        <p className="error-message">{error}</p>
        <button type="button" className="text-button" onClick={onBack}>Back to log in</button>
      </form>
    );
  }

  return (
    <form onSubmit={changePassword}>
      <h2 className="form-title">Enter the reset code</h2>
      <p className="form-help">Demo mode: there is no email service, so your reset code is {demoCode}. It works for 10 minutes.</p>
      <label htmlFor="resetCode">Reset code</label>
      <input type="text" id="resetCode" maxLength={6} value={code} onChange={e => setCode(e.target.value)} required />
      <label htmlFor="newPassword">New password</label>
      <input type="password" id="newPassword" minLength={6} value={password} onChange={e => setPassword(e.target.value)} required />
      <label htmlFor="confirmPassword">Confirm new password</label>
      <input type="password" id="confirmPassword" minLength={6} value={confirm} onChange={e => setConfirm(e.target.value)} required />
      <button type="submit" className="button button-blue">Change password</button>
      <p className="error-message">{error}</p>
      <button type="button" className="text-button" onClick={onBack}>Back to log in</button>
    </form>
  );
}
