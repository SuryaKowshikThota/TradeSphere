"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { postJson } from "@/lib/api";

export default function RegisterForm() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    const { ok, data } = await postJson("/api/auth/register", form);
    if (!ok) { setError(data.error || "Something went wrong."); return; }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={submit}>
      <label htmlFor="registerName">Full name</label>
      <input type="text" id="registerName" name="name" value={form.name} onChange={change} required />
      <label htmlFor="registerEmail">Email</label>
      <input type="email" id="registerEmail" name="email" value={form.email} onChange={change} required />
      <label htmlFor="registerPassword">Password</label>
      <input type="password" id="registerPassword" name="password" value={form.password} onChange={change} minLength={6} required />
      <button type="submit" className="button button-blue">Create account</button>
      <p className="error-message">{error}</p>
    </form>
  );
}
