"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { postJson } from "@/lib/api";
import { DEMO } from "@/lib/constants";

export default function LoginForm({ notice, defaultEmail, onForgot }) {
  const router = useRouter();
  const [email, setEmail] = useState(defaultEmail || "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    const { ok, data } = await postJson("/api/auth/login", { email, password });
    if (!ok) { setError(data.error || "Something went wrong."); return; }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={submit}>
      <label htmlFor="loginEmail">Email</label>
      <input type="email" id="loginEmail" value={email} onChange={e => setEmail(e.target.value)} required />
      <label htmlFor="loginPassword">Password</label>
      <input type="password" id="loginPassword" value={password} onChange={e => setPassword(e.target.value)} required />
      <button type="submit" className="button button-blue">Log in</button>
      <p className={"error-message" + (!error && notice ? " success" : "")}>{error || notice}</p>
      <button type="button" className="text-button" onClick={onForgot}>Forgot password?</button>
      <button type="button" className="text-button" onClick={() => { setEmail(DEMO.email); setPassword(DEMO.password); }}>Use the demo account</button>
    </form>
  );
}
